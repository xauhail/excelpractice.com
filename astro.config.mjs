// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://docs.astro.build/config
export default defineConfig({
  site: 'https://excelpractice.com',
  vite: {
    plugins: [tailwindcss()],
  },
});
