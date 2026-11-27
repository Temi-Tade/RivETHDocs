<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import Icon from '@iconify/svelte';
	import { getAdjacentPages } from '$lib/docsNav';

	const adjacent = $derived(getAdjacentPages(page.url.pathname));
</script>

<div
	class="mt-12 grid grid-cols-1 gap-3 border-t border-slate-200 pt-6 sm:grid-cols-2 dark:border-slate-800"
>
	{#if adjacent.previous}
		<a
			href={resolve(adjacent.previous.route)}
			class="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 no-underline transition-colors duration-150 hover:border-blue-300 hover:bg-blue-50/40 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-blue-800 dark:hover:bg-blue-950/30"
		>
			<Icon
				icon="ph:arrow-left-bold"
				class="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 group-hover:-translate-x-0.5 group-hover:text-blue-600 dark:text-slate-500 dark:group-hover:text-blue-400"
			/>
			<div class="min-w-0">
				<div class="text-xs font-medium text-slate-500 dark:text-slate-400">Previous</div>
				<div class="truncate text-sm font-semibold text-slate-900 dark:text-white">
					{adjacent.previous.name}
				</div>
			</div>
		</a>
	{:else}
		<div class="hidden sm:block"></div>
	{/if}

	{#if adjacent.next}
		<a
			href={resolve(adjacent.next.route)}
			class="group flex items-center justify-end gap-3 rounded-xl border border-slate-200 bg-white p-4 text-right no-underline transition-colors duration-150 hover:border-blue-300 hover:bg-blue-50/40 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-blue-800 dark:hover:bg-blue-950/30"
		>
			<div class="min-w-0">
				<div class="text-xs font-medium text-slate-500 dark:text-slate-400">Next</div>
				<div class="truncate text-sm font-semibold text-slate-900 dark:text-white">
					{adjacent.next.name}
				</div>
			</div>
			<Icon
				icon="ph:arrow-right-bold"
				class="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-blue-600 dark:text-slate-500 dark:group-hover:text-blue-400"
			/>
		</a>
	{/if}
</div>
