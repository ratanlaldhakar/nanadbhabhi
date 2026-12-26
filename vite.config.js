import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    watch: {
      // Prevent Windows EBUSY crashes when adding/copying large media files
      ignored: ['**/assets/**', '**/public/assets/**'],
    },
  },
});
