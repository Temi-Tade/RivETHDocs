<script lang="ts">
	import { base, resolve } from '$app/paths';
	import Icon from '@iconify/svelte';
</script>

<footer
	class="border-t border-slate-200 bg-slate-50/70 py-10 text-sm text-slate-600 dark:border-slate-800/80 dark:bg-[#0b101b] dark:text-slate-400"
>
	<div
		class="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8"
	>
		<div class="flex items-center gap-3">
			<img
				src="{base}/images/RivETH.png"
				alt="RivETH logo"
				width="24"
				height="24"
				class="h-6 w-6 rounded object-contain"
			/>
			<div>
				<span class="font-bold text-slate-900 dark:text-white">RivETH</span>
				<span class="mx-2 text-slate-300 dark:text-slate-700">·</span>
				<span>Open-source Ethereum smart contract toolkit</span>
			</div>
		</div>

		<div class="flex flex-wrap items-center gap-x-6 gap-y-2">
			<a
				href={resolve('/docs')}
				class="text-slate-600 no-underline transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
			>
				Documentation
			</a>
			<a
				href="https://www.alchemy.com/dapps/riveth"
				target="_blank"
				rel="noopener noreferrer"
				class="inline-flex items-center gap-1.5 text-slate-600 no-underline transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
			>
				<span>Alchemy dApp Store</span>
				<Icon icon="ph:arrow-up-right-bold" class="h-3.5 w-3.5" />
			</a>
			<a
				href="https://github.com/Temi-Tade/RivETH/releases"
				target="_blank"
				rel="noopener noreferrer"
				class="inline-flex items-center gap-1.5 text-slate-600 no-underline transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
			>
				<span>Releases</span>
				<Icon icon="ph:arrow-up-right-bold" class="h-3.5 w-3.5" />
			</a>
			<a
				href="https://github.com/Temi-Tade/RivETH"
				target="_blank"
				rel="noopener noreferrer"
				class="inline-flex items-center gap-1.5 text-slate-600 no-underline transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
			>
				<Icon icon="mdi:github" class="h-4 w-4" />
				<span>GitHub</span>
			</a>
		</div>
	</div>
</footer>
