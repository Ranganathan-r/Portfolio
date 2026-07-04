import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";

const disableHmr = process.env.DISABLE_HMR === "true" || process.env.DISABLE_HMR === "1";

export default defineConfig(() => ({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "."),
    },
  },
  server: disableHmr
    ? {
        hmr: false,
        watch: false,
      }
    : {},
}));
