<script lang="ts">
	import { getLocale, t } from '#lib/i18n/i18n.svelte.ts';
	import SectionHeading from './SectionHeading.svelte';
	import LearningLinks from './LearningLinks.svelte';
	import { learningLinks } from '#lib/learning.ts';
	import siteStatus from '#lib/site-status.json';

	let { headingLevel = 2 }: { headingLevel?: 1 | 2 } = $props();
</script>

<section id="education" class="pt-10">
	<SectionHeading {headingLevel} title={t().education.heading} />
	{#if !siteStatus.blog && !siteStatus.wiki}<p class="mt-4 max-w-3xl text-sm text-ink-3">{t().learning.pausedNote}</p>{/if}
	<div class="mt-7 border-b-[1.5px] border-ink-3">
		{#each t().education.items as ed}
			<article id={ed.id} class="relative grid md:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] gap-x-12 gap-y-3 py-8 border-t-[1.5px] border-ink-3 scroll-mt-24 focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-redpen">
				<div>
					<p class="nb-hand text-xl leading-snug text-pen">{ed.date}</p>
					<p class="mt-1.5 font-bold">{ed.institution}</p>
				</div>
				<div class="min-w-0">
					<svelte:element this={headingLevel === 1 ? 'h2' : 'h3'} class="text-xl sm:text-2xl font-bold leading-tight"><a href={learningLinks(ed.id, getLocale()).blog} class="text-ink hover:text-pen after:absolute after:inset-0 focus-visible:underline">{ed.degree}</a></svelte:element>
					<p class="mt-3 text-[0.95rem] leading-relaxed text-ink-2">{ed.highlight}</p>
					<LearningLinks id={ed.id} learning={ed.learning} />
				</div>
			</article>
		{/each}
	</div>
</section>
