import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
	site: 'https://blog.aboudrar.dev',
	integrations: [sitemap()],
	markdown: {
		// Code blocks follow the page theme: a light printout by day, a dark one by night.
		shikiConfig: {
			themes: { light: 'github-light', dark: 'github-dark' }
		}
	},
	vite: {
		plugins: [tailwindcss()],
		ssr: {
			noExternal: ['cookie']
		}
	}
});