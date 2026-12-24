import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {copyFileSync} from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

// Vercel serve 404.html, con stato 404, per gli indirizzi non previsti in vercel.json.
// È una copia di index.html: ci pensa React a mostrare la pagina NotFound.
const notFoundPage = () => ({
  name: 'not-found-page',
  apply: 'build' as const,
  closeBundle() {
    copyFileSync('dist/index.html', 'dist/404.html');
  },
});

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), notFoundPage()],
    base: '/', 
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      host: '0.0.0.0',
      port: 3000,
      allowedHosts: true as const,
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
