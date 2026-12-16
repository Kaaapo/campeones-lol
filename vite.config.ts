import { defineConfig } from 'vite';

export default defineConfig({
  // Rutas relativas: el sitio compilado funciona en la raíz de un dominio o en
  // una subcarpeta (GitHub Pages, el servidor de la universidad, etc.).
  base: './',
  // Permite servir la versión compilada a través de un túnel de Cloudflare.
  preview: {
    port: 4317,
    strictPort: true,
    allowedHosts: ['.trycloudflare.com'],
  },
  build: {
    target: 'es2022',
    assetsInlineLimit: 0,
  },
});
