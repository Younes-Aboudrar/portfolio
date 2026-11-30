<script lang="ts">
	import PageShell from '#lib/components/PageShell.svelte';
	import Contact from '#lib/components/Contact.svelte';
	import { t } from '#lib/i18n/i18n.svelte.ts';
</script>

<PageShell title={t().contact.heading} description={t().contact.subheading} section={t().nav.contact}>
	<Contact headingLevel={1} />
</PageShell>
