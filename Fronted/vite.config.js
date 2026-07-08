// /Frontend/vite.config.js

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  
  // ¡ELIMINA O COMENTA LA SECCIÓN esbuild COMPLETA!
  // esbuild: { ... }, 

  base: '/', 
  appType: 'spa', 

  server: {
    port: 3000, 
  },
});