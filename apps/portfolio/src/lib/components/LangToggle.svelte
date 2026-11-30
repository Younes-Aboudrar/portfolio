<script lang="ts">
	import { getLocale, setLocale } from '#lib/i18n/i18n.svelte.ts';
	import { t } from '#lib/i18n/i18n.svelte.ts';

	let locale = $derived(getLocale());
</script>

<button
	type="button"
	onclick={() => setLocale(locale === 'fr' ? 'en' : 'fr')}
	aria-label="Switch language"
	class="nb-btn w-11 px-0 font-mono"
>
	{t().misc.langName}
</button>
