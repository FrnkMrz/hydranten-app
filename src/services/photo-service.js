import piexif from 'piexifjs';
import { USER_AGENT } from '../version.js';

/**
 * Convert decimal degrees to GPS rational format (DMS - Degrees/Minutes/Seconds)
 * EXIF GPS requires [[degrees, 1], [minutes, 1], [seconds, 100]]
 * @param {number} deg - Decimal degrees (e.g., 48.1234)
 * @returns {Array} GPS rational format
 */
function degToRational(deg) {
    const absDeg = Math.abs(deg);
    const degrees = Math.floor(absDeg);
    const minutesFloat = (absDeg - degrees) * 60;
    const minutes = Math.floor(minutesFloat);
    const secondsFloat = (minutesFloat - minutes) * 60;
    const seconds = Math.round(secondsFloat * 100); // Precision auf 2 Dezimalstellen

    return [
        [degrees, 1],
        [minutes, 1],
        [seconds, 100]
    ];
}

function dataUrlToBlob(dataUrl) {
    const match = /^data:([^;,]+)?;base64,(.+)$/.exec(dataUrl);
    if (!match) {
        throw new Error('Invalid base64 data URL');
    }
    const mimeType = match[1] || 'image/jpeg';
    const binary = atob(match[2]);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
    }
    return new Blob([bytes], { type: mimeType });
}

function sanitizeFilenamePart(value) {
    if (!value) return '';
    return String(value)
        // eslint-disable-next-line no-control-regex
        .replace(/[\x00-\x1f<>:"/\\|?*]+/g, '_')
        .replace(/\s+/g, '_')
        .replace(/_+/g, '_')
        .replace(/^[._]+|[._]+$/g, '');
}

/**
 * Add GPS EXIF data to a JPEG image blob
 * @param {Blob} imageBlob - Original image blob
 * @param {number} lat - Latitude in decimal degrees
 * @param {number} lng - Longitude in decimal degrees
 * @returns {Promise<Blob>} New blob with EXIF data
 */
export async function addExifGpsData(imageBlob, lat, lng) {
    try {
        // Convert blob to base64 data URL (required by piexifjs)
        const reader = new FileReader();
        const dataUrl = await new Promise((resolve, reject) => {
            reader.onload = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(imageBlob);
        });

        // Load existing EXIF (if any)
        let exifObj = {};
        try {
            exifObj = piexif.load(dataUrl);
        } catch (_e) {
            // No EXIF data present, start fresh
            console.log('No existing EXIF data, creating new structure');
            exifObj = { "0th": {}, "Exif": {}, "GPS": {}, "Interop": {}, "1st": {}, "thumbnail": null };
        }

        // Ensure GPS object exists
        if (!exifObj.GPS) exifObj.GPS = {};

        // Convert coordinates to GPS format
        const latRational = degToRational(lat);
        const lngRational = degToRational(lng);

        // Set GPS tags
        exifObj.GPS[piexif.GPSIFD.GPSLatitude] = latRational;
        exifObj.GPS[piexif.GPSIFD.GPSLatitudeRef] = lat >= 0 ? 'N' : 'S';
        exifObj.GPS[piexif.GPSIFD.GPSLongitude] = lngRational;
        exifObj.GPS[piexif.GPSIFD.GPSLongitudeRef] = lng >= 0 ? 'E' : 'W';

        // Optional: Add timestamp
        const now = new Date();
        const dateStr = now.toISOString().split('T')[0].replace(/-/g, ':');
        const timeStr = now.toISOString().split('T')[1].split('.')[0];
        exifObj.GPS[piexif.GPSIFD.GPSDateStamp] = dateStr;
        exifObj.GPS[piexif.GPSIFD.GPSTimeStamp] = timeStr.split(':').map(v => [parseInt(v), 1]);

        // Dump EXIF to binary
        const exifBytes = piexif.dump(exifObj);

        // Insert EXIF into image
        const newDataUrl = piexif.insert(exifBytes, dataUrl);

        // Convert back to blob without fetch(dataUrl), which is blocked by CSP connect-src
        const newBlob = dataUrlToBlob(newDataUrl);

        console.log(`✅ EXIF GPS added: ${lat.toFixed(6)}, ${lng.toFixed(6)}`);
        return newBlob;

    } catch (error) {
        console.error('Failed to add EXIF GPS data:', error);
        // Fallback: Return original blob if EXIF fails
        return imageBlob;
    }
}

/**
 * Generate descriptive filename based on location and hydrant type
 * @param {Object} location - Location object with lat, lng
 * @param {Object} tags - Hydrant tags (type, etc.)
 * @returns {Promise<string>} Filename (e.g., "Schnaittach_Hauptstrasse_Hydrant_153045.jpg")
 */
export async function generateFilename(location, tags = {}) {
    // Get timestamp in HHMMSS format
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    const timestamp = `${hours}${minutes}${seconds}`;

    // Determine type label
    let typeLabel = 'Hydrant';
    if (tags.emergency === 'defibrillator') typeLabel = 'AED';
    else if (tags.emergency === 'water_tank') typeLabel = 'Zisterne';
    else if (tags.emergency === 'suction_point') typeLabel = 'Saugstelle';

    try {
        // Try to reverse geocode
        const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${location.lat}&lon=${location.lng}&zoom=18&addressdetails=1`,
            {
                headers: {
                    'User-Agent': USER_AGENT
                }
            }
        );

        if (response.ok) {
            const data = await response.json();
            const addr = data.address || {};

            // Extract components (NO postal code) and sanitize for safe filenames
            const city = sanitizeFilenamePart(addr.city || addr.town || addr.village || addr.municipality || '');
            const street = sanitizeFilenamePart(addr.road || addr.pedestrian || addr.footway || addr.path || '');

            // Build filename with timestamp
            if (city && street) {
                return `${city}_${street}_${typeLabel}_${timestamp}.jpg`;
            } else if (city) {
                return `${city}_${typeLabel}_${timestamp}.jpg`;
            }
        }
    } catch (error) {
        console.warn('Nominatim geocoding failed, using coordinate fallback:', error);
    }

    // Fallback: Use coordinates + timestamp
    const latStr = location.lat.toFixed(4).replace('.', '_');
    const lngStr = location.lng.toFixed(4).replace('.', '_');
    return `Hydrant_${latStr}_${lngStr}_${timestamp}.jpg`;
}
