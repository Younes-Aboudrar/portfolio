<script lang="ts">
	import { t } from '#lib/i18n/i18n.svelte.ts';
	import SectionHeading from './SectionHeading.svelte';

	let { headingLevel = 2 }: { headingLevel?: 1 | 2 } = $props();
</script>

<section id="about" class="pt-10">
	<SectionHeading title={t().about.heading} {headingLevel} />

	<div class="grid md:grid-cols-[1.25fr_1fr] gap-x-14 gap-y-12 mt-7">
		<div class="space-y-5 text-lg leading-relaxed">
			<p>{t().about.body}</p>
			<p class="text-ink-2">{t().about.body2}</p>
		</div>

		<dl class="nb-taped nb-tilt-r self-start px-6 pt-8 pb-4">
			{#each t().about.facts as fact}
				<div class="py-2.5 border-b border-rule last:border-b-0">
					<dt class="nb-label">{fact.label}</dt>
					<dd class="nb-hand mt-0.5 text-xl leading-snug text-pen break-words">{fact.value}</dd>
				</div>
			{/each}
		</dl>
	</div>
</section>
