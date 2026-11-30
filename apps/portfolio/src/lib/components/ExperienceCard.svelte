<script lang="ts">
	import { getLocale, t } from '#lib/i18n/i18n.svelte.ts';
	import SectionHeading from './SectionHeading.svelte';
	import LearningLinks from './LearningLinks.svelte';
	import { learningLinks } from '#lib/learning.ts';
	import siteStatus from '#lib/site-status.json';

	let { headingLevel = 2, group = 'professional' }: { headingLevel?: 1 | 2; group?: 'professional' | 'extracurricular' } = $props();
	const extracurricular = $derived(group === 'extracurricular');
	const items = $derived(extracurricular ? t().experience.activities : t().experience.jobs);
</script>

<section id={extracurricular ? 'extracurricular' : 'experience'} class={extracurricular ? 'pt-14' : 'pt-10'}>
	<SectionHeading {headingLevel} title={extracurricular ? t().experience.extracurricularHeading : t().experience.professionalHeading} />
	{#if !extracurricular && !siteStatus.blog && !siteStatus.wiki}<p class="mt-4 max-w-3xl text-sm text-ink-3">{t().learning.pausedNote}</p>{/if}
	<div class="mt-7 border-b-[1.5px] border-ink-3">
		{#each items as job}
			<article id={job.id} class="relative grid md:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] gap-x-12 gap-y-3 py-8 border-t-[1.5px] border-ink-3 scroll-mt-24 focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-redpen">
				<div>
					<p class="nb-hand text-xl leading-snug text-pen">{job.date}</p>
					<p class="mt-1.5 font-bold">{job.company}</p>
				</div>
				<div class="min-w-0">
					<svelte:element this={headingLevel === 1 ? 'h2' : 'h3'} class="text-xl sm:text-2xl font-bold leading-tight"><a href={learningLinks(job.id, getLocale()).blog} class="text-ink hover:text-pen after:absolute after:inset-0 focus-visible:underline">{job.role}</a></svelte:element>
					{#if job.tech?.length}<ul class="nb-terms mt-3 font-mono text-[0.82rem] text-ink-2">{#each job.tech as tech}<li>{tech}</li>{/each}</ul>{/if}
					<ul class="nb-dashes mt-4 space-y-2.5">{#each job.tasks as task}<li class="text-[0.95rem] leading-relaxed text-ink-2">{task}</li>{/each}</ul>
					<LearningLinks id={job.id} learning={job.learning} />
				</div>
			</article>
		{/each}
	</div>
</section>
