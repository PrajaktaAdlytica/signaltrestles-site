import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  build: {
    outDir: "dist/client",
    rollupOptions: { output: { manualChunks(id) {
      if (!id.includes('node_modules')) return;
      if (/remotion/.test(id)) return 'film';
      if (/recharts|d3-|victory-vendor/.test(id)) return 'charts';
      if (/gsap/.test(id)) return 'scroll';
      if (/motion/.test(id)) return 'motion';
      if (/react-dom|react-router|\/react\//.test(id)) return 'react';
    } } },
  },
  optimizeDeps: {
    include: ["react", "react-dom/client"],
  },
  server: {
    host: "0.0.0.0",
    allowedHosts: ["terminal.local"],
    warmup: {
      clientFiles: ["./src/main.jsx"],
    },
  },
  plugins: [react()],
});
