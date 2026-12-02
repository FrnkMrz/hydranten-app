import { icon } from '../icons.js';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { t } from '../../services/i18n.js';
import { CONSTANTS } from '../../constants.js';
import { checkNodeWayMembership } from '../../services/osm.js';
import { addConfiguredBasemap } from '../../services/map-basemap.js';

// Fix Leaflet Icons
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: markerIcon2x,
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
});

export function initMap(element, location, editMode, initialData, onRetake, checkChanges) {
    const mapContainer = element.querySelector('#map');
    if (!mapContainer) return;

    const center = [location.lat || CONSTANTS.DEFAULT_LAT, location.lng || CONSTANTS.DEFAULT_LNG]; // Safe Access

    const map = L.map(mapContainer, {
        zoomControl: false,
        dragging: true, // Always allow dragging to correct position
        touchZoom: true,
        doubleClickZoom: true,
        scrollWheelZoom: true,
        boxZoom: false,
        keyboard: false
    }).setView(center, CONSTANTS.DEFAULT_ZOOM + 1); // 19

    // Max Bounds (approx +/- 0.002 degrees ~ 200 meters)
    // This prevents the user from "losing" the hydrant
    const BOUND_OFFSET = CONSTANTS.OVERPASS_BOUND_PAD * 0.004; // Approx 0.002
    // Actually best to stick to 0.002 as explicit small constraint for this view
    // const BOUND_OFFSET = 0.002;
    map.setMaxBounds([
        [center[0] - BOUND_OFFSET, center[1] - BOUND_OFFSET], // SouthWest
        [center[0] + BOUND_OFFSET, center[1] + BOUND_OFFSET]  // NorthEast
    ]);
    map.setMinZoom(17); // Don't allow zooming out too far

    let wayStatus = editMode ? (initialData?._wayStatus || (initialData?._isPartOfWay ? 'member' : 'unknown')) : 'not_member';
    let isLocked = editMode && wayStatus !== 'not_member';

    map._cleanupBasemap = addConfiguredBasemap(map);

    // Nodes that are part of a way must not move because that would alter the
    // geometry of the entire connected OSM way.
    const marker = L.marker(center, { draggable: !editMode && !isLocked, autoPan: true }).addTo(map);
    const statusPill = document.querySelector('#geo-status-pill');
    const gpsHint = element.querySelector('#gps-accuracy-hint');
    const updateGpsHint = pos => {
        if (!gpsHint || editMode) return;
        const accuracy = Number(pos?.accuracy);
        if (Number.isFinite(accuracy) && accuracy >= 0) {
            gpsHint.textContent = accuracy <= CONSTANTS.GPS_ACCURACY_THRESHOLD_M
                ? t('confirm.gps_accuracy_good').replace('{accuracy}', String(Math.round(accuracy)))
                : t('confirm.gps_accuracy_low').replace('{accuracy}', String(Math.round(accuracy)));
        } else {
            gpsHint.textContent = t('confirm.gps_accuracy_unknown');
        }
        gpsHint.classList.remove('hidden');
    };
    updateGpsHint(location);

    marker.on('dragend', function () {
        const position = marker.getLatLng();
        location.lat = position.lat;
        location.lng = position.lng;
        // Re-render pill text correctly
        // if (statusPill) statusPill.innerText = editMode ? t('confirm.position_moved') : `📍 ${t('confirm.position_moved') || 'Verschoben'}`;

        if (editMode && typeof checkChanges === 'function') checkChanges();
    });

    // Tap to Move (Easy positioning)
    map.on('click', function (e) {
        // Only allow if editable (or confirm view always allows adjustment?)
        // Confirm view allows adjustment too.
        if (editMode || isLocked) return;

        marker.setLatLng(e.latlng);

        // Update State
        location.lat = e.latlng.lat;
        location.lng = e.latlng.lng;

        // if (statusPill) statusPill.innerText = editMode ? t('confirm.position_moved') : `📍 ${t('confirm.position_moved') || 'Verschoben'}`;
        if (editMode && typeof checkChanges === 'function') checkChanges();
    });

    if (editMode) {
        const changeBtn = element.querySelector('#position-change-btn');
        const retryBtn = element.querySelector('#way-retry-btn');
        const status = element.querySelector('#way-status');
        const viewControls = element.querySelector('#position-view-controls');
        const modeControls = element.querySelector('#position-mode-controls');
        const mapParent = element.querySelector('#map-shell');
        const original = [initialData.lat, initialData.lng];
        let priorCenter = center;
        let inPositionMode = false;

        const updateWayUI = () => {
            isLocked = wayStatus !== 'not_member';
            if (status) status.textContent = t(`confirm.way_status_${wayStatus}`);
            if (changeBtn) {
                changeBtn.disabled = isLocked;
                changeBtn.classList.toggle('opacity-50', isLocked);
                changeBtn.setAttribute('aria-disabled', String(isLocked));
            }
            if (retryBtn) retryBtn.classList.toggle('hidden', wayStatus !== 'unknown');
        };
        updateWayUI();

        retryBtn?.addEventListener('click', async () => {
            retryBtn.disabled = true;
            retryBtn.textContent = t('general.loading');
            try {
                wayStatus = await checkNodeWayMembership(initialData.id);
            } catch (_error) {
                wayStatus = 'unknown';
            } finally {
                retryBtn.disabled = false;
                retryBtn.textContent = t('confirm.way_retry');
                updateWayUI();
            }
        });

        const exitPositionMode = () => {
            inPositionMode = false;
            mapParent.classList.remove('fixed', 'inset-0', 'z-[60]', 'h-full', 'w-full');
            mapParent.classList.add('relative', 'w-full', 'h-[48vh]');
            modeControls?.classList.add('hidden');
            modeControls?.classList.remove('flex');
            viewControls?.classList.remove('hidden');
            setTimeout(() => map.invalidateSize(), 50);
        };
        changeBtn?.addEventListener('click', () => {
            if (isLocked) return;
            priorCenter = map.getCenter();
            inPositionMode = true;
            mapParent.classList.remove('relative', 'h-[48vh]', 'min-h-[20rem]', 'max-h-[34rem]');
            mapParent.classList.add('fixed', 'inset-0', 'z-[60]', 'h-full', 'w-full');
            viewControls?.classList.add('hidden');
            modeControls?.classList.remove('hidden');
            modeControls?.classList.add('flex');
            setTimeout(() => map.invalidateSize(), 50);
        });
        element.querySelector('#position-original-btn')?.addEventListener('click', () => {
            if (inPositionMode) map.setView(original, Math.max(map.getZoom(), 17));
        });
        element.querySelector('#position-cancel-btn')?.addEventListener('click', () => {
            if (!inPositionMode) return;
            map.setView(priorCenter, map.getZoom());
            exitPositionMode();
        });
        element.querySelector('#position-apply-btn')?.addEventListener('click', () => {
            if (!inPositionMode || isLocked) return;
            const target = map.getCenter();
            location.lat = target.lat;
            location.lng = target.lng;
            marker.setLatLng(target);
            if (typeof checkChanges === 'function') checkChanges();
            exitPositionMode();
        });
    }

    // const accuracy = location.accuracy ? Math.round(location.accuracy) : '?';
    if (statusPill && !statusPill.innerText.includes('Verschoben')) {
        // statusPill.innerText = editMode ? t('confirm.fixed_map') : `GPS: ±${accuracy}m`;
    }

    // Retry Button Logic
    const retryBtn = element.querySelector('#gps-retry-btn');
    if (retryBtn && !editMode) {
        if (location.accuracy > 500 || location.lat === 48.137) {
            retryBtn.classList.remove('hidden');
            retryBtn.classList.add('animate-pulse');
        }

        retryBtn.onclick = async () => {
            retryBtn.disabled = true;
            retryBtn.innerText = t('general.loading') || "Lade...";
            retryBtn.classList.remove('animate-pulse');

            if (onRetake && onRetake.retryGPS) {
                const newLoc = await onRetake.retryGPS();
                if (newLoc) {
                    location.lat = newLoc.lat;
                    location.lng = newLoc.lng;
                    location.accuracy = newLoc.accuracy;
                    updateGpsHint(newLoc);

                    // Update Map
                    map.setView([newLoc.lat, newLoc.lng], 19);
                    marker.setLatLng([newLoc.lat, newLoc.lng]);

                    // if (statusPill) statusPill.innerText = `GPS: ±${Math.round(newLoc.accuracy)}m`;
                    retryBtn.innerText = t('general.success') || "Geladen!";
                    setTimeout(() => retryBtn.classList.add('hidden'), 1500);
                } else {
                    retryBtn.innerText = t('general.error') || "Fehler";
                    retryBtn.disabled = false;
                }
            }
        };
    }

    // Fullscreen Toggle Logic
    const expandBtn = element.querySelector('#map-expand-btn');
    const mapParent = mapContainer.parentElement; // The 25vh container

    if (expandBtn) {
        let isExpanded = false;
        expandBtn.onclick = () => {
            isExpanded = !isExpanded;

            if (isExpanded) {
                // Expand
                mapParent.classList.remove('h-[25vh]', 'relative');
                mapParent.classList.add('fixed', 'inset-0', 'z-[60]', 'h-full', 'w-full'); // z-60 to be above everything

                // Update Icon to Minimize
                expandBtn.innerHTML = icon('collapse');

                // Allow zooming out more in fullscreen for context
                map.setMinZoom(16);
            } else {
                // Collapse
                mapParent.classList.add('h-[25vh]', 'relative');
                mapParent.classList.remove('fixed', 'inset-0', 'z-[60]', 'h-full', 'w-full');

                // Update Icon to Expand
                expandBtn.innerHTML = icon('expand');

                // Reset Zoom Limit
                map.setMinZoom(17);
                map.setZoom(19); // Snap back to close view
            }

            // Critical: Trigger resize so Leaflet knows container changed
            setTimeout(() => {
                map.invalidateSize();
            }, 300); // Wait for transition if any (we don't have CSS transition on height yet but good practice)
        };
    }

    setTimeout(() => map.invalidateSize(), 300);

    return map;
}
