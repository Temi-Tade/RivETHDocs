<script lang="ts">
	import { base } from '$app/paths';
	import Icon from '@iconify/svelte';
	import CopyButton from '../../../ui/CopyButton.svelte';
	import DocBody from '../../../ui/DocBody.svelte';
	import DocHeader from '../../../ui/DocHeader.svelte';
	import DocImage from '../../../ui/DocImage.svelte';
	import DocNavLinks from '../../../ui/DocNavLinks.svelte';
	import DocSubHead from '../../../ui/DocSubHead.svelte';
	import Info from '../../../ui/Info.svelte';

	const networkConfigText = `Network Name: Hardhat Local
RPC URL: http://127.0.0.1:8545
Chain ID: 31337
Currency Symbol: ETH`;
</script>

<section>
	<DocHeader>Injected Providers</DocHeader>

	<DocBody>
		<p>
			To test how your contracts behave with real browser signature prompts and gas dialogs, RivETH
			supports <strong>Injected Web3 Providers</strong>—allowing you to seamlessly connect wallets
			such as <strong>MetaMask</strong> or <strong>Frame</strong> alongside your local Hardhat provider.
		</p>

		<DocImage
			src="{base}/images/injected-provider.png"
			caption="Connecting MetaMask to RivETH via an injected provider."
		/>

		<Info type="warning" title="Internet Connection Required for Browser Wallets">
			While core RivETH features work fully offline after installation, browser wallet extensions
			such as MetaMask require connectivity to initialize and prompt signatures.
		</Info>

		<DocSubHead icon="ph:gear-bold">1. Configuring Your Wallet</DocSubHead>
		<p>Add a custom network in MetaMask or Frame pointing to your running local Hardhat node:</p>

		<div
			class="my-5 overflow-hidden rounded-xl border border-slate-200 bg-[#0d1117] dark:border-slate-800"
		>
			<div
				class="flex items-center justify-between border-b border-slate-800 bg-[#161b22] px-4 py-2.5"
			>
				<div class="flex items-center gap-2 text-xs font-medium text-slate-300">
					<Icon icon="ph:globe-bold" class="h-4 w-4 text-blue-400" />
					<span class="font-mono">Custom Network Settings</span>
				</div>
				<CopyButton textToCopy={networkConfigText} label="Copy" />
			</div>
			<dl class="grid grid-cols-1 gap-3 p-4 font-mono text-xs text-slate-200 sm:grid-cols-2">
				<div>
					<dt class="text-slate-400">Network Name</dt>
					<dd class="mt-0.5 font-semibold text-white">Hardhat Local</dd>
				</div>
				<div>
					<dt class="text-slate-400">RPC URL</dt>
					<dd class="mt-0.5 font-semibold text-white">http://127.0.0.1:8545</dd>
				</div>
				<div>
					<dt class="text-slate-400">Chain ID</dt>
					<dd class="mt-0.5 font-semibold text-white tabular-nums">31337</dd>
				</div>
				<div>
					<dt class="text-slate-400">Currency Symbol</dt>
					<dd class="mt-0.5 font-semibold text-white">ETH</dd>
				</div>
			</dl>
		</div>

		<p>
			Next, import a pre-funded test account into your wallet by copying one of the private keys
			printed by <code>npx hardhat node</code> into your wallet's <strong>Import Account</strong>
			panel.
		</p>

		<DocSubHead icon="ph:plug-bold">2. Connecting &amp; Disconnecting</DocSubHead>
		<p>Toggle between internal Hardhat accounts and your injected wallet at any time:</p>
		<ul class="my-4 list-disc space-y-2 pl-6 text-slate-700 dark:text-slate-300">
			<li>
				<strong>Connect:</strong> Press <kbd>I</kbd> to request a wallet connection. Once approved, your
				browser wallet address becomes the active signer.
			</li>
			<li>
				<strong>Disconnect:</strong> Press <kbd>I</kbd> again while connected to switch back to RivETH's
				internal Hardhat accounts.
			</li>
		</ul>

		<DocSubHead icon="ph:check-circle-bold">3. Connection Status</DocSubHead>
		<p>
			Verify your active signer mode from the status indicator next to the <strong>Accounts</strong>
			dropdown:
		</p>

		<ul
			class="my-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-sm dark:border-slate-800 dark:bg-slate-900/40"
		>
			<li class="flex items-start gap-3">
				<Icon
					icon="ph:check-circle-bold"
					class="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400"
				/>
				<span>
					<strong class="text-emerald-700 dark:text-emerald-400">Connected (Green):</strong>
					Injected Provider is active. Hover the indicator to inspect connected account details.
				</span>
			</li>
			<li class="flex items-start gap-3">
				<Icon
					icon="ph:x-circle-bold"
					class="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400"
				/>
				<span>
					<strong class="text-red-700 dark:text-red-400">Disconnected (Red):</strong>
					RivETH is using its internal Hardhat development accounts.
				</span>
			</li>
		</ul>

		<Info type="tip" title="Why Test With Injected Wallets?">
			Testing through MetaMask or Frame verifies gas estimation prompts, user signature approvals,
			and network mismatch handling that automated local signers do not surface.
		</Info>

		<DocNavLinks />
	</DocBody>
</section>
