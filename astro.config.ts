import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://sa3d.zerv.top/',
  output: 'static',
  trailingSlash: 'always',
  integrations: [mdx()],
});
