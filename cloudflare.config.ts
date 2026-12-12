import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'a-little-further',
    compatibilityDate: '2026-12-12',
    domains: ['sa3d.zerv.top'],
    assets: {
      htmlHandling: 'auto-trailing-slash',
      notFoundHandling: '404-page',
    },
  },
});
