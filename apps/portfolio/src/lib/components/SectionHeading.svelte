<script lang="ts">
	// Section titles are written by hand, with the blue pen.
	let { title, headingLevel = 2, id }: { title: string; headingLevel?: 1 | 2; id?: string } = $props();
</script>

<svelte:element
	this={headingLevel === 1 ? 'h1' : 'h2'}
	{id}
	class="nb-hand text-pen leading-[1.1] break-words {headingLevel === 1 ? 'text-[2.1rem] min-[26rem]:text-[2.6rem] sm:text-6xl' : 'text-[1.9rem] min-[26rem]:text-[2.1rem] sm:text-4xl'}"
>{title}</svelte:element>
