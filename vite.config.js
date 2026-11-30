import { defineConfig } from 'vite';
import { resolve } from 'node:path';

// Two routes only:  /  (index.html)  and  /guide-price  (guide-price.html)
// This middleware makes /guide-price work in `npm run dev`, `npm run preview`
// and Bolt's preview. (On Cloudflare, html_handling "auto-trailing-slash" does it.)
const PAGE2 = /^\/guide-price\/?(\?.*)?$/;

function cleanUrlRewrite() {
  const rewrite = (req, _res, next) => {
    if (req.url && PAGE2.test(req.url)) {
      const query = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
      req.url = '/guide-price.html' + query;
    }
    next();
  };
  return {
    name: 'clean-url-rewrite',
    configureServer(server) {
      server.middlewares.use(rewrite);
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewrite);
    },
  };
}

export default defineConfig({
  plugins: [cleanUrlRewrite()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    assetsDir: '', // flat output: every built file sits at the top level of dist/
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        'guide-price': resolve(__dirname, 'guide-price.html'),
        '404': resolve(__dirname, '404.html'),
      },
    },
  },
});
