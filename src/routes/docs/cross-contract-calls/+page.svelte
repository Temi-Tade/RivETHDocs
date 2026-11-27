<script lang="ts">
	import { resolve } from '$app/paths';
	import CodeSnippet from '../../../ui/CodeSnippet.svelte';
	import DocBody from '../../../ui/DocBody.svelte';
	import DocHeader from '../../../ui/DocHeader.svelte';
	import DocNavLinks from '../../../ui/DocNavLinks.svelte';
	import DocSubHead from '../../../ui/DocSubHead.svelte';

	const counterCode = `// Tab 1: Deploy Counter first
contract Counter {
    uint256 public count;

    function increment() external {
        count++;
    }
}`;

	const callerCode = `// Tab 2: Pass the deployed Counter address to callIncrement()
import { Counter } from "./Counter.sol";

contract Caller {
    function callIncrement(address _counter) external {
        Counter(_counter).increment();
    }
}`;
</script>

<section>
	<DocHeader>Cross-Contract Calls</DocHeader>

	<DocBody>
		<DocSubHead icon="ph:browsers-bold">Multi-Tab Orchestration</DocSubHead>
		<p>
			RivETH supports complex multi-contract architectures—such as proxies, DEXs, lending pools, and
			DAO governance—through <strong>Multi-Tab Orchestration</strong>.
		</p>

		<ol class="my-4 list-decimal space-y-2 pl-6 text-slate-700 dark:text-slate-300">
			<li>Open a dedicated browser tab for each smart contract you are testing.</li>
			<li>Each tab operates as an independent dashboard for its loaded contract.</li>
			<li>
				Because every tab connects to the same local Hardhat RPC (<code>127.0.0.1:8545</code>),
				contracts can call each other on-chain without interference.
			</li>
		</ol>

		<DocSubHead icon="ph:git-merge-bold">Example: Interactive Cross-Contract Testing</DocSubHead>
		<p>
			Deploy <code>Counter</code> in Tab 1, copy its deployed contract address from the RivETH UI,
			and pass it into <code>Caller.callIncrement</code> in Tab 2. See the
			<a href={resolve('/docs/interacting')}>Interacting guide</a> for parameter formatting details.
		</p>

		<CodeSnippet title="Counter.sol" code={counterCode} />
		<CodeSnippet title="Caller.sol" code={callerCode} />

		<p>
			Calling <code>callIncrement</code> increments <code>count</code> inside the
			<code>Counter</code> contract in real time. Switch back to Tab 1 and click <code>count</code>
			to verify the updated state.
		</p>

		<DocNavLinks />
	</DocBody>
</section>
