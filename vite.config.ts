import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

// base './' keeps every asset path relative, so the site works at
// udt155.github.io/<repo>/ today and at a custom domain later, unchanged.
export default defineConfig({
  base: './',
  plugins: [react()],
});
