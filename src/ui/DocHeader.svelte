<script lang="ts">
	import type { Snippet } from 'svelte';
	import { page } from '$app/state';
	import { DOC_PAGES } from '$lib/docsNav';

	let {
		children,
		eyebrow
	}: {
		children?: Snippet;
		eyebrow?: string;
	} = $props();

	const normalizedPath = $derived(page.url.pathname.replace(/\/+$/, '') || '/');
	const matchedPage = $derived(DOC_PAGES.find((p) => p.href === normalizedPath));
	const sectionLabel = $derived(eyebrow ?? matchedPage?.section ?? 'Documentation');
</script>

<div class="mb-6 border-b border-slate-200 pb-6 dark:border-slate-800">
	<div class="mb-2 flex items-center gap-2 text-xs font-medium text-blue-600 dark:text-blue-400">
		<span>{sectionLabel}</span>
		<span aria-hidden="true" class="text-slate-300 dark:text-slate-700">/</span>
		<span class="text-slate-500 dark:text-slate-400">RivETH v1.7.4</span>
	</div>
	<h1
		class="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white"
		style="text-wrap: balance;"
	>
		{@render children?.()}
	</h1>
</div>
