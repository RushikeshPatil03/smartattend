import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";
import fs from "node:fs";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const https =
    env.SSL_KEY_PATH && env.SSL_CERT_PATH
      ? {
          key: fs.readFileSync(env.SSL_KEY_PATH),
          cert: fs.readFileSync(env.SSL_CERT_PATH),
        }
      : undefined;

  return {
    plugins: [
      tailwindcss(),
      react(),
      VitePWA({
        registerType: "autoUpdate",
        manifest: false,
        workbox: {
          clientsClaim: true,
          skipWaiting: true,
          cleanupOutdatedCaches: true,
          navigateFallback: null,
          globPatterns: ["**/*.{js,css,html,ico,png,svg,json}"],
          globIgnores: ["**/models/**"],
          maximumFileSizeToCacheInBytes: 20 * 1024 * 1024, // 20 MB for face models & wasm
          runtimeCaching: [
            {
              urlPattern: ({ request }) => request.mode === "navigate",
              handler: "NetworkFirst",
              options: {
                cacheName: "smartattend-pages-v1",
                networkTimeoutSeconds: 3,
              },
            },
            {
              urlPattern: /\/models\/.*/i,
              handler: "CacheFirst",
              options: {
                cacheName: "smartattend-ai-models-v1",
                expiration: {
                  maxEntries: 35,
                  maxAgeSeconds: 30 * 24 * 60 * 60,
                },
              },
            },
          ],
        },
      }),
    ],
    build: {
      target: "es2020",
      chunkSizeWarningLimit: 1200,
    },
    server: {
      host: true,
      port: 5173,
      strictPort: true,
      https,
      allowedHosts: [".loca.lt", ".localtunnel.me", ".trycloudflare.com", ".ts.net", ".tailscale.net"],
      proxy: {
        "/api": {
          target: env.VITE_API_PROXY_TARGET || "http://127.0.0.1:4000",
          changeOrigin: true,
          secure: false,
        },
      },
    },
  };
});
