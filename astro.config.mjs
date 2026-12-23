import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://www.arritechltd.com',
  output: 'server',
  trailingSlash: 'never',
  adapter: node({ mode: 'standalone' }),
  devToolbar: { enabled: false },
  vite: {
    plugins: [tailwindcss()],
    // Bundle every package into dist/, so a release folder runs without node_modules.
    ssr: { noExternal: true },
  },
});
