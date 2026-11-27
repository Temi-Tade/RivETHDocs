<script lang="ts">
	import { base, resolve } from '$app/paths';
	import Icon from '@iconify/svelte';
	import type { DocRoute } from '$lib/docsNav';
	import CopyButton from './CopyButton.svelte';

	let installMode = $state<'oneliner' | 'manual'>('oneliner');
	let previewTab = $state<'dashboard' | 'explorer'>('dashboard');

	const ONELINER_CMD = `curl -L https://temi-tade.github.io/RivETHDocs/install.sh | bash`;
	const MANUAL_CMD = `mkdir solidity-smart-contract-practice && cd solidity-smart-contract-practice
curl -L -O https://github.com/Temi-Tade/RivETH/archive/refs/heads/main.zip --output RivETH.zip && unzip RivETH.zip -d temp && mv temp/RivETH-main/* . && rm -rf temp RivETH.zip
cd RivETH && chmod +x setup && ./setup`;

	const CAPABILITIES: {
		title: string;
		description: string;
		icon: string;
		route: DocRoute;
		span: string;
	}[] = [
		{
			title: 'RivETHScan Block Explorer',
			description:
				'Inspect mined blocks, monitor live transactions, and decode contract calldata locally inside a dedicated explorer tab.',
			icon: 'ph:magnifying-glass-bold',
			route: '/docs/rivethscan',
			span: 'md:col-span-2'
		},
		{
			title: 'Automated .riveth Workflows',
			description:
				'Script repeatable deployments, minting flows, and multi-caller test sequences using declarative .riveth files.',
			icon: 'ph:flow-arrow-bold',
			route: '/docs/workflows',
			span: 'md:col-span-1'
		},
		{
			title: 'Injected Wallet & Provider Support',
			description:
				'Toggle seamlessly between 20 pre-funded Hardhat accounts and browser wallets like MetaMask or Frame with a single shortcut.',
			icon: 'ph:wallet-bold',
			route: '/docs/injected-providers',
			span: 'md:col-span-1'
		},
		{
			title: 'Multi-Tab Orchestration',
			description:
				'Run independent contract dashboards across browser tabs on the same local RPC to test proxies, DEXs, and cross-contract calls.',
			icon: 'ph:browsers-bold',
			route: '/docs/cross-contract-calls',
			span: 'md:col-span-2'
		},
		{
			title: 'Zero-Friction Local Pipeline',
			description:
				'Compile Solidity v0.8.36 contracts via ./compile or make, then click Load to refresh ABI and bytecode without reloading the page.',
			icon: 'ph:terminal-window-bold',
			route: '/docs/compiling',
			span: 'md:col-span-1'
		},
		{
			title: 'Offline-Ready & Alchemy Verified',
			description:
				'Install once and prototype offline with local Hardhat and solc. Officially listed on the Alchemy dApp Store.',
			icon: 'ph:shield-check-bold',
			route: '/docs/getting-started',
			span: 'md:col-span-2'
		}
	];

	const PIPELINE_STEPS = [
		{
			step: '01',
			title: 'Write & Compile',
			command: './compile MyContract',
			detail: 'Save contracts in contracts/ and compile ABI + bytecode directly into artifacts/.'
		},
		{
			step: '02',
			title: 'Deploy & Interact',
			command: 'npx hardhat node',
			detail:
				'Load compiled artifacts in the browser, deploy constructors, and call color-coded read/write functions.'
		},
		{
			step: '03',
			title: 'Inspect & Automate',
			command: 'Press [E] for RivETHScan',
			detail:
				'Decode calldata in RivETHScan, trace reverts in terminal logs, or automate flows with .riveth scripts.'
		}
	];
</script>

