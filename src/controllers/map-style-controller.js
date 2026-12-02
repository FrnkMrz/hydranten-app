import { getMapStylePreference, MAP_STYLES, MAP_STYLE_CHANGE_EVENT } from '../services/map-basemap.js';

/**
 * Controls the Map Style switcher UI in Settings.
 * Handles selection, activation state, and localStorage persistence.
 */
export function initMapStyleControls(element) {
    const mapStyleBtns = element.querySelectorAll('.map-style-btn');

    const updateMapStyleUI = () => {
        const currentStyle = getMapStylePreference();
        mapStyleBtns.forEach(btn => {
            const isSelected = btn.dataset.style === currentStyle;
            btn.classList.toggle('is-selected', isSelected);
            btn.setAttribute('aria-pressed', String(isSelected));
        });
    };

    mapStyleBtns.forEach(btn => {
        btn.onclick = () => {
            const style = btn.dataset.style;
            if (!MAP_STYLES.has(style)) return;
            try {
                localStorage.setItem('map_style', style);
            } catch (e) { console.warn("Storage Full", e); }
            updateMapStyleUI();
            globalThis.window?.dispatchEvent(new CustomEvent(MAP_STYLE_CHANGE_EVENT, { detail: { style } }));
        };
    });

    updateMapStyleUI(); // Init State
}
