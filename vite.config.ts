import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import path from 'path'
import generateSitemap from './plugins/sitemap'

export default defineConfig(({ mode }) => {
  // vite build --mode ssr — отдельная SSR-сборка для prerender (node scripts/prerender.mjs)
  const isSsr = mode === 'ssr'
  return {
    plugins: [react(), ...(isSsr ? [] : [generateSitemap()])],
    resolve: { alias: { '@': path.resolve(__dirname, './src') } },
    build: isSsr
      ? { outDir: 'dist-ssr', emptyOutDir: true, ssr: 'src/entry-server.tsx', rollupOptions: { output: { format: 'es' } } }
      : { outDir: 'dist', emptyOutDir: true },
    // зависимости (react-markdown, radix и т.д.) инлайним в SSR-бандл — предсказуемо в Node
    ssr: { noExternal: true },
  }
})
