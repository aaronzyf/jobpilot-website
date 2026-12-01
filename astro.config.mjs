import { defineConfig } from 'astro/config';

// Deployed as a GitHub Pages project site: https://aaronzyf.github.io/jobpilot-website/
export default defineConfig({
  site: 'https://aaronzyf.github.io',
  base: '/jobpilot-website',
  build: {
    inlineStylesheets: 'auto',
  },
});
