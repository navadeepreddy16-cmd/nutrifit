import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            // Split react ecosystem
            if (id.includes('react') || id.includes('react-dom')) {
              return 'vendor-react';
            }
            // Split Framer Motion
            if (id.includes('framer-motion')) {
              return 'vendor-framer';
            }
            // Split GSAP
            if (id.includes('gsap')) {
              return 'vendor-gsap';
            }
            // Split Lucide Icons
            if (id.includes('lucide-react')) {
              return 'vendor-lucide';
            }
            // Group remaining small libraries (e.g. Lenis)
            return 'vendor-others';
          }
        }
      }
    },
    chunkSizeWarningLimit: 750
  }
})
