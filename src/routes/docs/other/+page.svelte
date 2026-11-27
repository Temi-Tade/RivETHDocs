<script lang="ts">
	import { resolve } from '$app/paths';
	import Icon from '@iconify/svelte';
	import DocBody from '../../../ui/DocBody.svelte';
	import DocHeader from '../../../ui/DocHeader.svelte';
	import DocNavLinks from '../../../ui/DocNavLinks.svelte';
	import DocSubHead from '../../../ui/DocSubHead.svelte';

	const OTHER_FEATURES = [
		{
			header: 'Redeploying a Contract',
			icon: 'ph:arrows-clockwise-bold',
			href: resolve('/docs/redeployment'),
			details: 'Refresh compiled ABIs and bytecode in place with a rapid fix-to-test loop.'
		},
		{
			header: 'Debugging with Hardhat',
			icon: 'ph:bug-bold',
			href: resolve('/docs/debugging'),
			details: 'Inspect revert reasons, stack traces, and raw JSON-RPC calls in your node logs.'
		},
		{
			header: 'Multi-Tab Orchestration',
			icon: 'ph:git-merge-bold',
			href: resolve('/docs/cross-contract-calls'),
			details: 'Test cross-contract interactions across independent browser tabs sharing one RPC.'
		},
		{
			header: 'RivETHScan Block Explorer',
			icon: 'ph:magnifying-glass-bold',
			href: resolve('/docs/rivethscan'),
			details: 'Watch blocks live in a dedicated explorer tab and decode transaction calldata.'
		},
		{
			header: 'Automated .riveth Workflows',
			icon: 'ph:flow-arrow-bold',
			href: resolve('/docs/workflows'),
			details: 'Script repeatable multi-step deployment and test sequences with .riveth files.'
		},
		{
			header: 'Injected Providers (Browser Wallets)',
			icon: 'ph:wallet-bold',
			href: resolve('/docs/injected-providers'),
			details: 'Connect MetaMask, Frame, or browser wallets to test real signature prompts.'
		}
	];
</script>

<section>
	<DocHeader>Other Features</DocHeader>

	<DocBody>
		<p>
			Beyond single-contract deployment, RivETH includes built-in workflows for rapid iteration,
			multi-tab orchestration, block exploration, automated scripting, and browser wallet testing.
		</p>
		<p>
			The following guides focus on how each RivETH tool fits into your Solidity workflow and assume
			basic familiarity with smart contract concepts.
		</p>

		<DocSubHead icon="ph:squares-four-bold">Feature Guides</DocSubHead>

		<div class="my-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
			{#each OTHER_FEATURES as feat (feat.href)}
				<a
					href={feat.href}
					class="group flex items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-4 no-underline transition-colors duration-150 hover:border-blue-300 hover:bg-blue-50/40 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-blue-800 dark:hover:bg-blue-950/30"
				>
					<span
						class="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-blue-400"
					>
						<Icon icon={feat.icon} class="h-4.5 w-4.5" />
					</span>
					<div class="min-w-0 flex-1">
						<div class="flex items-center justify-between gap-2">
							<h3 class="text-sm font-semibold text-slate-900 dark:text-white">
								{feat.header}
							</h3>
							<Icon
								icon="ph:arrow-right-bold"
								class="h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-blue-600 dark:text-slate-500 dark:group-hover:text-blue-400"
							/>
						</div>
						<p class="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
							{feat.details}
						</p>
					</div>
				</a>
			{/each}
		</div>

		<DocNavLinks />
	</DocBody>
</section>
