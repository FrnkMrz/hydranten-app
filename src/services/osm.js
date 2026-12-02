// Log lines carry a level instead of markup. The overlay renders the text with
// textContent-style escaping and picks the colour from the level, so API
// responses can never inject HTML into the upload log.
const logLine = (level) => (text) => ({ level, text: String(text), toString() { return this.text; } });
const c = {
    req: logLine('req'),
    res: logLine('res'),
    info: logLine('info'),
    success: logLine('success'),
    err: logLine('err')
};

import { getAuthHeaderAsync } from './auth.js';
import { USER_AGENT, CREATED_BY } from '../version.js';
import { t, lang } from './i18n.js';
import { overpass } from './overpass.js';

// XML Escaping Helper
function escapeXml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');
}

const OSM_ID_PATTERN = /^[1-9]\d{0,18}$/;

/**
 * Returns a canonical numeric OSM id/version string or throws. Ids reach this
 * module from Overpass, PMTiles and the OSM API itself and are interpolated
 * into request URLs and XML, so anything that is not a plain positive integer
 * is rejected.
 */
export function assertOsmId(value, label = 'id') {
    const text = String(value ?? '').trim();
    if (!OSM_ID_PATTERN.test(text)) throw new Error(`Invalid OSM ${label}`);
    return text;
}

/** Returns validated WGS84 coordinates as numbers or throws. */
export function assertCoordinates(lat, lng) {
    const latitude = typeof lat === 'string' ? Number(lat.trim() || NaN) : lat;
    const longitude = typeof lng === 'string' ? Number(lng.trim() || NaN) : lng;
    if (typeof latitude !== 'number' || typeof longitude !== 'number' ||
        !Number.isFinite(latitude) || !Number.isFinite(longitude) ||
        Math.abs(latitude) > 90 || Math.abs(longitude) > 180) {
        throw new Error('Invalid coordinates');
    }
    return { lat: latitude, lng: longitude };
}

async function readChangesetId(response) {
    if (!response.ok) {
        throw new Error(`CS Init Failed: ${response.status} ${await response.text()}`);
    }
    return assertOsmId(await response.text(), 'changeset id');
}

/**
 * Helper to determine object type name for comments
 */
function getTypeName(tags) {
    if (tags['emergency'] === 'defibrillator') return 'AED';
    if (tags['emergency'] === 'water_tank') return 'Cistern';
    if (tags['emergency'] === 'suction_point') return 'Suction Point';
    return 'Hydrant';
}

/**
 * Normalize tags before sending to OSM
 * Enforces rules like: cistern -> water_tank, street -> lane, etc.
 */
function normalizeTags(tags) {
    const t = { ...tags }; // Copy

    // 1. Cistern Handling
    if (t['fire_hydrant:type'] === 'cistern') {
        t['emergency'] = 'water_tank';
        delete t['fire_hydrant:type'];
    }

    // 2. Suction Point
    if (t['emergency'] === 'suction_point') {
        delete t['fire_hydrant:type'];
    }

    // 3. Position Mapping: street -> lane
    if (t['fire_hydrant:position'] === 'street') {
        t['fire_hydrant:position'] = 'lane';
    }

    // 4. Underground Sign Logic Cleanup
    if (t['fire_hydrant:diameter:signed'] === 'no') {
        t['ref:signed'] = 'no';
    }

    return t;
}

/**
 * Reverse Geocoding Helper
 */
async function getLocationName(lat, lng, log) {
    log(c.info(t('upload_log.locating_nominatim')));
    let locationStr = t('upload_log.unknown_location');

    try {
        const nomRes = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`, {
            headers: {
                'User-Agent': USER_AGENT
            }
        });
        if (nomRes.ok) {
            const nomData = await nomRes.json();
            const a = nomData.address || {};

            const zip = a.postcode || "";
            const city = a.city || a.town || a.village || a.municipality || t('upload_log.location_fallback');
            const street = a.road || a.pedestrian || a.footway || a.path || "";

            if (street && zip) {
                locationStr = `${zip} ${city}, ${street}`;
            } else if (zip) {
                locationStr = `${zip} ${city}`;
            } else if (street) {
                locationStr = `${city}, ${street}`;
            } else {
                locationStr = city;
            }

            log(c.success(`Standort: ${locationStr} (${nomData.display_name})`));
        } else {
            log(c.err(t('upload_log.nominatim_error').replace('{status}', nomRes.status)));
        }
    } catch (e) {
        log(c.err("Nominatim Exception: " + e.message));
    }
    return locationStr;
}

async function closeChangeset(changesetId, log) {
    try {
        const response = await fetch(`https://api.openstreetmap.org/api/0.6/changeset/${changesetId}/close`, {
            method: 'PUT',
            headers: await getAuthHeaderAsync()
        });

        if (!response.ok) {
            log(c.err(`Changeset ${changesetId} could not be closed (${response.status})`));
            return false;
        }

        log(c.info('Changeset Closed'));
        return true;
    } catch (error) {
        log(c.err(`Changeset ${changesetId} close failed: ${error.message}`));
        return false;
    }
}

