/// <reference types="vitest/config" />
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  base: "/lucknow-locality-explorer/",
  plugins: [react()],
  test: { environment: "jsdom" },
});
