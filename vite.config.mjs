import { defineConfig } from 'vite';
import { respoCssPlugin } from './.calcit/modules/respo.calcit/vite-plugin-respo-css.mjs';

// Resolve versioned Caps assets against this project's npm dependencies.
export default defineConfig({
  plugins: [respoCssPlugin()],
  resolve: { preserveSymlinks: true },
});