export async function createHydrant(data, log = console.log) {
    try {
        const { tags } = data;
        const { lat, lng } = assertCoordinates(data.lat, data.lng);

        // Normalize Tags
        const finalTags = normalizeTags(tags);

        // 1. Determine Location Name
        const locationStr = await getLocationName(lat, lng, log);


        // 2. Create Changeset
        log(c.info(t('upload_log.creating_changeset')));

        const changesetXml = `
<osm>
  <changeset>
    <tag k="created_by" v="${escapeXml(CREATED_BY)}"/>
    <tag k="comment" v="${escapeXml(`Adding ${getTypeName(finalTags)} in ${locationStr} via Hydranten Jäger`)}"/>
    <tag k="locale" v="${escapeXml(lang || 'de')}"/>
  </changeset>
</osm>`;

        log(c.req('PUT /changeset/create'));

        const csRes = await fetch('https://api.openstreetmap.org/api/0.6/changeset/create', {
            method: 'PUT',
            headers: await getAuthHeaderAsync(),
            body: changesetXml
        });

        const changesetId = await readChangesetId(csRes);
        log(c.res(`Changeset ID: ${changesetId}`));

        try {
            // 3. Create Node
            log(c.info(t('upload_log.uploading_hydrant')));

            let tagsXml = '';
            for (const [k, v] of Object.entries(finalTags)) {
                if (v) tagsXml += `<tag k="${escapeXml(k)}" v="${escapeXml(v)}"/>`;
            }

            const nodeXml = `
<osm>
  <node lat="${lat}" lon="${lng}" changeset="${changesetId}">
    ${tagsXml}
  </node>
</osm>`;

            log(c.req('PUT /node/create'));

            const nodeRes = await fetch(`https://api.openstreetmap.org/api/0.6/node/create`, {
                method: 'PUT',
                headers: await getAuthHeaderAsync(),
                body: nodeXml
            });

            if (!nodeRes.ok) throw new Error(`Node Create Failed: ${nodeRes.status} ${await nodeRes.text()}`);
            const nodeId = assertOsmId(await nodeRes.text(), 'node id');
            log(c.res(`Node Created: ${nodeId}`));

            // Optimistic UI: Remember created node locally to show it immediately
            try {
                const created = JSON.parse(localStorage.getItem('created_hydrants') || '[]');
                const newNode = {
                    id: nodeId,
                    lat,
                    lon: lng,
                    tags: finalTags,
                    timestamp: Date.now()
                };
                created.push(newNode);
                localStorage.setItem('created_hydrants', JSON.stringify(created));
            } catch (e) { console.error("Could not save creation to local storage", e); }

            return { id: nodeId, changeset: changesetId };
        } finally {
            await closeChangeset(changesetId, log);
        }

    } catch (err) {
        log(c.err(err.message));
        throw err;
    }
}

/**
 * Fetch latest node data (version & tags) to assure safe editing
 */
export async function checkNodeWayMembership(id, { signal } = {}) {
    id = assertOsmId(id, 'node id');
    const response = await fetch(`https://api.openstreetmap.org/api/0.6/node/${id}/ways`, { signal });
    if (!response.ok) throw new Error(`Fetch parent ways failed: ${response.status}`);
    const text = await response.text();
    const parser = new DOMParser();
    const doc = parser.parseFromString(text, 'text/xml');
    if (doc.querySelector('parsererror')) throw new Error('Parent ways response is invalid.');
    return doc.querySelectorAll('way').length > 0 ? 'member' : 'not_member';
}

export async function fetchNodeData(id, { signal } = {}) {
    id = assertOsmId(id, 'node id');
    const url = `https://api.openstreetmap.org/api/0.6/node/${id}`; // Auth not strictly needed for public read
    const res = await fetch(url, { signal });
    if (res.status === 404 || res.status === 410) {
        throw new Error("NODE_DELETED");
    }
    if (!res.ok) throw new Error(`Fetch Node Failed: ${res.status}`);

    const text = await res.text();
    const parser = new DOMParser();
    const doc = parser.parseFromString(text, "text/xml");
    const node = doc.querySelector('node');

    if (!node) throw new Error("Node XML invalid");

    const tags = {};
    doc.querySelectorAll('tag').forEach(t => {
        tags[t.getAttribute('k')] = t.getAttribute('v');
    });

    let wayStatus = 'unknown';
    try {
        wayStatus = await checkNodeWayMembership(id, { signal });
    } catch (e) {
        if (signal?.aborted) throw e;
        console.warn("Could not fetch parent ways", e);
    }

    return {
        id: node.getAttribute('id'),
        lat: parseFloat(node.getAttribute('lat')),
        lng: parseFloat(node.getAttribute('lon')), // OSM uses lon
        version: node.getAttribute('version'),
        tags: tags,
        _isPartOfWay: wayStatus === 'member',
        _wayStatus: wayStatus
    };
}

