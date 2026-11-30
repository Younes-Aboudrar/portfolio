<script lang="ts">
	import { page } from '$app/state';
	import Seo from '#lib/components/Seo.svelte';
	import { getLocale, t } from '#lib/i18n/i18n.svelte.ts';
	import { buildDate, pageNumber } from '#lib/notebook.ts';
	import type { Snippet } from 'svelte';
	import Navbar from './Navbar.svelte';
	import Footer from './Footer.svelte';

	let {
		title,
		description,
		section = title,
		type = 'website',
		narrow = false,
		children
	}: {
		title: string;
		description: string;
		/** Written in the "Section" field of the page header. Defaults to the title. */
		section?: string;
		type?: string;
		narrow?: boolean;
		children: Snippet;
	} = $props();
</script>

<Seo {title} {description} {type} />

<div class="min-h-screen flex flex-col pt-16" id="top">
	<Navbar />
	<main class="nb-quad flex-grow w-full pb-16">
		<div class="{narrow ? 'max-w-4xl' : 'max-w-6xl'} mx-auto px-4 sm:px-6 lg:px-8 w-full pt-6">
			<dl class="nb-fields sm:grid-cols-[minmax(0,1fr)_repeat(3,max-content)]">
				<div class="nb-field nb-field-wide">
					<dt class="nb-field-label">{t().notebook.fields.section}</dt>
					<dd class="nb-field-value">{section}</dd>
				</div>
				<div class="nb-field max-sm:hidden sm:min-w-28">
					<dt class="nb-field-label">{t().notebook.fields.book}</dt>
					<dd class="nb-field-value">1</dd>
				</div>
				<div class="nb-field">
					<dt class="nb-field-label">{t().notebook.fields.date}</dt>
					<dd class="nb-field-value">{buildDate(getLocale())}</dd>
				</div>
				<div class="nb-field sm:min-w-24">
					<dt class="nb-field-label">{t().notebook.fields.page}</dt>
					<dd class="nb-field-value">{pageNumber(page.url.pathname)}</dd>
				</div>
			</dl>
			{@render children()}
		</div>
	</main>
	<Footer />
</div>
