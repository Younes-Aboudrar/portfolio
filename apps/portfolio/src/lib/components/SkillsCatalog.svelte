<script lang="ts">
	import { t } from '#lib/i18n/i18n.svelte.ts';
	import SectionHeading from './SectionHeading.svelte';

	let { headingLevel = 2 }: { headingLevel?: 1 | 2 } = $props();
	let query = $state('');
	let domain = $state('all');
	const normalize = (value: string) => value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
	const categories = $derived(t().skills.categories);
	const filtered = $derived.by(() => {
		const term = normalize(query);
		return categories
			.filter((category) => domain === 'all' || category.id === domain)
			.map((category) => ({
				...category,
				items: normalize(`${category.category} ${category.context}`).includes(term)
					? category.items
					: category.items.filter((item) => normalize(item).includes(term))
			}))
			.filter((category) => category.items.length > 0);
	});
	const count = $derived(filtered.reduce((total, category) => total + category.items.length, 0));
	const journey = $derived([
		...t().experience.jobs.map((entry) => ({ id: entry.id, label: entry.company, href: `/experience#${entry.id}` })),
		...t().experience.activities.map((entry) => ({ id: entry.id, label: entry.company, href: `/experience#${entry.id}` })),
		...t().education.items.map((entry) => ({ id: entry.id, label: entry.institution, href: `/education#${entry.id}` }))
	]);
</script>

<section id="skills" class="pt-10">
	<SectionHeading {headingLevel} title={t().skills.heading} />
	<p class="mt-4 max-w-3xl text-lg leading-relaxed text-ink-2">{t().skills.intro}</p>

	<div class="nb-sheet grid gap-x-10 gap-y-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,19rem)] mt-8 px-5 sm:px-6 pt-5 pb-6">
		<div class="min-w-0">
			<label for="skill-search" class="nb-label block">{t().skills.search}</label>
			<input id="skill-search" type="search" bind:value={query} placeholder={t().skills.searchPlaceholder} class="nb-input" />
		</div>
		<div class="min-w-0">
			<label for="skill-domain" class="nb-label block mb-1.5">{t().skills.domain}</label>
			<select id="skill-domain" bind:value={domain} class="nb-select">
				<option value="all">{t().skills.allDomains}</option>
				{#each categories as category}<option value={category.id}>{category.category}</option>{/each}
			</select>
		</div>
	</div>
	<div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 mt-5 mb-6">
		<p role="status" aria-live="polite" aria-atomic="true" class="nb-hand text-xl leading-snug text-redpen">{count} {t().skills.results}</p>
		{#if query || domain !== 'all'}
			<button type="button" onclick={() => { query = ''; domain = 'all'; }} class="nb-link text-[0.95rem] font-semibold cursor-pointer">{t().skills.clear}</button>
		{/if}
	</div>

	<div class="grid md:grid-cols-2 gap-x-8 gap-y-8 items-start">
		{#each filtered as category (category.id)}
			<article id={`skill-${category.id}`} aria-labelledby={`skill-heading-${category.id}`} class="nb-sheet min-w-0 scroll-mt-24 px-5 sm:px-6 pt-5 pb-5">
				<svelte:element this={headingLevel === 1 ? 'h2' : 'h3'} id={`skill-heading-${category.id}`} class="text-xl font-bold leading-tight">{category.category}</svelte:element>
				<p class="mt-1.5 text-sm leading-relaxed text-ink-3">{category.context}</p>
				<ul class="nb-terms mt-4 pt-3.5 border-t border-dashed border-ink-3 text-[0.97rem] leading-relaxed">
					{#each category.items as item}
						<li>{item}</li>
					{/each}
				</ul>
				{#if category.projectSlugs.length || category.journeyIds?.length}
					<details class="mt-4 pt-3.5 border-t border-dashed border-ink-3 text-[0.95rem]">
						<summary class="cursor-pointer font-semibold text-pen hover:text-redpen">{t().skills.examples}</summary>
						<ul class="nb-dashes mt-3 space-y-2">
							{#each t().projects.items.filter((project) => category.projectSlugs.includes(project.slug)) as project}
								<li><a href={`/projects/${project.slug}`} class="nb-link">{project.title}</a></li>
							{/each}
							{#each journey.filter((entry) => category.journeyIds?.includes(entry.id)) as entry}
								<li><a href={entry.href} class="nb-link">{entry.label}</a></li>
							{/each}
						</ul>
					</details>
				{/if}
			</article>
		{:else}
			<p class="nb-sketch md:col-span-2 px-6 py-10 text-center text-ink-2">{t().skills.empty}</p>
		{/each}
	</div>
</section>
