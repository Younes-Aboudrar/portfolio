<script lang="ts">
	import { page } from '$app/state';
	import { t } from '#lib/i18n/i18n.svelte.ts';
	import Navbar from '#lib/components/Navbar.svelte';
	import Footer from '#lib/components/Footer.svelte';
</script>

<svelte:head>
	<title>{page.status} | Younes ABOUDRAR</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="min-h-screen flex flex-col pt-16" id="top">
	<Navbar />
	<main class="nb-quad flex-grow w-full pb-16">
		<div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20 text-center">
			<h1 class="nb-hand text-8xl leading-none text-pen">{page.status}</h1>
			<p class="nb-hand mt-4 text-2xl text-redpen -rotate-2">{page.status === 404 ? t().misc.notFound : page.error?.message}</p>
			<p class="mt-10"><a href="/" class="nb-cta nb-sketch bg-card">{t().nav.home}</a></p>
		</div>
	</main>
	<Footer />
</div>
