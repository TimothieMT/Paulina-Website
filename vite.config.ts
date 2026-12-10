import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // Bibliotheken getrennt vom eigenen Code ausliefern: Sie ändern sich selten
        // und bleiben so im Browser-Cache, wenn nur Texte angepasst werden.
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          if (id.includes('@mui') || id.includes('@emotion')) return 'mui';
          return 'vendor';
        },
      },
    },
  },
})
