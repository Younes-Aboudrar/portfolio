<script lang="ts">
	import { t } from '#lib/i18n/i18n.svelte.ts';
	import { contact } from '#lib/contact.ts';

	// Each pen box sits slightly differently, as if drawn one after the other.
	const tilts = ['nb-tilt-l', 'nb-tilt-r', 'nb-tilt-s', 'nb-tilt-r'];
</script>

<section id="intro" class="grid lg:grid-cols-[1.05fr_1fr] gap-x-16 gap-y-12 items-start pt-11 pb-4" aria-labelledby="hero-title">
	<div class="min-w-0">
		<h1 id="hero-title" class="nb-hand text-pen text-[2.9rem] sm:text-6xl lg:text-[3.5rem] xl:text-[4rem] leading-[1.05]">{contact.displayName}</h1>
		<p class="mt-3.5 text-xl sm:text-[1.35rem] font-bold leading-snug">{t().hero.headline}</p>
		<p class="mt-2.5 max-w-xl text-lg leading-relaxed text-ink-2">{t().hero.mission}</p>
		<p class="mt-5 max-w-xl text-lg leading-loose"><mark class="nb-mark">{t().hero.badge}</mark></p>
		<p class="mt-2 max-w-xl text-[0.95rem] leading-relaxed text-ink-2">{t().hero.objective}</p>
		<div class="flex flex-wrap items-center gap-x-6 gap-y-4 mt-7">
			<a href="/contact" class="nb-cta nb-sketch">{t().hero.ctaContact}</a>
			<a href="/projects" class="nb-link text-[1.05rem] font-bold">{t().notebook.allProjects}</a>
			<p class="nb-hand inline-flex items-center gap-2 text-lg text-redpen -rotate-2">
				<span class="nb-arrow nb-arrow-left" aria-hidden="true"></span>{t().notebook.locationNote}
			</p>
		</div>
	</div>

	<figure class="min-w-0 pt-1" aria-labelledby="sketch-caption">
		<p class="nb-hand text-pen text-[1.7rem] leading-tight text-center mb-5">{t().notebook.tagline}</p>
		<ol>
			{#each t().notebook.sketch.steps as step, i}
				<li>
					{#if i > 0}
						<div class="grid grid-cols-[minmax(0,18rem)_4.75rem] justify-center gap-x-4" aria-hidden="true">
							<span class="nb-arrow nb-arrow-down mx-auto my-3.5 text-pen text-[1.5rem]"></span>
						</div>
					{/if}
					<div class="grid grid-cols-[minmax(0,18rem)_4.75rem] items-center justify-center gap-x-4">
						<div class="nb-sketch bg-card px-4 py-2.5 {tilts[i % tilts.length]}">
							<p class="nb-hand text-pen text-[1.3rem] leading-tight">{step.title}</p>
							<p class="mt-0.5 text-[0.82rem] leading-snug text-ink-2">{step.detail}</p>
						</div>
						<p class="nb-hand text-redpen text-xl leading-tight">{step.note}</p>
					</div>
				</li>
			{/each}
		</ol>
		<figcaption id="sketch-caption" class="nb-hand text-ink-2 text-lg text-center mt-5">{t().notebook.sketch.caption}</figcaption>
	</figure>
</section>
