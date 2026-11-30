<script lang="ts">
	import { t } from '#lib/i18n/i18n.svelte.ts';
	import SectionHeading from './SectionHeading.svelte';

	const tilts = ['nb-tilt-l', 'nb-tilt-r', 'nb-tilt-s'];
</script>

<section id="certifications" class="pt-14">
	<SectionHeading title={t().certifications.heading} />

	<div class="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-10 mt-9">
		{#each t().certifications.items as cert, i}
			<div class="nb-taped {i % 2 === 1 ? 'nb-taped-one' : ''} {tilts[i % tilts.length]} flex flex-col h-full px-6 pt-8 pb-5">
				<h3 class="text-lg font-bold leading-snug">{cert.title}</h3>
				<p class="mt-2 text-[0.95rem] text-ink-2">{cert.issuer}</p>
				<p class="nb-hand mt-auto pt-3 text-lg text-redpen">{cert.date}</p>
			</div>
		{/each}
	</div>
</section>
