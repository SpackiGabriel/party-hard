import { fileURLToPath, URL } from "node:url";

import { defineConfig } from "vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import babel from "@rolldown/plugin-babel";
import glsl from "vite-plugin-glsl";

// https://vite.dev/config/
export default defineConfig({
  base: "/party-hard/",
  plugins: [react(), tailwindcss(), babel({ presets: [reactCompilerPreset()] }), glsl()],
  server: { port: 3000 },
  resolve: {
    alias: {
      "~": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  build: {
    outDir: "dist/",
    chunkSizeWarningLimit: 1500,
  },
});
