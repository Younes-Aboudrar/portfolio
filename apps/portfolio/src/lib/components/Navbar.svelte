<script lang="ts">
	import { page } from '$app/state';
	import { t } from '#lib/i18n/i18n.svelte.ts';
	import { contact } from '#lib/contact.ts';
	import { pageNumber } from '#lib/notebook.ts';
	import siteStatus from '#lib/site-status.json';
	import ThemeToggle from './ThemeToggle.svelte';
	import LangToggle from './LangToggle.svelte';
	import { Menu, X } from '@lucide/svelte';

	let isMenuOpen = $state(false);

	const siteLinks = $derived([
		{ label: t().nav.about, href: '/about' },
		{ label: t().nav.experience, href: '/experience' },
		{ label: t().nav.projects, href: '/projects' },
		{ label: t().nav.education, href: '/education' },
		{ label: t().nav.skills, href: '/skills' },
		{ label: t().nav.contact, href: '/contact' }
	]);

	const externalLinks = $derived([
		{ label: t().nav.wiki, href: contact.wiki, enabled: siteStatus.wiki },
		{ label: t().nav.blog, href: contact.blog, enabled: siteStatus.blog }
	].filter((link) => link.enabled));

	function isActive(href: string) {
		return page.url.pathname === href || page.url.pathname.startsWith(href + '/');
	}

	function closeMenu() {
		isMenuOpen = false;
	}
</script>

<svelte:window onkeydown={(event) => { if (event.key === 'Escape') closeMenu(); }} />

<nav class="fixed top-0 left-0 right-0 z-50 bg-paper border-b-[1.5px] border-ink">
	<div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="flex items-center justify-between gap-4 h-16">
			<a
				href="/"
				onclick={closeMenu}
				aria-label={t().nav.home}
				aria-current={page.url.pathname === '/' ? 'page' : undefined}
				class="flex items-baseline gap-2 shrink-0 text-[1.05rem] font-bold text-ink hover:text-pen"
			>
				<span class="hidden sm:inline">{contact.displayName}</span><span class="sm:hidden">{contact.signature}</span>
				{#if !externalLinks.length}<span class="hidden xl:inline font-normal text-ink-3">— {t().notebook.brand}</span>{/if}
			</a>

			<div class="hidden xl:flex items-center gap-5">
				<div class="flex items-center gap-3">
					{#each siteLinks as link}
						<a
							href={link.href}
							aria-current={isActive(link.href) ? 'page' : undefined}
							class="px-1.5 py-1 text-[0.95rem] text-ink hover:text-pen aria-[current=page]:bg-marker aria-[current=page]:font-semibold"
						>
							{link.label}
						</a>
					{/each}
				</div>

				{#if externalLinks.length}
					<span class="h-5 w-px bg-ink-3" aria-hidden="true"></span>
				{/if}

				<div class="flex items-center gap-3">
					{#each externalLinks as link}
						<a href={link.href} target="_blank" rel="noopener noreferrer" class="nb-link inline-flex items-center gap-1 text-[0.95rem]">
							{link.label}<span class="nb-arrow nb-arrow-out text-[0.7em]" aria-hidden="true"></span>
						</a>
					{/each}
					<ThemeToggle />
					<LangToggle />
				</div>
			</div>

			<div class="xl:hidden flex items-center gap-2">
				<ThemeToggle />
				<LangToggle />
				<button
					type="button"
					onclick={() => (isMenuOpen = !isMenuOpen)}
					class="nb-btn w-11 px-0"
					aria-label="Menu"
					aria-expanded={isMenuOpen}
					aria-controls="mobile-navigation"
				>
					{#if isMenuOpen}
						<X class="w-5 h-5" />
					{:else}
						<Menu class="w-5 h-5" />
					{/if}
				</button>
			</div>
		</div>
	</div>

	{#if isMenuOpen}
		<div
			id="mobile-navigation"
			class="xl:hidden border-t-[1.5px] border-ink bg-paper px-4 sm:px-6 pt-2 pb-5 max-h-[calc(100vh-4rem)] overflow-y-auto"
		>
			<p class="nb-hand text-pen text-2xl pt-2 pb-1">{t().notebook.contents}</p>
			{#each siteLinks as link}
				<a
					href={link.href}
					onclick={closeMenu}
					aria-current={isActive(link.href) ? 'page' : undefined}
					class="group flex items-baseline gap-3 py-2.5 text-base text-ink"
				>
					<span class="font-bold group-hover:text-pen group-aria-[current=page]:bg-marker group-aria-[current=page]:px-1">{link.label}</span>
					<span class="nb-leader" aria-hidden="true"></span>
					<span class="font-mono text-[0.8rem] text-ink-3" aria-hidden="true">{pageNumber(link.href)}</span>
				</a>
			{/each}

			<div class="flex flex-wrap items-center gap-x-5 gap-y-2 mt-3 pt-4 border-t border-rule text-[0.95rem]">
				{#each externalLinks as link}
					<a href={link.href} target="_blank" rel="noopener noreferrer" onclick={closeMenu} class="nb-link inline-flex items-center gap-1 py-1">
						{link.label}<span class="nb-arrow nb-arrow-out text-[0.7em]" aria-hidden="true"></span>
					</a>
				{/each}
				<a href="https://github.com/{contact.github}" target="_blank" rel="noopener noreferrer" class="nb-link py-1">GitHub</a>
				<a href="https://linkedin.com/in/{contact.linkedin}" target="_blank" rel="noopener noreferrer" class="nb-link py-1">LinkedIn</a>
				<a href="mailto:{contact.email}" class="nb-link py-1">{contact.email}</a>
			</div>
		</div>
	{/if}
</nav>
