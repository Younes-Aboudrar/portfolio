<script lang="ts">
	import { Moon, Sun } from '@lucide/svelte';
	import { getTheme, toggleTheme } from '#lib/theme.svelte.ts';

	let isDark = $derived(getTheme());
</script>

<button
	type="button"
	aria-pressed={isDark}
	onclick={() => toggleTheme()}
	aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
	class="nb-btn w-11 px-0"
>
	<Sun class="w-[1.15rem] h-[1.15rem] dark:hidden" />
	<Moon class="hidden w-[1.15rem] h-[1.15rem] dark:block" />
</button>
