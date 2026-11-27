<script lang="ts">
	import DocBody from '../../ui/DocBody.svelte';
	import DocHeader from '../../ui/DocHeader.svelte';
	import DocList from '../../ui/DocList.svelte';
	import DocNavLinks from '../../ui/DocNavLinks.svelte';
	import DocSubHead from '../../ui/DocSubHead.svelte';
	import Info from '../../ui/Info.svelte';

	const FACTS = [
		{
			header: 'Developer-First Local Workflow',
			icon: 'ph:code-bold',
			details:
				'Write Solidity in VS Code, run your local Hardhat node in the terminal, and deploy or test right inside the browser.'
		},
		{
			header: 'RivETHScan Block Explorer',
			icon: 'ph:magnifying-glass-bold',
			details:
				'Monitor blocks and transactions in real time and decode transaction calldata directly in a dedicated local explorer tab.'
		},
		{
			header: 'Automated .riveth Scripting',
			icon: 'ph:flow-arrow-bold',
			details:
				'Write and execute automated contract deployment and test workflows using declarative <code>.riveth</code> scripts.'
		},
		{
			header: 'Multi-Tab Orchestration',
			icon: 'ph:browsers-bold',
			details:
				'Run multiple contracts in separate browser tabs connected to the same local RPC to test cross-contract calls, proxies, and DAOs.'
		},
		{
			header: 'Injected Wallet & Provider Support',
			icon: 'ph:wallet-bold',
			details:
				'Switch between 20 pre-funded Hardhat accounts and browser wallets like MetaMask or Frame with a single keyboard shortcut.'
		},
		{
			header: 'Zero-Friction Compilation & Reload',
			icon: 'ph:lightning-bold',
			details:
				'Compile with <code>./compile</code> or <code>make</code> and click <strong>Load</strong> in the UI to grab fresh ABI and bytecode without restarting.'
		},
		{
			header: 'Install Once, Use Offline',
			icon: 'ph:hard-drives-bold',
			details:
				'Set up dependencies locally with <code>./setup</code> and work completely offline for core contract development.'
		},
		{
			header: 'Open Source & Alchemy Verified',
			icon: 'ph:seal-check-bold',
			details:
				'Listed on the <a href="https://www.alchemy.com/dapps/riveth" target="_blank" rel="noopener noreferrer">Alchemy dApp Store</a> and maintained openly on <a href="https://github.com/Temi-Tade/RivETH" target="_blank" rel="noopener noreferrer">GitHub</a>.'
		}
	];
</script>

<section>
	<DocHeader>What is RivETH?</DocHeader>

	<DocBody>
		<p>
			<strong>RivETH</strong> is a local, web-based, open-source Ethereum smart contract development
			toolkit featuring the <strong>RivETHScan</strong> block explorer, automated
			<code>.riveth</code> test scripting, and multi-tab orchestration.
		</p>

		<DocSubHead icon="ph:sparkle-bold">Why RivETH?</DocSubHead>
		<p>
			Traditional smart contract setups often require heavy boilerplate before you can even test a
			single function call. RivETH removes that setup friction so beginners can learn Solidity
			quickly and experienced developers can prototype, deploy, and inspect contracts directly in
			the browser.
		</p>
		<p>
			Instead of rewriting terminal scripts for every call, every compiled function is generated as
			an interactive control in the dashboard, backed by a local Hardhat node and real-time
			explorer.
		</p>

		<DocList items={FACTS} />

		<p>
			Focus on writing solid smart contracts while RivETH handles ABI loading, constructor setup,
			account switching, and transaction inspection.
		</p>

		<Info type="warning" title="Prototyping vs. Production">
			While RivETH provides a fast workflow for local prototyping and development-level contracts,
			production-grade protocols should also undergo comprehensive testing and auditing with tools
			such as Foundry.
		</Info>

		<DocNavLinks />
	</DocBody>
</section>
