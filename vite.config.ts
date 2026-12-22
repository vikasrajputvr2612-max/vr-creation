import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';

// Copies src/assets into dist/ so root-relative URLs like
// "/src/assets/images/..." (e.g. generate_image output) still resolve
// in production builds. Do not remove.
import { mediaAssetsPlugin } from "./export-plugins/media-assets-plugin.ts";const copyUnbundledSrcAssets: Plugin = {
  name: 'copy-unbundled-src-assets',
  apply: 'build',
  closeBundle() {
    const distDir = path.resolve(__dirname, 'dist');
    const srcAssets = path.resolve(__dirname, 'src/assets');
    const distAssets = path.resolve(distDir, 'src/assets');
    if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
      fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
    }
  }
};

export default defineConfig({
  plugins: [
  react(),
  tailwindcss(),
  copyUnbundledSrcAssets, mediaAssetsPlugin()],

  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.')
    },
    dedupe: ['react', 'react-dom', 'react-router']
  },
  server: {
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    // Do not modify—file watching is disabled to prevent flickering during agent edits.
    hmr: process.env.DISABLE_HMR !== 'true',
    // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
    watch: process.env.DISABLE_HMR === 'true' ? undefined : {},
    port: parseInt(process.env.PORT || '5173', 10),
    allowedHosts: true
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router', 'motion/react']
  }
});