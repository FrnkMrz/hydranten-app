import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import packageJson from './package.json';
import { createDevCspStylePlugin } from './scripts/dev-csp-style-plugin.js';
import { createLegalPagesPlugin } from './scripts/legal-pages-plugin.js';

/**
 * Vite Configuration with PWA Support
 * * This configuration ensures that:
 * 1. All build assets (JS, CSS, HTML) are automatically precached.
 * 2. The Service Worker updates automatically when a new version is deployed.
 * 3. Static assets in /public are included in the offline cache.
 */
export default defineConfig({
    // Base path for GitHub Pages deployment
    base: './',

    define: {
        '__APP_VERSION__': JSON.stringify(packageJson.version),
    },

    build: {
        outDir: 'dist',
        assetsDir: 'assets',
        rollupOptions: {
            // The help page is a second, standalone page served at /help/.
            input: {
                main: 'index.html',
                help: 'help/index.html',
            },
        },
    },

    plugins: [
        VitePWA({
            // Let the app notify users before reloading so an in-progress
            // photo or edit is never discarded by an automatic update.
            registerType: 'prompt',

            // Files in /public to include in the cache
            includeAssets: ['hydrant.svg', 'icon-v3-192.png', 'manifest.json'],

            manifest: false, // We use the existing public/manifest.json, or you can define it here

            workbox: {
                // Critical: This pattern matches the hashed assets Vite generates.
                // Without this, your JS/CSS is NOT cached, and offline mode fails.
                globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2,pbf}'],
                // MapLibre is loaded only when the regional vector basemap is selected; keep its
                // large runtime out of the default offline install cache.
                globIgnores: ['**/maplibre-gl-*.js', '**/maplibre-gl-worker-*.mjs'],

                // Increase the limit for caching (e.g., Leaflet chunks can be large)
                maximumFileSizeToCacheInBytes: 3 * 1024 * 1024, // 3 MiB

                // The app shell answers every navigation by default. Let the
                // help page and the static legal pages (public/impressum/,
                // public/datenschutz/) load themselves instead of being
                // replaced by the app.
                navigateFallbackDenylist: [/^\/help(\/|$)/, /^\/impressum(\/|$)/, /^\/datenschutz(\/|$)/],
            }
        }),
        createDevCspStylePlugin(),
        createLegalPagesPlugin(),
    ]
});
