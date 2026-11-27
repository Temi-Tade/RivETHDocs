<script lang="ts">
	import Icon from '@iconify/svelte';
	import Modal from './Modal.svelte';

	let {
		src,
		caption
	}: {
		src: string;
		caption?: string;
	} = $props();

	let expanded = $state(false);
</script>

<figure class="my-6">
	<div
		class="group relative overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/60"
	>
		<img
			{src}
			alt={caption ?? 'RivETH screenshot'}
			referrerPolicy="no-referrer"
			loading="lazy"
			class="mx-auto w-full object-contain"
		/>
		<button
			type="button"
			onclick={() => (expanded = true)}
			aria-label="Expand image"
			title="Expand screenshot"
			class="absolute right-3 bottom-3 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200/90 bg-white/90 px-2.5 py-1.5 text-xs font-medium text-slate-700 opacity-0 shadow-xs backdrop-blur-xs transition-opacity duration-150 group-hover:opacity-100 focus-visible:opacity-100 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200"
		>
			<Icon icon="ph:arrows-out-bold" class="h-3.5 w-3.5" />
			<span>Zoom</span>
		</button>
	</div>
	{#if caption}
		<figcaption class="mt-2.5 text-center text-xs text-slate-500 dark:text-slate-400">
			{caption}
		</figcaption>
	{/if}
</figure>

{#if expanded}
	<Modal onClose={() => (expanded = false)}>
		<img
			{src}
			alt={caption ?? 'RivETH screenshot'}
			referrerPolicy="no-referrer"
			class="mx-auto max-h-[76vh] w-auto rounded-lg object-contain"
		/>
		{#if caption}
			<p class="mt-3 text-center text-sm text-slate-600 dark:text-slate-400">{caption}</p>
		{/if}
	</Modal>
{/if}
