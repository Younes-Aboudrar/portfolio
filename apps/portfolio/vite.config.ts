import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import adapter from '@sveltejs/adapter-static';

export default defineConfig({
	// Shown in the notebook page header as the date of the current edition.
	define: { __BUILD_DATE__: JSON.stringify(new Date().toISOString().slice(0, 10)) },
	plugins: [tailwindcss(), sveltekit({ adapter: adapter({ fallback: '404.html' }) })]
});
