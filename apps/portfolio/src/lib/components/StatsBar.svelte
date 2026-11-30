<script lang="ts">
	import { t } from '#lib/i18n/i18n.svelte.ts';
	import SectionHeading from './SectionHeading.svelte';
</script>

<section class="pt-14" aria-labelledby="numbers-heading">
	<SectionHeading title={t().notebook.numbers} id="numbers-heading" />
	<dl class="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-7 mt-6">
		{#each t().stats as stat}
			<div class="flex flex-col-reverse justify-end pb-2 border-b-[1.5px] border-ink-3">
				<dt class="text-sm leading-snug text-ink-2">{stat.label}</dt>
				<dd class="nb-hand mb-1.5 text-5xl leading-none text-pen">{stat.value}{stat.suffix ?? ''}</dd>
			</div>
		{/each}
	</dl>
</section>
