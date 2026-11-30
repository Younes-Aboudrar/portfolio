<script lang="ts">
	import { getLocale, t } from '#lib/i18n/i18n.svelte.ts';
	import { learningLinks } from '#lib/learning.ts';
	import siteStatus from '#lib/site-status.json';

	let { id, learning }: { id: string; learning: string[] } = $props();
	const links = $derived(learningLinks(id, getLocale()));
</script>

<div class="mt-5 pt-4 border-t border-dashed border-ink-3">
	<p class="nb-label mb-1.5">{t().learning.heading}</p>
	<ul class="nb-dashes nb-hand space-y-1 text-[1.1rem] leading-snug text-pen">
		{#each learning as item}
			<li>{item}</li>
		{/each}
	</ul>
	<div class="relative z-10 flex flex-wrap gap-x-7 gap-y-2 mt-4 text-[0.95rem]">
		<a href={links.blog} class="nb-link inline-flex flex-wrap items-center gap-x-2 font-semibold">
			{t().learning.blog}
			{#if !siteStatus.blog}<span class="text-sm font-normal text-ink-3">· {t().learning.paused}</span>{/if}
			<span class="nb-arrow nb-arrow-out text-[0.75em]" aria-hidden="true"></span>
		</a>
		<a href={links.wiki} class="nb-link inline-flex flex-wrap items-center gap-x-2 font-semibold">
			{t().learning.wiki}
			{#if !siteStatus.wiki}<span class="text-sm font-normal text-ink-3">· {t().learning.paused}</span>{/if}
			<span class="nb-arrow nb-arrow-out text-[0.75em]" aria-hidden="true"></span>
		</a>
	</div>
</div>
