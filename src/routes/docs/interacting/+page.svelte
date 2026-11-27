<script lang="ts">
	import { base } from '$app/paths';
	import DocBody from '../../../ui/DocBody.svelte';
	import DocHeader from '../../../ui/DocHeader.svelte';
	import DocImage from '../../../ui/DocImage.svelte';
	import DocList from '../../../ui/DocList.svelte';
	import DocNavLinks from '../../../ui/DocNavLinks.svelte';
	import DocSubHead from '../../../ui/DocSubHead.svelte';
	import Info from '../../../ui/Info.svelte';

	const CONSTRUCTOR_RULES = [
		{
			header: 'Single Constructor Input',
			icon: 'ph:textbox-bold',
			details:
				'Constructors use a <strong>single input field</strong> regardless of how many parameters they accept.'
		},
		{
			header: 'Comma-Separated Arguments',
			icon: 'ph:brackets-curly-bold',
			details:
				'Separate multiple constructor arguments with a comma and a space, e.g. <code>"TokenName", "TKN", 18</code>.'
		},
		{
			header: 'Strings, Bytes & Addresses in Constructors',
			icon: 'ph:quotes-bold',
			details:
				'Wrap strings, bytes, and addresses in double quotes inside the constructor field, e.g. <code>"0x123..."</code>.'
		},
		{
			header: 'Arrays',
			icon: 'ph:brackets-square-bold',
			details:
				'Use square brackets with comma-separated elements, e.g. <code>["0xAbc","0xDef"]</code>.'
		}
	];

	const SHORTCUTS = [
		{ key: 'L', action: 'Load compiled contract ABI & bytecode' },
		{ key: 'D', action: 'Deploy the loaded contract' },
		{ key: 'C', action: 'Launch the ETH / Wei unit converter' },
		{ key: 'A', action: 'Switch active Hardhat account' },
		{ key: 'M', action: 'Open the RivETH main menu' },
		{ key: 'E', action: 'Launch RivETHScan local block explorer' },
		{ key: 'I', action: 'Connect or disconnect Injected Web3 Provider' }
	];
</script>

<section>
	<DocHeader>Interacting with a Contract</DocHeader>

	<DocBody>
		<p>
			RivETH generates a live interaction interface directly from your compiled ABI—adapting
			automatically between contract deployment and post-deployment function calls.
		</p>

		<DocSubHead icon="ph:upload-simple-bold">1. Loading the Contract</DocSubHead>
		<p>
			Enter your <strong>Contract Name</strong> and click <strong>Load</strong> (or press
			<kbd>L</kbd>). RivETH fetches the ABI and bytecode from <code>artifacts/</code>. Whenever you
			edit and recompile a contract, click <strong>Load</strong> again to pull the latest build.
		</p>

		<DocImage
			src="{base}/images/riveth-load-contract.png"
			caption="Load the compiled contract into the RivETH UI."
		/>

		<DocSubHead icon="ph:rocket-bold">2. Deployment &amp; Constructor Parameters</DocSubHead>
		<p>
			If your contract defines a constructor, RivETH enables the constructor argument field prior to
			deployment:
		</p>

		<DocImage
			src="{base}/images/riveth-pass-constructor.png"
			caption="Pass constructor arguments before clicking Deploy."
		/>

		<DocList items={CONSTRUCTOR_RULES} />

		<Info type="info" title="No Constructor Parameters">
			If your contract has no constructor or accepts zero arguments, the constructor input field is
			disabled automatically.
		</Info>

		<DocSubHead icon="ph:sliders-bold">3. Calling Contract Functions</DocSubHead>
		<p>
			Once deployed, RivETH renders a button and dedicated parameter inputs for every function in
			your contract. Function inputs are color-coded by Solidity state mutability:
		</p>

		<DocImage
			src="{base}/images/riveth-tx-buttons.png"
			caption="Color-coded function buttons (left) and live transaction output logs (right)."
		/>

		<ul
			class="my-4 space-y-2.5 rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-sm dark:border-slate-800 dark:bg-slate-900/40"
		>
			<li class="flex items-center gap-3">
				<span class="h-3 w-3 shrink-0 rounded-sm bg-blue-500"></span>
				<span
					><strong class="text-blue-600 dark:text-blue-400">Blue Buttons:</strong> Non-payable
					<code>view</code>
					or <code>pure</code> functions (read state, zero gas).</span
				>
			</li>
			<li class="flex items-center gap-3">
				<span class="h-3 w-3 shrink-0 rounded-sm bg-amber-500"></span>
				<span
					><strong class="text-amber-600 dark:text-amber-400">Orange Buttons:</strong> State-changing
					functions (write state, consumes gas).</span
				>
			</li>
			<li class="flex items-center gap-3">
				<span class="h-3 w-3 shrink-0 rounded-sm bg-red-500"></span>
				<span
					><strong class="text-red-600 dark:text-red-400">Red Buttons:</strong> <code>payable</code>
					functions — use the <strong>Value</strong> field to attach ETH.</span
				>
			</li>
		</ul>

		<Info type="tip" title="v1.6.0+ Parameter Input Improvement">
			As of RivETH <strong>v1.6.0</strong>, individual function parameter inputs no longer require
			wrapping strings, addresses, or bytes in double quotes before calling transactions.
		</Info>

		<DocSubHead icon="ph:users-bold">4. Account Selection</DocSubHead>
		<p>
			Select any of the 20 pre-funded Hardhat accounts from the <strong>Accounts</strong> dropdown.
			RivETH tracks each address and live ETH balance so you can switch <code>msg.sender</code>
			signers instantaneously when testing role-based permissions.
		</p>

		<DocImage
			src="{base}/images/riveth-default-accounts.png"
			caption="Default Hardhat test accounts in the RivETH dropdown."
		/>

		<Info type="caution" title="Publicly Known Test Keys">
			Default Hardhat accounts and their private keys are publicly documented. Never send real funds
			to these addresses on Ethereum Mainnet or public networks.
		</Info>

		<DocSubHead icon="ph:keyboard-bold">5. Keyboard Shortcuts</DocSubHead>
		<p>Navigate the dashboard rapidly without leaving your keyboard:</p>

		<div class="my-4 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
			<table class="w-full text-left text-sm">
				<thead
					class="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"
				>
					<tr>
						<th class="px-4 py-2.5">Shortcut</th>
						<th class="px-4 py-2.5">Action</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-slate-200 dark:divide-slate-800">
					{#each SHORTCUTS as sc (sc.key)}
						<tr class="bg-white dark:bg-[#0b101b]">
							<td class="px-4 py-2.5"><kbd>{sc.key}</kbd></td>
							<td class="px-4 py-2.5 text-slate-700 dark:text-slate-300">{sc.action}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>

		<DocNavLinks />
	</DocBody>
</section>
