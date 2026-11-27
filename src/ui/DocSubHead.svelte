<script lang="ts">
	import type { Snippet } from 'svelte';
	import Icon from '@iconify/svelte';

	let {
		children,
		icon
	}: {
		children?: Snippet;
		icon?: string;
	} = $props();
</script>

<h2
	class="mt-10 mb-4 flex items-center gap-2.5 border-b border-slate-200 pb-2.5 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:border-slate-800 dark:text-white"
>
	{#if icon}
		<Icon {icon} class="h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400" />
	{/if}
	<span>{@render children?.()}</span>
</h2>
