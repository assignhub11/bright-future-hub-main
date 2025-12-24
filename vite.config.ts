import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    // Local dev proxy for Google Apps Script to avoid CORS during development.
    // Set DEV_PROXY_TARGET in your environment (e.g., in .env.local) to your Apps Script URL
    // then point VITE_SHEETS_WEBHOOK_URL to the proxy path (.netlify/functions/proxy or /api/proxy)
    proxy: {
      // Netlify function path (also works as a convenient proxy path during dev)
      '/.netlify/functions/proxy': {
        target: process.env.DEV_PROXY_TARGET || process.env.SHEETS_WEBHOOK_URL || process.env.VITE_SHEETS_WEBHOOK_URL,
        changeOrigin: true,
        secure: false,
        // keep content-type header as-is
      },
      // Vercel style API path
      '/api/proxy': {
        target: process.env.DEV_PROXY_TARGET || process.env.SHEETS_WEBHOOK_URL || process.env.VITE_SHEETS_WEBHOOK_URL,
        changeOrigin: true,
        secure: false,
      },
    },
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
