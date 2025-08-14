import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Production configuration
// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue({
      // Disable dev tools in production
      reactivityTransform: false
    })
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  base: '/',
  // Configure static assets
  publicDir: 'public',
  // Build configuration
  build: {
    // Ensure public assets are copied to the dist directory
    assetsDir: 'assets',
    // Enable source maps in development, disable in production
    sourcemap: process.env.NODE_ENV !== 'production',
    // Configure rollup options
    rollupOptions: {
      output: {
        // Ensure consistent hashing for better caching
        entryFileNames: 'assets/[name]-[hash].js',
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash][extname]'
      }
    },
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true
      }
    }
  },
  // Disable dev server overlay
  server: {
    hmr: {
      overlay: false
    }
  }
})
