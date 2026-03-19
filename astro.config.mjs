import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://voyadores-design-system.vercel.app',
  markdown: {
    // Comment and keyword colors pass WCAG AA on the dark code surface
    shikiConfig: { theme: 'github-dark-high-contrast' },
  },
  vite: {
    css: {
      devSourcemap: true,
    },
  },
});
