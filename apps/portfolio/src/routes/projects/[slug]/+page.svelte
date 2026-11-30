<script lang="ts">
	import { hasImage } from '#lib/images.ts';
	import { page } from '$app/state';
	import { t } from '#lib/i18n/i18n.svelte.ts';
	import PageShell from '#lib/components/PageShell.svelte';
	import ProjectCard from '#lib/components/ProjectCard.svelte';

	let slug = $derived(page.params.slug);
	let project = $derived(t().projects.items.find((item) => item.slug === slug));
	let category = $derived(t().projects.categories.find((item) => item.id === project?.category));
	let photoError = $state(false);

	const related = $derived(
		project
			? t().projects.items.filter((item) => item.slug !== project.slug && item.category === project.category).slice(0, 2)
			: []
	);
</script>

<PageShell
	title={project?.title ?? '404'}
	description={project?.tagline ?? t().meta.description}
	section={category?.title ?? t().nav.projects}
	type="article"
	narrow
>
	{#if project}
		{@const links = project.links ?? {}}
		{@const hasLinks = Boolean(links.github || links.demo)}

		<div class="pt-9">
			<a href={'/projects/' + project.category} class="nb-link inline-flex items-center gap-2 text-[0.95rem] font-semibold">
				<span class="nb-arrow nb-arrow-left" aria-hidden="true"></span>
				{t().projects.backToProjects}
			</a>

			<header class="mt-6">
				<p class="flex flex-wrap items-baseline gap-x-5 gap-y-1">
					<a href={'/projects/' + project.category} class="nb-link text-[0.95rem] font-semibold">{category?.title}</a>
					<span class="nb-hand text-xl leading-snug text-redpen">{project.status}</span>
					<span class="font-mono text-sm text-ink-3">{project.date}</span>
				</p>

				<h1 class="nb-hand mt-3 text-[2.1rem] sm:text-5xl leading-[1.12] text-pen break-words">{project.title}</h1>
				<p class="mt-4 font-bold">{project.context}</p>
				<p class="mt-2 text-xl leading-relaxed text-ink-2">{project.tagline}</p>

				{#if hasLinks}
					<div class="flex flex-wrap gap-3 mt-6">
						{#if links.github}
							<a href={links.github} target="_blank" rel="noopener noreferrer" class="nb-btn nb-btn-solid">
								{t().projects.github}<span class="nb-arrow nb-arrow-out text-[0.8em]" aria-hidden="true"></span>
							</a>
						{/if}
						{#if links.demo}
							<a href={links.demo} target="_blank" rel="noopener noreferrer" class="nb-btn bg-card">
								{t().projects.live}<span class="nb-arrow nb-arrow-out text-[0.8em]" aria-hidden="true"></span>
							</a>
						{/if}
					</div>
				{/if}
			</header>

			{#if project.image && hasImage(project.image) && !photoError}
				<figure class="nb-taped nb-tilt-s mt-12 p-2">
					<img src="/{project.image}" alt={project.title} onerror={() => (photoError = true)} class="w-full" />
				</figure>
			{:else}
				<hr class="mt-9 border-t-[1.5px] border-ink-3" />
			{/if}

			<p class="mt-9 text-lg leading-relaxed">{project.description}</p>

			<div class="grid md:grid-cols-2 gap-x-8 gap-y-10 mt-12">
				<section class="nb-taped nb-tilt-l px-6 pt-8 pb-6">
					<h2 class="text-xl font-bold">{t().projects.challengesLabel}</h2>
					<p class="mt-2.5 text-[0.95rem] leading-relaxed text-ink-2">{project.challenges}</p>
				</section>
				<section class="nb-taped nb-taped-one nb-tilt-r px-6 pt-8 pb-6">
					<h2 class="text-xl font-bold">{t().projects.solutionsLabel}</h2>
					<p class="mt-2.5 text-[0.95rem] leading-relaxed text-ink-2">{project.solutions}</p>
				</section>
			</div>

			<section class="mt-12">
				<h2 class="nb-hand text-[2rem] leading-tight text-pen">{t().projects.techLabel}</h2>
				<ul class="nb-terms mt-3 font-mono text-[0.95rem]">
					{#each project.tech as tech}<li>{tech}</li>{/each}
				</ul>
			</section>

			<section class="nb-sketch mt-12 px-6 pt-5 pb-6 bg-card">
				<h2 class="nb-hand text-[2rem] leading-tight text-pen">{t().projects.lessonsLabel}</h2>
				<ul class="nb-dashes mt-3 space-y-2.5">
					{#each project.lessons as lesson}
						<li class="leading-relaxed">{lesson}</li>
					{/each}
				</ul>
			</section>

			{#if related.length}
				<section class="mt-14">
					<h2 class="nb-hand mb-4 text-[2rem] leading-tight text-pen">{t().projects.relatedLabel}</h2>
					<div class="border-b-[1.5px] border-ink-3">
						{#each related as relatedProject (relatedProject.slug)}
							<ProjectCard project={relatedProject} />
						{/each}
					</div>
				</section>
			{/if}
		</div>
	{:else}
		<div class="pt-16 pb-10 text-center">
			<h1 class="nb-hand text-7xl text-pen">404</h1>
			<p class="mt-6"><a href="/" class="nb-link font-semibold">{t().misc.notFound}</a></p>
		</div>
	{/if}
</PageShell>
