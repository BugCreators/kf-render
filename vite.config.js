import { defineConfig } from 'vite';
import vendorAssetPlugin from './scripts/vendor-assets.mjs';
import { readdirSync } from 'node:fs';
function pages(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const file = directory + '/' + entry.name;
    return entry.isDirectory() ? pages(file) : file.endsWith('.html') ? [file] : [];
  });
}
export default defineConfig(({ mode }) => ({
  base: './',
  publicDir: false,
  plugins: [vendorAssetPlugin()],
  build: {
    target: 'chrome86',
    cssTarget: 'chrome86',
    ...(mode === 'library'
      ? {
          copyPublicDir: false,
          emptyOutDir: false,
          lib: { entry: 'src/index.js' },
          rolldownOptions: {
            external: ['kity'],
            output: [
              { format: 'es', entryFileNames: 'kityformula-render.js' },
              {
                format: 'iife',
                exports: 'named',
                name: 'KityFormulaRender',
                entryFileNames: 'kity-formula-render.all.min.js',
              },
              {
                format: 'iife',
                exports: 'named',
                name: 'KityFormulaRender',
                entryFileNames: 'kity-formula-render.all.js',
                minify: 'dce-only',
              },
            ].map((output) => ({ ...output, globals: { kity: 'Kity' } })),
          },
        }
      : { rolldownOptions: { input: ['index.html', ...pages('examples')] } }),
  },
}));
