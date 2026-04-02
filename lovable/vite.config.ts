import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  base: "/lovable/",
  build: {
    outDir: "../lovable-dist",
    emptyOutDir: true,
  },
  server: {
    host: "0.0.0.0",
    port: 5001,
    allowedHosts: true,
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
