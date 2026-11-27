<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children?: Snippet } = $props();
</script>

<div
	class="max-w-3xl space-y-4 text-[15.5px] leading-relaxed text-slate-700 dark:text-slate-300 [&_a]:font-medium [&_a]:text-blue-600 [&_a]:underline [&_a]:decoration-blue-600/30 [&_a]:underline-offset-4 dark:[&_a]:text-blue-400 dark:[&_a]:decoration-blue-400/40 [&_a:hover]:decoration-blue-600 dark:[&_a:hover]:decoration-blue-400 [&_strong]:font-semibold [&_strong]:text-slate-900 dark:[&_strong]:text-white"
>
	{@render children?.()}
</div>
