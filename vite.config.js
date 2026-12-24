import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  base: '/',
  plugins: [react()],
  resolve: {
    alias: {
      '@assets': path.resolve(__dirname, './src/assets'),
      '@data': path.resolve(__dirname, './src/data'),
    },
  },
  build: {
    chunkSizeWarningLimit: 2500,
    reportCompressedSize: false,
    rollupOptions: {
      maxParallelFileOps: 4,
      output: {
        manualChunks(id) {
          const normalized = id.replace(/\\/g, '/');
          if (normalized.includes('/node_modules/')) {
            if (normalized.includes('@excalidraw')) return 'vendor-excalidraw';
            if (normalized.includes('mermaid')) return 'vendor-mermaid';
            if (normalized.includes('cytoscape') || normalized.includes('dagre') || normalized.includes('d3')) return 'vendor-diagrams';
            if (normalized.includes('monaco-editor') || normalized.includes('@monaco-editor')) return 'vendor-monaco';
            if (normalized.includes('prismjs')) return 'vendor-prism';
            if (normalized.includes('katex') || normalized.includes('react-katex')) return 'vendor-katex';
            if (normalized.includes('xlsx') || normalized.includes('jspdf') || normalized.includes('jszip') || normalized.includes('file-saver')) return 'vendor-docs';
            if (normalized.includes('fabric') || normalized.includes('dom-to-image') || normalized.includes('html-to-image')) return 'vendor-canvas';
            if (normalized.includes('framer-motion')) return 'vendor-motion';
            if (normalized.includes('lucide-react') || normalized.includes('@heroicons')) return 'vendor-icons';
            if (normalized.includes('react-router') || normalized.includes('react-router-dom') || normalized.includes('react-router-hash-link')) return 'vendor-router';
            if (normalized.includes('react') || normalized.includes('react-dom') || normalized.includes('scheduler') || normalized.includes('react-helmet')) return 'vendor-react-core';
            return 'vendor-misc';
          }
          // Group study module files per module (in batches of 5 topics) to avoid 15,000+ micro-chunks and Rollup heap OOM
          const studyMatch = normalized.match(/\/src\/components\/study\/([^/]+)\/topics\/([^/]+)\/(.*)/);
          if (studyMatch) {
            const [, subject, modSlug, rest] = studyMatch;
            const numMatch = rest.match(/(?:Topic|topic)(\d+)/);
            const batch = numMatch ? `g${Math.floor(Number(numMatch[1]) / 5)}` : 'shared';
            return `study-${subject}-${modSlug}-${batch}`;
          }
        },
      },
    },
  },
  optimizeDeps: {
    exclude: ['@ffmpeg/ffmpeg', '@ffmpeg/core', '@ffmpeg/util'],
  },
  server: {
    headers: {
      'Cross-Origin-Opener-Policy': 'same-origin',
      'Cross-Origin-Embedder-Policy': 'require-corp',
    },
  },
});