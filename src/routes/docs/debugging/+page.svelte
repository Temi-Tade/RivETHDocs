<script lang="ts">
	import { base } from '$app/paths';
	import CodeSnippet from '../../../ui/CodeSnippet.svelte';
	import DocBody from '../../../ui/DocBody.svelte';
	import DocHeader from '../../../ui/DocHeader.svelte';
	import DocImage from '../../../ui/DocImage.svelte';
	import DocNavLinks from '../../../ui/DocNavLinks.svelte';
	import DocSubHead from '../../../ui/DocSubHead.svelte';
	import Info from '../../../ui/Info.svelte';

	const accessCode = `// Tab 1: Deploy as the first signer (0xf39F...2266)
contract Protected {
    address public owner;

    constructor() {
        owner = msg.sender;
    }

    function secureAction() external {
        // Reverts if called by a different signer (e.g. 0x7099...79C8)
        require(msg.sender == owner, "Caller is not owner");
    }
}`;

	const RPC_METHODS = [
		{ method: 'eth_call', trigger: 'Triggered by blue read-only (view / pure) buttons' },
		{
			method: 'eth_sendTransaction',
			trigger: 'Triggered by orange and red state-changing buttons'
		},
		{ method: 'eth_getBalance', trigger: 'Triggered when switching or refreshing accounts' }
	];
</script>

<section>
	<DocHeader>Debugging with Hardhat</DocHeader>

	<DocBody>
		<p>
			While RivETH provides the interactive browser UI, the terminal running your local Hardhat node
			is your primary source of truth. Whenever a transaction reverts, the terminal prints the full
			<strong>stack trace</strong> and exact <strong>revert reason</strong>.
		</p>

		<DocImage
			src="{base}/images/riveth-node-logs.png"
			caption="Hardhat terminal logs showing a 'Caller is not owner' revert."
		/>

		<DocSubHead icon="ph:shield-check-bold">Access-Based Debugging</DocSubHead>
		<p>
			Permission checks are one of the most common causes of transaction reverts. When testing
			multi-role contracts (such as those using <code>Ownable</code>), switching signers in RivETH
			and watching the Hardhat logs exposes identity mismatches immediately.
		</p>

		<CodeSnippet title="AccessControl.sol" code={accessCode} />

		<p>Each transaction initiated in RivETH prints a detailed trace in the node terminal:</p>
		<ul class="my-4 list-disc space-y-2 pl-6 text-slate-700 dark:text-slate-300">
			<li>
				<strong>Transaction Hash:</strong> The unique identifier for the mined or reverted call.
			</li>
			<li>
				<strong>From / To:</strong> The active <code>msg.sender</code> signer and target contract address.
			</li>
			<li>
				<strong>Revert Reason:</strong> String messages such as <code>"Caller is not owner"</code>,
				custom Solidity errors, or failing <code>assert</code> conditions.
			</li>
		</ul>

		<Info type="warning" title="Gas Estimation Failures">
			If a transaction fails during <em>Gas Estimation</em>, RivETH blocks the broadcast before it
			reaches the chain. In that case, your terminal logs an <code>eth_estimateGas</code> error rather
			than a mined transaction trace—inspect your function parameters and active signer to see why the
			EVM expects a revert.
		</Info>

		<DocSubHead icon="ph:plugs-connected-bold">The JSON-RPC Handshake</DocSubHead>
		<p>
			Every interaction in the RivETH dashboard maps directly to a JSON-RPC request in your local
			Hardhat terminal:
		</p>

		<div class="my-4 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
			<table class="w-full text-left text-sm">
				<thead
					class="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"
				>
					<tr>
						<th class="px-4 py-2.5">RPC Method</th>
						<th class="px-4 py-2.5">RivETH Trigger</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-slate-200 dark:divide-slate-800">
					{#each RPC_METHODS as item (item.method)}
						<tr class="bg-white dark:bg-[#0b101b]">
							<td
								class="px-4 py-2.5 font-mono text-xs font-semibold text-blue-600 dark:text-blue-400"
							>
								{item.method}
							</td>
							<td class="px-4 py-2.5 text-slate-700 dark:text-slate-300">{item.trigger}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>

		<DocNavLinks />
	</DocBody>
</section>
