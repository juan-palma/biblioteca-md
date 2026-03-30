// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import svelte from '@astrojs/svelte';

// https://astro.build/config
const siteURL = 'https://site-demo.idalibre.com';
export default defineConfig({
	site: siteURL,
	integrations: [
		sitemap({
			filter: (page) =>
				page !== `${siteURL}/en-construccion/` &&
				page !== `${siteURL}/test/`,
		}),
		mdx(),
		svelte()
	]
});
