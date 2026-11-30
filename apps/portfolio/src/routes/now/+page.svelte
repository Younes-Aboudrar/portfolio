<script lang="ts">
	import { t } from '#lib/i18n/i18n.svelte.ts';
	import PageShell from '#lib/components/PageShell.svelte';
	import SectionHeading from '#lib/components/SectionHeading.svelte';
</script>

<PageShell title={t().now.heading} description={t().now.subheading} section={t().nav.now} narrow>
	<div class="pt-9">
		<a href="/" class="nb-link inline-flex items-center gap-2 text-[0.95rem] font-semibold">
			<span class="nb-arrow nb-arrow-left" aria-hidden="true"></span>
			aboudrar.dev
		</a>

		<header class="mt-6">
			<SectionHeading headingLevel={1} title={t().now.heading} />
			<p class="mt-3 text-lg text-ink-2">{t().now.subheading}</p>
		</header>

		<section class="mt-11" aria-labelledby="now-focus">
			<SectionHeading title={t().now.focusTitle} id="now-focus" />
			<ol class="mt-3 border-b border-rule">
				{#each t().now.focus as item, i}
					<li class="grid grid-cols-[2.6rem_minmax(0,1fr)] gap-x-2 py-4 border-t border-rule">
						<span class="nb-hand text-3xl leading-none text-redpen" aria-hidden="true">{i + 1}.</span>
						<div>
							<h3 class="text-lg font-bold leading-snug">{item.title}</h3>
							<p class="mt-1 text-[0.95rem] leading-relaxed text-ink-2">{item.detail}</p>
						</div>
					</li>
				{/each}
			</ol>
		</section>

		<section class="mt-11" aria-labelledby="now-currently">
			<SectionHeading title={t().now.currentlyTitle} id="now-currently" />
			<ul class="nb-dashes mt-4 space-y-2.5 text-ink-2">
				{#each t().now.currently as item}
					<li>{item}</li>
				{/each}
			</ul>
		</section>
	</div>
</PageShell>
