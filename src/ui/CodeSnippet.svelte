<script lang="ts">
	import Icon from '@iconify/svelte';

	let {
		title = '',
		code = ''
	}: {
		title?: string;
		code?: string;
	} = $props();

	let copied = $state(false);

	const isTerminal = $derived(
		title.toLowerCase().includes('terminal') ||
			title.toLowerCase().includes('bash') ||
			title.toLowerCase().includes('command') ||
			title.toLowerCase().includes('install')
	);

	async function copyToClipboard() {
		try {
			await navigator.clipboard.writeText(code);
			copied = true;
			setTimeout(() => (copied = false), 2000);
		} catch {
			// Fallback ignored if clipboard blocked
		}
	}
</script>

<div
	class="my-5 overflow-hidden rounded-xl border border-slate-200 bg-[#0d1117] shadow-xs dark:border-slate-800"
>
	<div class="flex items-center justify-between border-b border-slate-800 bg-[#161b22] px-4 py-2.5">
		<div class="flex items-center gap-2 text-xs font-medium text-slate-300">
			<Icon
				icon={isTerminal ? 'ph:terminal-window-bold' : 'ph:file-code-bold'}
				class="h-4 w-4 text-blue-400"
			/>
			<span class="font-mono">{title || 'Code'}</span>
		</div>
		<button
			type="button"
			onclick={copyToClipboard}
			aria-label="Copy code snippet"
			class="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-xs font-medium text-slate-300 transition-colors duration-150 hover:border-slate-600 hover:bg-slate-700 hover:text-white"
		>
			<Icon
				icon={copied ? 'ph:check-bold' : 'ph:copy-bold'}
				class="h-3.5 w-3.5 {copied ? 'text-emerald-400' : ''}"
			/>
			<span>{copied ? 'Copied' : 'Copy'}</span>
		</button>
	</div>
	<pre class="overflow-x-auto p-4 text-[13.5px] leading-relaxed text-slate-100"><code
			class="!border-0 !bg-transparent !p-0 text-inherit">{code}</code
		></pre>
</div>
