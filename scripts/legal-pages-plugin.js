/**
 * The legal pages are plain static files in public/impressum/index.html and
 * public/datenschutz/index.html. GitHub Pages serves them at /impressum/ and
 * /datenschutz/; the Vite dev and preview servers would answer those URLs with
 * the app's index.html instead. This plugin maps the folder URLs to the files
 * so local runs and the E2E tests see the same pages as production.
 */
export function rewriteLegalPageUrl(url) {
  const match = /^\/(impressum|datenschutz)\/?(?=$|[?#])/.exec(url || '');
  return match ? `/${match[1]}/index.html${url.slice(match[0].length)}` : url;
}

function middleware(req, _res, next) {
  req.url = rewriteLegalPageUrl(req.url);
  next();
}

export function createLegalPagesPlugin() {
  return {
    name: 'legal-pages',
    configureServer(server) {
      server.middlewares.use(middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware);
    },
  };
}
