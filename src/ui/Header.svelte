<script lang="ts">
	import { base, resolve } from '$app/paths';
	import { page } from '$app/state';
	import Icon from '@iconify/svelte';
	import type { DocRoute } from '$lib/docsNav';
	import ThemeToggle from './ThemeToggle.svelte';

	const NAV_LINKS: { label: string; route: DocRoute; match: string }[] = [
		{ label: 'Docs', route: '/docs', match: '/docs' },
		{ label: 'Quick Start', route: '/docs/getting-started', match: '/docs/getting-started' },
		{ label: 'Workflows', route: '/docs/workflows', match: '/docs/workflows' },
		{ label: 'RivETHScan', route: '/docs/rivethscan', match: '/docs/rivethscan' }
	];

	function isActive(route: DocRoute, match: string) {
		const path = page.url.pathname.replace(/\/+$/, '') || '/';
		const href = resolve(route);
		if (match === '/docs') {
			return path === href;
		}
		return path === href;
	}
</script>

<header
	class="sticky top-0 z-50 h-14 border-b border-slate-200/90 bg-white/90 backdrop-blur-md dark:border-slate-800/90 dark:bg-[#090d16]/90"
>
	<div
		class="mx-auto flex h-full max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8"
	>
		<!-- Zone 1: Brand -->
		<a
			href={resolve('/')}
			class="flex shrink-0 items-center gap-2.5 text-slate-900 no-underline transition-opacity hover:opacity-85 dark:text-white"
		>
			<img
				src="{base}/images/RivETH.png"
				alt="RivETH logo"
				width="28"
				height="28"
				class="h-7 w-7 rounded-md object-contain"
			/>
			<span class="text-lg font-extrabold tracking-tight whitespace-nowrap">RivETH</span>
		</a>

		<!-- Zone 2: Navigation links -->
		<nav aria-label="Primary navigation" class="hidden items-center gap-6 md:flex">
			{#each NAV_LINKS as link (link.route)}
				<a
					href={resolve(link.route)}
					class="shrink-0 text-sm font-medium whitespace-nowrap no-underline transition-colors duration-150 {isActive(
						link.route,
						link.match
					)
						? 'text-blue-600 dark:text-blue-400'
						: 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'}"
				>
					{link.label}
				</a>
			{/each}
		</nav>

		<!-- Zone 3: Primary actions (Theme switcher + GitHub) -->
		<div class="flex shrink-0 items-center gap-2.5">
			<ThemeToggle />
			<a
				href="https://github.com/Temi-Tade/RivETH"
				target="_blank"
				rel="noopener noreferrer"
				aria-label="RivETH GitHub repository"
				title="View RivETH on GitHub"
				class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 no-underline transition-colors duration-150 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:bg-slate-800 dark:hover:text-white"
			>
				<Icon icon="mdi:github" class="h-4.5 w-4.5" />
			</a>
		</div>
	</div>
</header>
