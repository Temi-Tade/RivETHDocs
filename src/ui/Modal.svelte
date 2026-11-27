<script lang="ts">
	import type { Snippet } from 'svelte';
	import Icon from '@iconify/svelte';

	let {
		children,
		onClose
	}: {
		children?: Snippet;
		onClose: () => void;
	} = $props();

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape') {
			onClose();
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<div
	role="dialog"
	aria-modal="true"
	class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
>
	<button
		type="button"
		aria-label="Close modal"
		onclick={onClose}
		class="absolute inset-0 h-full w-full cursor-default"
	></button>

	<div
		class="relative z-10 max-h-[90vh] w-full max-w-5xl overflow-auto rounded-xl border border-slate-200 bg-white p-4 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
	>
		<div class="mb-2 flex justify-end">
			<button
				type="button"
				onclick={onClose}
				aria-label="Close preview"
				class="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
			>
				<Icon icon="ph:x-bold" class="h-3.5 w-3.5" />
				<span>Close</span>
			</button>
		</div>
		{@render children?.()}
	</div>
</div>
