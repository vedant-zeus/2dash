import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    host: true, // Optional: allows access from network
    open: true  // Optional: automatically opens browser
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});