<!-- Hero Section -->
<section class="border-b border-slate-200 bg-white dark:border-slate-800/80 dark:bg-[#090d16]">
	<div class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
		<div class="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
			<!-- Left column: Proposition & Install -->
			<div class="lg:col-span-6">
				<div
					class="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400"
				>
					<a
						href="https://github.com/Temi-Tade/RivETH/releases"
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center gap-1.5 font-mono text-blue-600 no-underline hover:underline dark:text-blue-400"
					>
						<Icon icon="ph:tag-bold" class="h-3.5 w-3.5" />
						<span>v1.7.4</span>
					</a>
					<span aria-hidden="true" class="text-slate-300 dark:text-slate-700">·</span>
					<a
						href="https://www.alchemy.com/dapps/riveth"
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center gap-1 text-slate-600 no-underline hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
					>
						<Icon icon="ph:seal-check-bold" class="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
						<span>Listed on Alchemy dApp Store</span>
					</a>
				</div>

				<h1
					class="font-extrabold tracking-tight text-slate-950 dark:text-white"
					style="font-size: clamp(2.25rem, 4.2vw, 3.5rem); line-height: 1.08; text-wrap: balance;"
				>
					Local Ethereum contract prototyping, right in your browser.
				</h1>

				<p
					class="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300"
				>
					RivETH is an open-source, local smart contract development toolkit featuring the
					<strong class="font-semibold text-slate-900 dark:text-white">RivETHScan</strong> block
					explorer, automated <code class="font-mono">.riveth</code> scripting, and multi-tab orchestration.
				</p>

				<!-- Primary & Secondary Actions -->
				<div class="mt-7 flex flex-wrap items-center gap-3">
					<a
						href={resolve('/docs')}
						class="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white no-underline shadow-xs transition-colors duration-150 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500"
					>
						<span>Read Documentation</span>
						<Icon icon="ph:arrow-right-bold" class="h-4 w-4" />
					</a>
					<a
						href={resolve('/docs/getting-started')}
						class="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 no-underline transition-colors duration-150 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
					>
						<Icon icon="ph:rocket-launch-bold" class="h-4 w-4 text-blue-600 dark:text-blue-400" />
						<span>Quick Start</span>
					</a>
				</div>

				<!-- Install Terminal Card -->
				<div
					class="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-[#0d1117] shadow-sm dark:border-slate-800"
				>
					<div
						class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-[#161b22] px-3 py-2"
					>
						<div class="inline-flex items-center gap-1 rounded-lg bg-slate-900/90 p-0.5">
							<button
								type="button"
								onclick={() => (installMode = 'oneliner')}
								class="cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors {installMode ===
								'oneliner'
									? 'bg-slate-700 text-white'
									: 'text-slate-400 hover:text-slate-200'}"
							>
								One-Line Installer
							</button>
							<button
								type="button"
								onclick={() => (installMode = 'manual')}
								class="cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors {installMode ===
								'manual'
									? 'bg-slate-700 text-white'
									: 'text-slate-400 hover:text-slate-200'}"
							>
								Manual Setup
							</button>
						</div>

						<CopyButton
							textToCopy={installMode === 'oneliner' ? ONELINER_CMD : MANUAL_CMD}
							label="Copy"
						/>
					</div>

					<div class="overflow-x-auto p-3.5">
						<pre class="font-mono text-xs leading-relaxed text-slate-100 sm:text-[13px]"><code
								class="!border-0 !bg-transparent !p-0 text-inherit"
								>{installMode === 'oneliner' ? ONELINER_CMD : MANUAL_CMD}</code
							></pre>
					</div>
				</div>
			</div>

			<!-- Right column: Interactive UI Preview -->
			<div class="lg:col-span-6">
				<div
					class="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-lg dark:border-slate-800 dark:bg-slate-900"
				>
					<div
						class="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-2.5 dark:border-slate-800 dark:bg-[#111827]"
					>
						<div
							class="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400"
						>
							<Icon
								icon={previewTab === 'dashboard' ? 'ph:browser-bold' : 'ph:magnifying-glass-bold'}
								class="h-4 w-4 text-blue-600 dark:text-blue-400"
							/>
							<span class="font-mono">
								{previewTab === 'dashboard'
									? '127.0.0.1:5500/index.html'
									: '127.0.0.1:5500/explorer'}
							</span>
						</div>

						<div
							class="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-900"
						>
							<button
								type="button"
								onclick={() => (previewTab = 'dashboard')}
								class="cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors {previewTab ===
								'dashboard'
									? 'bg-blue-600 text-white'
									: 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'}"
							>
								Dashboard
							</button>
							<button
								type="button"
								onclick={() => (previewTab = 'explorer')}
								class="cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors {previewTab ===
								'explorer'
									? 'bg-blue-600 text-white'
									: 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'}"
							>
								RivETHScan
							</button>
						</div>
					</div>

					<div class="bg-white dark:bg-[#0d1117]">
						{#if previewTab === 'dashboard'}
							<img
								src="{base}/images/riveth-landing-page-post-install-and-setup.png"
								alt="RivETH smart contract dashboard interface"
								referrerPolicy="no-referrer"
								class="aspect-[16/10] w-full object-cover object-top"
							/>
						{:else}
							<img
								src="{base}/images/rivethscan.png"
								alt="RivETHScan local block explorer interface"
								referrerPolicy="no-referrer"
								class="aspect-[16/10] w-full object-cover object-top"
							/>
						{/if}
					</div>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- Key Capabilities Bento Grid -->
<section
	class="border-b border-slate-200 bg-slate-50/70 py-16 dark:border-slate-800/80 dark:bg-[#0c1220]"
>
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="mb-10 max-w-2xl">
			<h2
				class="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl dark:text-white"
				style="text-wrap: balance;"
			>
				Everything needed to prototype, inspect, and automate Solidity locally.
			</h2>
			<p class="mt-3 text-base text-slate-600 dark:text-slate-400">
				Eliminate repetitive CLI boilerplate. Compile from your terminal and interact instantly in
				the browser.
			</p>
		</div>

		<div class="grid grid-cols-1 gap-4 md:grid-cols-3">
			{#each CAPABILITIES as cap (cap.title)}
				<a
					href={resolve(cap.route)}
					class="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 no-underline transition-colors duration-150 hover:border-blue-300 dark:border-slate-800 dark:bg-[#111827] dark:hover:border-blue-700 {cap.span}"
				>
					<div>
						<div class="flex items-center justify-between gap-4">
							<span
								class="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-blue-600 dark:border-slate-700 dark:bg-slate-800/80 dark:text-blue-400"
							>
								<Icon icon={cap.icon} class="h-5 w-5" />
							</span>
							<Icon
								icon="ph:arrow-up-right-bold"
								class="h-4 w-4 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600 dark:text-slate-500 dark:group-hover:text-blue-400"
							/>
						</div>

						<h3 class="mt-4 text-lg font-bold text-slate-900 dark:text-white">
							{cap.title}
						</h3>
						<p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
							{cap.description}
						</p>
					</div>
				</a>
			{/each}
		</div>
	</div>
</section>

<!-- 3-Step Workflow Strip -->
<section class="bg-white py-16 dark:bg-[#090d16]">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
			<div>
				<h2
					class="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl dark:text-white"
				>
					From Solidity file to live contract in seconds
				</h2>
				<p class="mt-2 text-base text-slate-600 dark:text-slate-400">
					Three streamlined steps with zero manual ABI pasting.
				</p>
			</div>
			<a
				href={resolve('/docs/interacting')}
				class="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 no-underline hover:underline dark:text-blue-400"
			>
				<span>Explore the interaction guide</span>
				<Icon icon="ph:arrow-right-bold" class="h-4 w-4" />
			</a>
		</div>

		<div class="grid grid-cols-1 gap-6 md:grid-cols-3">
			{#each PIPELINE_STEPS as item (item.step)}
				<div
					class="rounded-xl border border-slate-200 bg-slate-50/50 p-6 dark:border-slate-800 dark:bg-slate-900/40"
				>
					<div
						class="font-mono text-xs font-semibold text-blue-600 tabular-nums dark:text-blue-400"
					>
						Step {item.step}
					</div>
					<h3 class="mt-2 text-lg font-bold text-slate-900 dark:text-white">
						{item.title}
					</h3>
					<p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
						{item.detail}
					</p>
					<div
						class="mt-4 rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-xs text-slate-800 dark:border-slate-800 dark:bg-[#0d1117] dark:text-slate-200"
					>
						{item.command}
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>
