// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
	integrations: [mdx()],
	site: 'https://rhllh.github.io',
	base: '/garden',
	outDir: '../dist/garden'
});
