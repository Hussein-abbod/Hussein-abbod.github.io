import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" so the built site works from any folder or sub-path (GitHub Pages, Netlify, cPanel).
export default defineConfig({
  plugins: [react()],
  base: "./",
});
