<script lang="ts">
	import PageShell from '#lib/components/PageShell.svelte';
	import Hero from '#lib/components/Hero.svelte';
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import { t } from '#lib/i18n/i18n.svelte.ts';
	import { pageNumber } from '#lib/notebook.ts';

	// One project per side of the profile: software, industrial data, control.
	const selected = $derived(
		['maintenance-manager', 'pfa-qualite-industrielle-iot', 'controle-vitesse-compresseur'].flatMap((slug) =>
			t().projects.items.filter((project) => project.slug === slug)
		)
	);

	// The log lists the most recent steps of the path, newest first.
	const log = $derived.by(() => {
		const entries = [
			...t().experience.jobs.map((entry) => ({ id: entry.id, date: entry.date, place: entry.company, what: entry.role, href: `/experience#${entry.id}` })),
			...t().experience.activities.map((entry) => ({ id: entry.id, date: entry.date, place: entry.company, what: entry.role, href: `/experience#${entry.id}` })),
			...t().education.items.map((entry) => ({ id: entry.id, date: entry.date, place: entry.institution, what: entry.degree, href: `/education#${entry.id}` }))
		];
		return ['ensem-nancy', 'ocp', 'aeroensem', 'codealpha'].flatMap((id) => entries.filter((entry) => entry.id === id));
	});
</script>

<PageShell title={t().nav.home} description={t().meta.description}>
	<Hero />

	<div class="grid lg:grid-cols-2 gap-x-16 gap-y-10 pt-10">
		<nav aria-labelledby="contents-heading">
			<h2 id="contents-heading" class="nb-hand text-pen text-4xl mb-1">{t().notebook.contents}</h2>
			<ol>
				{#each t().home.pages as item}
					<li>
						<a href={item.href} class="group block py-2.5 text-ink">
							<span class="flex items-baseline gap-3">
								<strong class="text-[1.05rem] group-hover:text-pen">{item.title}</strong>
								<span class="nb-leader" aria-hidden="true"></span>
								<span class="font-mono text-[0.8rem] text-ink-3" aria-hidden="true">{pageNumber(item.href)}</span>
							</span>
							<span class="block mt-0.5 text-[0.92rem] leading-snug text-ink-2">{item.description}</span>
						</a>
					</li>
				{/each}
			</ol>
		</nav>

		<section aria-labelledby="log-heading">
			<h2 id="log-heading" class="nb-hand text-pen text-4xl mb-1">{t().notebook.log}</h2>
			<ul>
				{#each log as entry}
					<li class="py-2.5 border-b border-rule">
						<p class="nb-hand text-pen text-lg leading-snug">{entry.date}</p>
						<p class="mt-0.5 leading-snug"><a href={entry.href} class="font-bold text-ink hover:text-pen">{entry.place}</a> <span class="text-[0.95rem] text-ink-2">— {entry.what}</span></p>
					</li>
				{/each}
			</ul>
		</section>
	</div>

	<section class="pt-12" aria-labelledby="selected-heading">
		<div class="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
			<h2 id="selected-heading" class="nb-hand text-pen text-4xl">{t().notebook.selectedWork}</h2>
			<a href="/projects" class="nb-link inline-flex items-center gap-2 font-bold">{t().notebook.allProjects}<span class="nb-arrow" aria-hidden="true"></span></a>
		</div>
		<div class="grid md:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-10 mt-8">
			{#each selected as project, i (project.slug)}
				<ProjectCard {project} taped tilt={i} />
			{/each}
		</div>
	</section>
</PageShell>
