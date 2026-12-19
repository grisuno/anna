import react from "@vitejs/plugin-react";
import { nodePolyfills } from "vite-plugin-node-polyfills";
import { defineConfig } from "vitest/config";

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    ...(mode === "test"
      ? []
      : [nodePolyfills({ globals: { Buffer: true, global: true, process: true } })]),
  ],
  build: {
    rollupOptions: {
      input: { main: "index.html", private: "private.html" },
    },
  },
  server: { port: 5173, strictPort: true },
  preview: { port: 4173, strictPort: true },
  test: {
    environment: "node",
    include: ["test/**/*.test.ts"],
  },
}));