/**
 * Update existing hydrant (PUT)
 * @param {string} id - Node ID
 * @param {string} version - Current version (optimistic locking)
 * @param {object} tags - Merged tags
 * @param {number} lat - Latitude
 * @param {number} lng - Longitude
 */
export async function updateHydrant(id, version, tags, lat, lng, log = console.log) {
    id = assertOsmId(id, 'node id');
    version = assertOsmId(version, 'node version');
    ({ lat, lng } = assertCoordinates(lat, lng));

    // 1. Create Changeset
    log(c.info(t('upload_log.starting_update')));

    // Edit plans are built from the loaded snapshot. Re-normalizing the whole object here would
    // mutate untouched values (for example position=street) during an unrelated edit.
    const finalTags = { ...tags };

    // Get Location
    const locationStr = await getLocationName(lat, lng, log);

    const changesetXml = `
<osm>
  <changeset>
    <tag k="created_by" v="${escapeXml(CREATED_BY)}"/>
    <tag k="comment" v="${escapeXml(`Updating ${getTypeName(finalTags)} #${id} in ${locationStr} via Hydranten Jäger`)}"/>
    <tag k="locale" v="${escapeXml(lang || 'de')}"/>
  </changeset>
</osm>`;

    log(c.req(`PUT /changeset/create (Update)`));

    // Changeset
    const csRes = await fetch('https://api.openstreetmap.org/api/0.6/changeset/create', {
        method: 'PUT',
        headers: await getAuthHeaderAsync(),
        body: changesetXml
    });

    const changesetId = await readChangesetId(csRes);
    log(c.res(`Changeset ID: ${changesetId}`));

    try {
        // 2. Build Node XML
        let tagsXml = '';
        for (const [k, v] of Object.entries(finalTags)) {
            if (v !== null && v !== undefined && String(v).trim() !== "") tagsXml += `<tag k="${escapeXml(k)}" v="${escapeXml(v)}"/>`;
        }

        const nodeXml = `
<osm>
  <node id="${id}" lat="${lat}" lon="${lng}" version="${version}" changeset="${changesetId}">
    ${tagsXml}
  </node>
</osm>`;

        log(c.req(`PUT /node/${id} (v${version})`));

        // 3. Update Node
        const nodeRes = await fetch(`https://api.openstreetmap.org/api/0.6/node/${id}`, {
            method: 'PUT',
            headers: await getAuthHeaderAsync(),
            body: nodeXml
        });

        if (!nodeRes.ok) {
            const errorText = await nodeRes.text();
            if (nodeRes.status === 409 || nodeRes.status === 412) {
                const error = new Error(t('upload_log.update_conflict'));
                error.code = 'OSM_CONFLICT';
                throw error;
            }
            throw new Error(`Update Failed: ${nodeRes.status} ${errorText}`);
        }

        const newVersion = (await nodeRes.text()).trim(); // Returns new version number
        log(c.success(t('upload_log.update_success').replace('{version}', newVersion)));

        // Keep any loaded map areas consistent until Overpass catches up.
        overpass.updateCachedNode({
            id,
            lat: Number(lat),
            lon: Number(lng),
            tags: finalTags
        });

        // Keep regional base tiles from restoring the old position/tags after a reload.
        try {
            const updated = JSON.parse(localStorage.getItem('updated_hydrants') || '[]')
                .filter(node => String(node.id) !== String(id));
            const savedVersion = Number(newVersion);
            updated.push({
                id: String(id),
                version: Number.isSafeInteger(savedVersion) ? savedVersion : null,
                lat: Number(lat),
                lon: Number(lng),
                tags: finalTags,
                timestamp: Date.now()
            });
            localStorage.setItem('updated_hydrants', JSON.stringify(updated));
        } catch (storageError) {
            console.warn('Could not save edited map node locally', storageError);
        }

        return { id, version: newVersion, changeset: changesetId };

    } finally {
        await closeChangeset(changesetId, log);
    }
}

