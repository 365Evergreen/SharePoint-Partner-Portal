import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }) => {
  const isProduction = mode === 'production'
  
  return {
    plugins: [
      react({
        // Enable React Fast Refresh in development
        fastRefresh: !isProduction,
        // Optimize React for production
        babel: {
          compact: isProduction,
        }
      })
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './'),
        '@/components': path.resolve(__dirname, './components'),
        '@/services': path.resolve(__dirname, './services'),
        '@/hooks': path.resolve(__dirname, './hooks'),
        '@/config': path.resolve(__dirname, './config'),
        '@/styles': path.resolve(__dirname, './styles'),
      }
    },
    define: {
      // Make environment variables available to the app
      'process.env': {},
      // Define global constants
      __DEV__: !isProduction,
      __PROD__: isProduction,
    },
    build: {
      outDir: 'dist',
      sourcemap: isProduction ? false : true, // Disable sourcemaps in production for security
      minify: isProduction ? 'esbuild' : false,
      target: 'es2020', // Modern browsers support
      cssCodeSplit: true, // Split CSS into separate files
      rollupOptions: {
        output: {
          // Optimize chunk splitting for better caching
          manualChunks: {
            // Core React libraries
            'react-vendor': ['react', 'react-dom'],
            // Microsoft Graph and authentication
            'microsoft-graph': [
              '@azure/msal-browser', 
              '@microsoft/microsoft-graph-client'
            ],
            // UI and charting libraries
            'ui-vendor': ['lucide-react', 'recharts'],
            // Form handling
            'form-vendor': ['react-hook-form'],
            // Notifications
            'notification-vendor': ['sonner']
          },
          // Optimize asset naming for caching
          chunkFileNames: 'assets/js/[name]-[hash].js',
          entryFileNames: 'assets/js/[name]-[hash].js',
          assetFileNames: (assetInfo) => {
            const info = assetInfo.name?.split('.') || []
            let extType = info[info.length - 1]
            if (/png|jpe?g|svg|gif|tiff|bmp|ico/i.test(extType || '')) {
              extType = 'img'
            } else if (/woff|woff2|eot|ttf|otf/i.test(extType || '')) {
              extType = 'fonts'
            }
            return `assets/${extType}/[name]-[hash][extname]`
          }
        },
        // External dependencies that should not be bundled
        external: isProduction ? [] : []
      },
      // Optimize for production
      ...(isProduction && {
        terserOptions: {
          compress: {
            drop_console: true, // Remove console.log in production
            drop_debugger: true,
          }
        }
      })
    },
    server: {
      port: 3000,
      host: true,
      // Enable CORS for development
      cors: true,
      // Proxy configuration for development API calls
      proxy: {
        '/api': {
          target: 'http://localhost:7071',
          changeOrigin: true,
          secure: false
        }
      }
    },
    preview: {
      port: 3000,
      host: true,
      cors: true
    },
    // Optimize dependencies pre-bundling
    optimizeDeps: {
      include: [
        'react',
        'react-dom',
        'lucide-react',
        'recharts',
        '@azure/msal-browser',
        '@microsoft/microsoft-graph-client'
      ],
      exclude: []
    },
    // Configure CSS processing
    css: {
      devSourcemap: !isProduction,
      preprocessorOptions: {
        // Add any CSS preprocessor options here if needed
      }
    },
    // Performance optimizations
    esbuild: {
      // Remove unused imports in production
      treeShaking: isProduction,
      // Minify identifiers in production
      minifyIdentifiers: isProduction,
      // Keep names for better debugging in development
      keepNames: !isProduction
    }
  }
})