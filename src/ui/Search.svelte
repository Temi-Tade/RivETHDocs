<script lang="ts">
	import Icon from '@iconify/svelte';

	let {
		searchParam = $bindable(''),
		onInput
	}: {
		searchParam?: string;
		onInput: (value: string) => void;
	} = $props();

	let inputEl: HTMLInputElement | undefined = $state();

	function handleKeydown(e: KeyboardEvent) {
		if (
			e.key === '/' &&
			document.activeElement?.tagName !== 'INPUT' &&
			document.activeElement?.tagName !== 'TEXTAREA'
		) {
			e.preventDefault();
			inputEl?.focus();
		}
	}

	function clearSearch() {
		searchParam = '';
		onInput('');
		inputEl?.focus();
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<div class="relative">
	<Icon
		icon="ph:magnifying-glass-bold"
		class="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500"
	/>
	<input
		bind:this={inputEl}
		type="search"
		bind:value={searchParam}
		oninput={(e) => onInput((e.currentTarget as HTMLInputElement).value)}
		placeholder="Filter docs..."
		aria-label="Filter documentation pages"
		class="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pr-9 pl-9 text-sm text-slate-900 placeholder-slate-400 transition-colors duration-150 focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-600/15 focus:outline-none dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-100 dark:placeholder-slate-500 dark:focus:border-blue-500 dark:focus:bg-slate-900 dark:focus:ring-blue-500/20"
	/>
	{#if searchParam}
		<button
			type="button"
			onclick={clearSearch}
			aria-label="Clear search"
			class="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer rounded p-1 text-slate-400 hover:text-slate-700 dark:text-slate-500 dark:hover:text-slate-200"
		>
			<Icon icon="ph:x-bold" class="h-3.5 w-3.5" />
		</button>
	{:else}
		<kbd
			aria-hidden="true"
			class="pointer-events-none absolute top-1/2 right-2.5 hidden -translate-y-1/2 text-[11px] sm:inline-flex"
			>/</kbd
		>
	{/if}
</div>
