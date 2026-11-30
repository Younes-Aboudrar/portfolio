<script lang="ts">
	import { t } from '#lib/i18n/i18n.svelte.ts';
	import type { ProjectCategory } from '#lib/i18n/types.ts';
	import SectionHeading from './SectionHeading.svelte';
	import ProjectCard from './ProjectCard.svelte';

	let { headingLevel = 2, category }: { headingLevel?: 1 | 2; category?: ProjectCategory } = $props();
	const selectedCategory = $derived(t().projects.categories.find((item) => item.id === category));
	const items = $derived(t().projects.items.filter((item) => item.category === category));
	const groups = $derived(
		category === 'academic'
			? [
					{ id: 'academic-projects', title: t().projects.academicProjects, items: items.filter((item) => item.kind === 'project') },
					{ id: 'academic-coursework', title: t().projects.coursework, items: items.filter((item) => item.kind === 'coursework') }
				]
			: [{ id: 'category-projects', title: selectedCategory?.title ?? '', items }]
	);
	const tilts = ['nb-tilt-l', 'nb-tilt-r', 'nb-tilt-s'];
</script>

<section id="projects" class="pt-10">
	{#if selectedCategory}
		<a href="/projects" class="nb-link inline-flex items-center gap-2 mb-5 text-[0.95rem] font-semibold">
			<span class="nb-arrow nb-arrow-left" aria-hidden="true"></span>
			{t().projects.allCategories}
		</a>
	{/if}

	<SectionHeading {headingLevel} title={selectedCategory?.title ?? t().projects.heading} />
	<p class="mt-4 max-w-3xl text-lg leading-relaxed text-ink-2">
		{selectedCategory?.description ?? t().projects.subheading}
	</p>

	{#if !selectedCategory}
		<div class="grid md:grid-cols-3 gap-x-8 gap-y-10 mt-11">
			{#each t().projects.categories as group, i}
				{@const count = t().projects.items.filter((item) => item.category === group.id).length}
				<a href={'/projects/' + group.id} class="nb-taped {i % 2 === 1 ? 'nb-taped-one' : ''} {tilts[i % tilts.length]} group flex flex-col h-full px-6 pt-8 pb-5 text-ink">
					<h2 class="text-2xl font-bold leading-tight group-hover:text-pen">{group.title}</h2>
					<p class="mt-3 mb-5 text-[0.95rem] leading-relaxed text-ink-2">{group.description}</p>
					<p class="nb-hand inline-flex items-center gap-2 mt-auto text-xl text-redpen">
						{count} {count === 1 ? t().projects.projectSingular : t().projects.projectPlural}<span class="nb-arrow" aria-hidden="true"></span>
					</p>
				</a>
			{/each}
		</div>
	{:else}
		<nav aria-label={t().projects.heading} class="flex flex-wrap gap-2 mt-8">
			{#each t().projects.categories as group}
				<a href={'/projects/' + group.id} aria-current={group.id === category ? 'page' : undefined} class="nb-btn bg-card aria-[current=page]:bg-ink aria-[current=page]:text-paper">
					{group.title}
				</a>
			{/each}
		</nav>
		{#if category === 'academic'}
			<div class="flex flex-wrap gap-x-6 gap-y-2 mt-6">
				{#each groups as group}
					<a href={'#' + group.id} class="nb-link text-[0.95rem] font-semibold">{group.title} ({group.items.length})</a>
				{/each}
			</div>
		{/if}
		<div class="mt-9 space-y-14">
			{#each groups as group}
				{#if group.items.length}
					<div id={group.id} class="scroll-mt-24">
						{#if category === 'academic'}
							<h2 class="nb-hand mb-4 text-[1.9rem] min-[26rem]:text-[2.1rem] sm:text-4xl leading-[1.1] text-pen break-words">{group.title}</h2>
						{/if}
						<div class="border-b-[1.5px] border-ink-3">
							{#each group.items as project (project.slug)}
								<ProjectCard {project} compact={project.kind === 'coursework'} />
							{/each}
						</div>
					</div>
				{/if}
			{/each}
		</div>
	{/if}
</section>
