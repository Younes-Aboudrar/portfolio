<script lang="ts">
	import { hasImage } from '#lib/images.ts';
	import { t } from '#lib/i18n/i18n.svelte.ts';
	import type { Project } from '#lib/i18n/types.ts';

	let {
		project,
		compact = false,
		taped = false,
		tilt = 0
	}: {
		project: Project;
		compact?: boolean;
		/** Home page: a sheet taped onto the page. Elsewhere: a ruled entry. */
		taped?: boolean;
		tilt?: number;
	} = $props();

	let photoError = $state(false);
	const tilts = ['nb-tilt-l', 'nb-tilt-r', 'nb-tilt-s'];
	const showImage = $derived(!compact && !!project.image && hasImage(project.image) && !photoError);
</script>

{#if taped}
	<a
		href="/projects/{project.slug}"
		class="nb-taped {tilt % 2 === 1 ? 'nb-taped-one' : ''} {tilts[tilt % tilts.length]} group flex flex-col h-full min-w-0 px-5 pt-7 pb-5 text-ink"
	>
		<p class="nb-hand text-pen text-lg leading-snug">{project.context}</p>
		<h3 class="mt-1.5 text-[1.35rem] font-bold leading-tight group-hover:text-pen">{project.title}</h3>
		<p class="mt-2 mb-4 text-[0.95rem] leading-relaxed text-ink-2">{project.tagline}</p>
		<ul class="nb-terms mt-auto pt-2.5 border-t border-dashed border-ink-3 font-mono text-[0.8rem] lowercase">
			{#each project.tech.slice(0, 6) as tech}<li>{tech}</li>{/each}
		</ul>
		<p class="nb-hand mt-2.5 text-lg leading-snug text-redpen">{project.status}</p>
	</a>
{:else}
	<a
		href="/projects/{project.slug}"
		class="group grid sm:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] gap-x-10 gap-y-2 min-w-0 py-7 border-t-[1.5px] border-ink-3 text-ink"
	>
		<div class="min-w-0">
			<p class="nb-hand text-pen text-lg leading-snug">{project.context}</p>
			<p class="nb-hand mt-1 text-[1.05rem] leading-snug text-redpen">{project.status}</p>
			{#if showImage}
				<img src="/{project.image}" alt="" loading="lazy" onerror={() => (photoError = true)} class="nb-sheet w-full aspect-video object-cover mt-4 p-1.5" />
			{/if}
		</div>
		<div class="min-w-0">
			<h3 class="text-xl sm:text-2xl font-bold leading-tight group-hover:text-pen">{project.title}</h3>
			<p class="mt-2 text-[0.95rem] leading-relaxed text-ink-2">{project.tagline}</p>
			<ul class="nb-terms mt-3 font-mono text-[0.8rem] lowercase text-ink-2">
				{#each project.tech.slice(0, 5) as tech}<li>{tech}</li>{/each}
			</ul>
			<p class="inline-flex items-center gap-2 mt-3 text-sm font-semibold text-pen group-hover:text-redpen">
				{t().projects.viewDetails}<span class="nb-arrow" aria-hidden="true"></span>
			</p>
		</div>
	</a>
{/if}