/**
 * Delete a hydrant
 * @param {string} id - Node ID
 * @param {string} version - Current version
 * @param {number} lat - Latitude (required for valid node XML technically, though DELETE might ignore it, best to include)
 * @param {number} lng - Longitude
 */
export async function deleteHydrant(id, version, lat, lng, tags = {}, log = console.log) {
    id = assertOsmId(id, 'node id');
    version = assertOsmId(version, 'node version');
    ({ lat, lng } = assertCoordinates(lat, lng));

    const typeName = getTypeName(tags);
    log(c.info(t('upload_log.deleting_node').replace('{type}', typeName).replace('{id}', id)));

    // Get Location
    const locationStr = await getLocationName(lat, lng, log);

    const changesetXml = `
<osm>
  <changeset>
    <tag k="created_by" v="${escapeXml(CREATED_BY)}"/>
    <tag k="comment" v="${escapeXml(`Deleting ${typeName} #${id} in ${locationStr} via Hydranten Jäger`)}"/>
    <tag k="locale" v="${escapeXml(lang || 'de')}"/>
  </changeset>
</osm>`;

    log(c.req(`PUT /changeset/create (Delete)`));

    // 1. Open Changeset
    const csRes = await fetch('https://api.openstreetmap.org/api/0.6/changeset/create', {
        method: 'PUT',
        headers: await getAuthHeaderAsync(),
        body: changesetXml
    });

    const changesetId = await readChangesetId(csRes);
    log(c.res(`Changeset ID: ${changesetId}`));

    try {
        // 2. Build Delete Payload (Must include ID, Version, Changeset, Lat, Lon)
        // Note: OSM requires the full node element for delete in API 0.6, similar to modify but with DELETE method.
        // Actually, for DELETE /api/0.6/node/#id, the BODY must contain the XML with version!
        const nodeXml = `
<osm>
  <node id="${id}" lat="${lat}" lon="${lng}" version="${version}" changeset="${changesetId}"/>
</osm>`;

        log(c.req(`DELETE /node/${id}`));

        const delRes = await fetch(`https://api.openstreetmap.org/api/0.6/node/${id}`, {
            method: 'DELETE',
            headers: await getAuthHeaderAsync(),
            body: nodeXml
        });

        if (!delRes.ok) {
            if (delRes.status === 409) throw new Error(t('upload_log.delete_conflict'));
            if (delRes.status === 410) throw new Error(t('upload_log.already_deleted'));
            throw new Error(`Delete Failed: ${delRes.status} ${await delRes.text()}`);
        }

        const newVersion = (await delRes.text()).trim();
        log(c.success(t('upload_log.delete_success') + ` (v${newVersion})`));

        // Optimistic UI: Remember deleted ID locally (30-day TTL) to hide it from map until Overpass catches up
        try {
            const now = Date.now();
            const ttlMs = 30 * 24 * 60 * 60 * 1000;
            const raw = JSON.parse(localStorage.getItem('deleted_hydrants') || '[]');
            const deleted = (Array.isArray(raw) ? raw : [])
                .map(entry => (typeof entry === 'object' && entry !== null)
                    ? { id: String(entry.id), timestamp: Number(entry.timestamp) || now }
                    : { id: String(entry), timestamp: now })
                .filter(entry => entry.id && entry.id !== String(id) && (now - entry.timestamp) < ttlMs);
            deleted.push({ id: String(id), timestamp: now });
            localStorage.setItem('deleted_hydrants', JSON.stringify(deleted));
        } catch (e) { console.error("Could not save to local storage", e); }

        return { id, version: newVersion };

    } finally {
        await closeChangeset(changesetId, log);
    }
}

/**
 * Fetch latest changesets for a user
 * @param {string} username 
 * @returns {Promise<Array>} List of changeset objects
 */
export async function fetchUserChangesets(username) {
    const url = `https://api.openstreetmap.org/api/0.6/changesets?display_name=${encodeURIComponent(username)}&limit=10&closed=true`;

    const res = await fetch(url);
    if (!res.ok) throw new Error(`API Error: ${res.status}`);

    const text = await res.text();
    const parser = new DOMParser();
    const xml = parser.parseFromString(text, "text/xml");
    const changesets = Array.from(xml.querySelectorAll('changeset'));

    return changesets.map(cs => {
        const id = cs.getAttribute('id');
        const createdAt = cs.getAttribute('created_at');
        let comment = '';
        let createdBy = '';

        cs.querySelectorAll('tag').forEach(t => {
            if (t.getAttribute('k') === 'comment') comment = t.getAttribute('v');
            if (t.getAttribute('k') === 'created_by') createdBy = t.getAttribute('v');
        });

        return {
            id,
            createdAt,
            comment,
            createdBy
        };
    });
}
