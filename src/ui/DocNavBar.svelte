<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import Icon from '@iconify/svelte';
	import { DOC_PAGES, DOC_SECTIONS, type DocPageItem } from '$lib/docsNav';
	import Search from './Search.svelte';

	let searchQuery = $state('');
	let showMobileNav = $state(false);

	const normalizedPath = $derived(page.url.pathname.replace(/\/+$/, '') || '/');

	const activePage = $derived(DOC_PAGES.find((p) => p.href === normalizedPath) ?? DOC_PAGES[0]);

	const filteredPages = $derived.by(() => {
		const q = searchQuery.trim().toLowerCase();
		if (!q) return DOC_PAGES;
		return DOC_PAGES.filter(
			(p) => p.name.toLowerCase().includes(q) || p.summary.toLowerCase().includes(q)
		);
	});

	function pagesForSection(section: DocPageItem['section']) {
		return filteredPages.filter((p) => p.section === section);
	}
</script>

<aside class="w-full md:w-68 md:shrink-0">
	<!-- Mobile toggle bar -->
	<div
		class="flex items-center justify-between border-b border-slate-200 px-4 py-2.5 md:hidden dark:border-slate-800"
	>
		<div
			class="flex min-w-0 items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300"
		>
			<Icon icon={activePage.icon} class="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
			<span class="truncate">{activePage.name}</span>
		</div>
		<button
			type="button"
			onclick={() => (showMobileNav = !showMobileNav)}
			aria-expanded={showMobileNav}
			aria-label="Toggle documentation menu"
			class="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
		>
			<Icon icon={showMobileNav ? 'ph:x-bold' : 'ph:list-bold'} class="h-4 w-4" />
			<span>Menu</span>
		</button>
	</div>

	<!-- Sidebar navigation -->
	<nav
		aria-label="Documentation sections"
		class="{showMobileNav
			? 'block border-b border-slate-200 dark:border-slate-800'
			: 'hidden'} md:sticky md:top-14 md:block md:h-[calc(100dvh-3.5rem)] md:overflow-y-auto md:border-r md:border-slate-200 md:py-6 md:pr-4 md:pl-2 md:dark:border-slate-800"
	>
		<div class="p-4 md:p-0">
			<div class="mb-5">
				<Search bind:searchParam={searchQuery} onInput={(val) => (searchQuery = val)} />
			</div>

			{#if filteredPages.length > 0}
				<div class="space-y-6">
					{#each DOC_SECTIONS as section (section)}
						{@const sectionPages = pagesForSection(section)}
						{#if sectionPages.length > 0}
							<div>
								<h3
									class="mb-2 px-2.5 text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400"
								>
									{section}
								</h3>
								<ul class="space-y-0.5">
									{#each sectionPages as p (p.id)}
										{@const isActive = activePage.id === p.id}
										<li>
											<a
												href={resolve(p.route)}
												onclick={() => (showMobileNav = false)}
												class="group flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm no-underline transition-colors duration-150 {isActive
													? 'bg-blue-50 font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
													: 'font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-slate-100'}"
											>
												<Icon
													icon={p.icon}
													class="h-4 w-4 shrink-0 transition-colors {isActive
														? 'text-blue-600 dark:text-blue-400'
														: 'text-slate-400 group-hover:text-slate-700 dark:text-slate-500 dark:group-hover:text-slate-300'}"
												/>
												<span class="truncate">{p.name}</span>
											</a>
										</li>
									{/each}
								</ul>
							</div>
						{/if}
					{/each}
				</div>
			{:else}
				<div
					class="rounded-lg border border-slate-200 bg-slate-50 p-4 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-400"
				>
					No pages matching "{searchQuery}".
				</div>
			{/if}

			<div
				class="mt-8 border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400"
			>
				<div class="flex items-center justify-between px-2">
					<span>Latest Release</span>
					<a
						href="https://github.com/Temi-Tade/RivETH/releases"
						target="_blank"
						rel="noopener noreferrer"
						class="font-mono font-medium text-blue-600 no-underline hover:underline dark:text-blue-400"
					>
						v1.7.4
					</a>
				</div>
				<div class="mt-2 flex items-center justify-between px-2">
					<span>Ecosystem</span>
					<a
						href="https://www.alchemy.com/dapps/riveth"
						target="_blank"
						rel="noopener noreferrer"
						class="font-medium text-slate-700 no-underline hover:text-blue-600 hover:underline dark:text-slate-300 dark:hover:text-blue-400"
					>
						Alchemy Store
					</a>
				</div>
			</div>
		</div>
	</nav>
</aside>
