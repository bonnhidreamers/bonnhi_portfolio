import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import esbuild from 'esbuild';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: './',
    optimizeDeps: {
      entries: ['src/app.html', 'src/main.tsx'],
    },
    build: {
      rollupOptions: {
        input: path.resolve(__dirname, 'src/app.html'),
      },
    },
    plugins: [
      react(),
      tailwindcss(),
      // Serve src/app.html during `vite dev` so root index.html stays standalone
      {
        name: 'serve-app-html-in-dev',
        apply: 'serve',
        configureServer(server) {
          server.middlewares.use(async (req, res, next) => {
            const urlPath = (req.url || '').split('?')[0];
            if (urlPath === '/' || urlPath === '/index.html') {
              try {
                const template = fs.readFileSync(
                  path.resolve(__dirname, 'src/app.html'),
                  'utf-8'
                );
                const html = await server.transformIndexHtml(
                  req.url || '/',
                  template
                );
                res.statusCode = 200;
                res.setHeader('Content-Type', 'text/html');
                res.end(html);
                return;
              } catch (err) {
                next(err);
                return;
              }
            }
            next();
          });
        },
      },
      // Copies src/assets into dist/, fixes dist/index.html path, and builds standalone
      // root index.html + assets/ so opening index.html in a browser or hosting root
      // on GitHub Pages works directly.
      {
        name: 'build-standalone-root-index',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const distNestedHtml = path.join(distDir, 'src', 'app.html');
          const distIndexHtml = path.join(distDir, 'index.html');
          if (fs.existsSync(distNestedHtml)) {
            const builtHtml = fs
              .readFileSync(distNestedHtml, 'utf-8')
              .replaceAll('../assets/', './assets/');
            fs.writeFileSync(distIndexHtml, builtHtml, 'utf-8');
            fs.rmSync(distNestedHtml, {force: true});
            const distSrcDir = path.join(distDir, 'src');
            if (fs.existsSync(distSrcDir) && fs.readdirSync(distSrcDir).length === 0) {
              fs.rmdirSync(distSrcDir);
            }
          }

          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          const rootAssetsDir = path.resolve(__dirname, 'assets');
          fs.rmSync(rootAssetsDir, {recursive: true, force: true});
          fs.mkdirSync(rootAssetsDir, {recursive: true});

          // Copy compiled Tailwind CSS from dist/assets/
          const distBundleAssets = path.resolve(distDir, 'assets');
          const cssFiles = fs.existsSync(distBundleAssets)
            ? fs.readdirSync(distBundleAssets).filter((f) => f.endsWith('.css'))
            : [];
          if (cssFiles.length > 0) {
            fs.copyFileSync(
              path.join(distBundleAssets, cssFiles[0]),
              path.join(rootAssetsDir, 'app.css')
            );
          }

          // Bundle JS + imported images as classic IIFE script so index.html works
          // both over HTTP/HTTPS (GitHub Pages) and local file:// in any browser.
          esbuild.buildSync({
            entryPoints: [path.resolve(__dirname, 'src/main.tsx')],
            bundle: true,
            minify: true,
            format: 'iife',
            jsx: 'automatic',
            outfile: path.join(rootAssetsDir, 'app.js'),
            publicPath: './assets/',
            assetNames: '[name]-[hash]',
            loader: {
              '.css': 'empty',
              '.jpg': 'file',
              '.jpeg': 'file',
              '.png': 'file',
              '.webp': 'file',
              '.svg': 'file',
            },
            alias: {
              '@': path.resolve(__dirname, '.'),
            },
          });

          const templateHtml = fs.readFileSync(
            path.resolve(__dirname, 'src/app.html'),
            'utf-8'
          );
          const standaloneHtml = templateHtml
            .replace(
              '</head>',
              '    <link rel="stylesheet" href="./assets/app.css" />\n  </head>'
            )
            .replace(
              '<script type="module" src="/src/main.tsx"></script>',
              '<script defer src="./assets/app.js"></script>'
            );

          fs.writeFileSync(
            path.resolve(__dirname, 'index.html'),
            standaloneHtml,
            'utf-8'
          );
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
