import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {build as viteBuild, defineConfig, type Plugin} from 'vite';
import {VitePWA} from 'vite-plugin-pwa';
import {viteSingleFile} from 'vite-plugin-singlefile';

function getLatestMtimeMs(targets: string[]): number {
  let latest = 0;
  const walk = (p: string) => {
    if (!fs.existsSync(p)) return;
    const stat = fs.statSync(p);
    if (stat.mtimeMs > latest) latest = stat.mtimeMs;
    if (stat.isDirectory()) {
      for (const entry of fs.readdirSync(p)) {
        if (entry === 'node_modules' || entry === 'dist' || entry.startsWith('.')) continue;
        walk(path.join(p, entry));
      }
    }
  };
  for (const t of targets) walk(t);
  return latest;
}

function standaloneVirtualPwaPlugin(): Plugin {
  const virtualId = 'virtual:pwa-register';
  const resolvedId = '\0virtual:pwa-register';
  return {
    name: 'standalone-virtual-pwa-noop',
    resolveId(id) {
      if (id === virtualId) return resolvedId;
      return null;
    },
    load(id) {
      if (id === resolvedId) {
        return 'export function registerSW() { return () => Promise.resolve(); }';
      }
      return null;
    },
  };
}

async function generateStandaloneHtml(rootDir: string): Promise<string> {
  const output = await viteBuild({
    root: rootDir,
    configFile: false,
    mode: 'production',
    logLevel: 'silent',
    resolve: {
      alias: {
        '@': path.resolve(rootDir, '.'),
      },
    },
    plugins: [
      standaloneVirtualPwaPlugin(),
      react(),
      tailwindcss(),
      viteSingleFile({removeViteModuleLoader: false}),
    ],
    build: {
      write: false,
      emptyOutDir: false,
      assetsInlineLimit: 10 * 1024 * 1024,
      rollupOptions: {
        output: {
          inlineDynamicImports: true,
        },
      },
    },
  });

  const outputs = Array.isArray(output) ? output : [output];
  for (const chunkOrBundle of outputs) {
    if ('output' in chunkOrBundle) {
      for (const item of chunkOrBundle.output) {
        if (item.type === 'asset' && item.fileName.endsWith('.html')) {
          return typeof item.source === 'string'
            ? item.source
            : Buffer.from(item.source).toString('utf8');
        }
      }
    }
  }

  throw new Error('Standalone HTML asset was not produced.');
}

function autoUpdatingStandaloneHtmlPlugin(rootDir: string): Plugin {
  let cachedHtml: string | null = null;
  let cachedMtime = 0;
  let pendingBuild: Promise<string> | null = null;

  const ensureLatestHtml = async (): Promise<string> => {
    const watchTargets = [
      path.join(rootDir, 'src'),
      path.join(rootDir, 'index.html'),
      path.join(rootDir, 'package.json'),
    ];
    const currentMtime = getLatestMtimeMs(watchTargets);
    if (cachedHtml && cachedMtime >= currentMtime) {
      return cachedHtml;
    }
    if (!pendingBuild) {
      pendingBuild = generateStandaloneHtml(rootDir)
        .then((html) => {
          cachedHtml = html;
          cachedMtime = currentMtime;
          return html;
        })
        .finally(() => {
          pendingBuild = null;
        });
    }
    return pendingBuild;
  };

  return {
    name: 'auto-updating-standalone-html',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const cleanUrl = (req.url ?? '').split('?')[0];
        if (cleanUrl !== '/oquv-platforma.html') {
          next();
          return;
        }
        try {
          const html = await ensureLatestHtml();
          res.statusCode = 200;
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.setHeader(
            'Content-Disposition',
            'attachment; filename="oquv-platforma.html"'
          );
          res.setHeader('Cache-Control', 'no-store, max-age=0');
          res.end(html);
        } catch (err) {
          next(err);
        }
      });
    },
    async closeBundle(error?: Error) {
      if (error) return;
      const distDir = path.resolve(rootDir, 'dist');
      if (!fs.existsSync(distDir)) return;
      const html = await generateStandaloneHtml(rootDir);
      fs.writeFileSync(path.join(distDir, 'oquv-platforma.html'), html, 'utf8');
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: [
          'icon.svg',
          'apple-touch-icon.png',
          'pwa-192x192.png',
          'pwa-512x512.png',
          'pwa-maskable-512x512.png',
        ],
        manifest: {
          id: '/',
          name: 'O‘quv Platforma · Harbiy Akademiya',
          short_name: 'OquvPlatforma',
          description:
            'O‘quv Platforma: Harbiy Akademiya (700 asosiy + 1800 qurollar savoli), DTM Trening (12 OTM yo‘nalishi × 500 savol) va Milliy Sertifikat (25 fan/til × 500 savol).',
          theme_color: '#080a0f',
          background_color: '#080a0f',
          display: 'standalone',
          start_url: '/',
          scope: '/',
          lang: 'uz',
          icons: [
            {
              src: '/pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,ico,png,svg,jpg,woff,woff2}'],
          maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
          runtimeCaching: [
            {
              urlPattern: /\/api\/(?:telemetry\/attempt|attempts\/sync)$/,
              method: 'POST',
              handler: 'NetworkOnly',
              options: {
                backgroundSync: {
                  name: 'oquv-test-results-sync',
                  options: {
                    maxRetentionTime: 24 * 60,
                  },
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'gstatic-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
        devOptions: {
          enabled: true,
          type: 'module',
        },
      }),
      autoUpdatingStandaloneHtmlPlugin(__dirname),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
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
