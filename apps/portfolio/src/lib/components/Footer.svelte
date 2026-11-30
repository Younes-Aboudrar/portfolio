<script lang="ts">
	import { t } from '#lib/i18n/i18n.svelte.ts';
	import { contact } from '#lib/contact.ts';
	import siteStatus from '#lib/site-status.json';
</script>

<footer class="border-t-[1.5px] border-ink bg-paper">
	<div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-7">
		<div class="grid gap-x-12 gap-y-9 md:grid-cols-[1.3fr_1fr_1.2fr]">
			<div>
				<p class="flex items-end gap-3">
					<span class="nb-label pb-1">{t().notebook.signed}</span>
					<span class="nb-hand text-pen text-2xl leading-tight border-b-[1.5px] border-ink-3 pl-1 pr-6">{contact.signature}</span>
				</p>
				<p class="mt-4 text-sm text-ink-2">{t().footer.tagline}</p>
				<p class="mt-1 text-sm text-ink-3">{contact.location}</p>
			</div>

			<nav aria-labelledby="footer-explore">
				<h2 id="footer-explore" class="nb-label mb-3">{t().home.heading}</h2>
				<ul class="space-y-1.5 text-[0.95rem]">
					<li><a href="/" class="text-ink hover:text-pen">{t().nav.home}</a></li>
					<li><a href="/projects" class="text-ink hover:text-pen">{t().nav.projects}</a></li>
					<li><a href="/contact" class="text-ink hover:text-pen">{t().nav.contact}</a></li>
					<li><a href="/now" class="text-ink hover:text-pen">{t().nav.now}</a></li>
					{#if siteStatus.wiki}
						<li>
							<a href={contact.wiki} target="_blank" rel="noopener noreferrer" class="nb-link inline-flex items-center gap-1">
								{t().nav.wiki}<span class="nb-arrow nb-arrow-out text-[0.7em]" aria-hidden="true"></span>
							</a>
						</li>
					{/if}
					{#if siteStatus.blog}
						<li>
							<a href={contact.blog} target="_blank" rel="noopener noreferrer" class="nb-link inline-flex items-center gap-1">
								{t().nav.blog}<span class="nb-arrow nb-arrow-out text-[0.7em]" aria-hidden="true"></span>
							</a>
						</li>
					{/if}
				</ul>
			</nav>

			<div>
				<h2 class="nb-label mb-3">{t().contact.socials}</h2>
				<ul class="space-y-1.5 text-[0.95rem]">
					<li><a href="mailto:{contact.email}" class="nb-link">{contact.email}</a></li>
					<li><a href={contact.phoneHref} class="nb-link">{contact.phone}</a></li>
					<li class="flex flex-wrap gap-x-4">
						<a href="https://github.com/{contact.github}" target="_blank" rel="noopener noreferrer" class="nb-link">GitHub</a>
						<a href="https://linkedin.com/in/{contact.linkedin}" target="_blank" rel="noopener noreferrer" class="nb-link">LinkedIn</a>
					</li>
				</ul>
			</div>
		</div>

		<div class="flex flex-wrap items-center justify-between gap-4 mt-9 pt-5 border-t border-rule">
			<p class="text-sm text-ink-3">© {new Date().getFullYear()} {contact.name}. {t().footer.madeWith}</p>
			<a href="#top" aria-label={t().footer.backToTop} class="nb-btn w-11 px-0">
				<span class="nb-arrow nb-arrow-up" aria-hidden="true"></span>
			</a>
		</div>
	</div>
</footer>
