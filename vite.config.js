import { defineConfig } from 'vite';
import { readdirSync } from 'node:fs';
function pages(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const file = directory + '/' + entry.name;
    return entry.isDirectory() ? pages(file) : file.endsWith('.html') ? [file] : [];
  });
}
export default defineConfig(({ mode }) => ({
  base: './',
  build: {
    target: 'chrome86',
    cssTarget: 'chrome86',
    ...(mode === 'library'
      ? {
          copyPublicDir: false,
          emptyOutDir: false,
          lib: { entry: 'src/index.js' },
          rolldownOptions: {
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
            ],
          },
        }
      : { rolldownOptions: { input: ['index.html', ...pages('examples')] } }),
  },
}));
