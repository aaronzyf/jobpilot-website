import { defineConfig } from 'astro/config';

// Deployed as a GitHub Pages project site at its own domain: https://jobpilot.aaronzyf.com/
export default defineConfig({
  site: 'https://jobpilot.aaronzyf.com',
  base: '/',
  build: {
    inlineStylesheets: 'auto',
  },
});
