import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import fs from "node:fs/promises";

/**
 * Custom Vite plugin to serve pre-rendered output assets (emails, documents, etc.)
 * directly as raw static files, bypassing Vite's parse5 HTML-transform middleware.
 * Fixes parse5 XHTML 1.0 Transitional doctype warnings.
 */
function rawOutputStaticPlugin(): Plugin {
  return {
    name: "serve-raw-output",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url && (req.url.startsWith("/output/") || req.url.startsWith("/output\\"))) {
          const cleanUrl = req.url.split("?")[0];
          const filePath = path.resolve(process.cwd(), "." + cleanUrl);
          try {
            const content = await fs.readFile(filePath);
            if (cleanUrl.endsWith(".html")) {
              res.setHeader("Content-Type", "text/html; charset=utf-8");
            } else if (cleanUrl.endsWith(".txt")) {
              res.setHeader("Content-Type", "text/plain; charset=utf-8");
            } else if (cleanUrl.endsWith(".pdf")) {
              res.setHeader("Content-Type", "application/pdf");
            } else if (cleanUrl.endsWith(".png")) {
              res.setHeader("Content-Type", "image/png");
            } else if (cleanUrl.endsWith(".svg")) {
              res.setHeader("Content-Type", "image/svg+xml");
            }
            res.end(content);
            return;
          } catch {
            next();
            return;
          }
        }
        next();
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), rawOutputStaticPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 3000,
    open: false,
    hmr: {
      overlay: false,
    },
    watch: {
      ignored: [
        "**/output/**",
        "**/assets/**",
        "**/*.jpg",
        "**/*.jpeg",
        "**/*.png",
        "**/*.pdf",
        "**/*.svg",
      ],
    },
    fs: {
      allow: ["."],
    },
  },
});
