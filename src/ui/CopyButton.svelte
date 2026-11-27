<script lang="ts">
	import Icon from '@iconify/svelte';

	let {
		textToCopy,
		label = 'Copy'
	}: {
		textToCopy: string;
		label?: string;
	} = $props();

	let showCopySuccess = $state(false);

	async function handleCopy() {
		try {
			await navigator.clipboard.writeText(textToCopy);
			showCopySuccess = true;
			setTimeout(() => {
				showCopySuccess = false;
			}, 2000);
		} catch {
			// Ignore clipboard permission errors
		}
	}
</script>

<button
	type="button"
	onclick={handleCopy}
	title="Copy to clipboard"
	aria-label="Copy to clipboard"
	class="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors duration-150 hover:border-slate-600 hover:bg-slate-700 hover:text-white"
>
	<Icon
		icon={showCopySuccess ? 'ph:check-bold' : 'ph:copy-bold'}
		class="h-3.5 w-3.5 {showCopySuccess ? 'text-emerald-400' : ''}"
	/>
	<span>{showCopySuccess ? 'Copied' : label}</span>
</button>
