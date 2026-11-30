import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';

const CF_TOKEN = process.env.PUBLIC_CF_ANALYTICS;
const head = CF_TOKEN
	? [
			{
				tag: 'script',
				attrs: {
					defer: true,
					src: 'https://static.cloudflareinsights.com/beacon.min.js',
					'data-cf-beacon': JSON.stringify({ token: CF_TOKEN })
				}
			}
		]
	: [];

export default defineConfig({
	site: 'https://abwiki.aboudrar.dev',
	integrations: [
		starlight({
			title: 'abwiki',
			defaultLocale: 'fr',
			locales: {
				fr: { label: 'Français', lang: 'fr' },
				en: { label: 'English', lang: 'en' }
			},
			favicon: '/favicon.svg',
			description:
				"Le wiki personnel de Younes Aboudrar — mon second cerveau en ligne.",
			customCss: ['./src/styles/custom.css'],
			lastUpdated: true,
			editLink: {
				baseUrl: 'https://github.com/Younes-Aboudrar/portfolio/edit/main/apps/wiki/'
			},
			head,
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/Younes-Aboudrar' },
				{ icon: 'rss', label: 'Blog', href: 'https://blog.aboudrar.dev' }
			],
			// Index tabs of the notebook, in reading order rather than alphabetical.
			sidebar: [
				{ label: 'Accueil', translations: { en: 'Home' }, link: '/' },
				{ label: 'Guide', items: [{ autogenerate: { directory: 'guide' } }] },
				{ label: 'Programmation', translations: { en: 'Programming' }, items: [{ autogenerate: { directory: 'programming' } }] },
				{ label: 'Ingénierie', translations: { en: 'Engineering' }, items: [{ autogenerate: { directory: 'engineering' } }] },
				{ label: 'Maths & Physique', translations: { en: 'Maths & Physics' }, items: [{ autogenerate: { directory: 'math-physics' } }] },
				{ label: 'IA / ML', translations: { en: 'AI / ML' }, items: [{ autogenerate: { directory: 'ai-ml' } }] },
				{ label: 'Outils & DevOps', translations: { en: 'Tools & DevOps' }, items: [{ autogenerate: { directory: 'tools-devops' } }] },
				{ label: 'Logistique & Transport', translations: { en: 'Logistics & Freight' }, items: [{ autogenerate: { directory: 'logistics' } }] },
				{ label: 'Finance & Mindset', items: [{ autogenerate: { directory: 'finance-mindset' } }] }
			],
			components: {
				Footer: './src/components/Footer.astro',
				PageTitle: './src/components/PageTitle.astro',
				Pagination: './src/components/Pagination.astro'
			}
		})
	],
	vite: {
		plugins: [tailwindcss()],
		ssr: {
			noExternal: ['cookie']
		}
	}
});