<script lang="ts">
	import DocBody from '../../../ui/DocBody.svelte';
	import DocHeader from '../../../ui/DocHeader.svelte';
	import DocList from '../../../ui/DocList.svelte';
	import DocNavLinks from '../../../ui/DocNavLinks.svelte';
	import DocSubHead from '../../../ui/DocSubHead.svelte';
	import Info from '../../../ui/Info.svelte';

	const OTHER_TIPS = [
		{
			header: "The 'Load' Refresh",
			icon: 'ph:arrows-clockwise-bold',
			details:
				'After updating and compiling your contract, click <strong>Load</strong> (or press <kbd>L</kbd>) in RivETH to pull the new ABI and bytecode without reloading the browser tab or restarting the node.'
		},
		{
			header: 'Persistent Node Session',
			icon: 'ph:terminal-window-bold',
			details:
				'RivETH stays connected to your local Hardhat node as long as the terminal running <code>npx hardhat node</code> remains active.'
		}
	];
</script>

<section>
	<DocHeader>Redeploying a Contract</DocHeader>

	<DocBody>
		<DocSubHead icon="ph:lightning-bold">Rapid Redeployment Loop</DocSubHead>
		<p>
			Need to fix a bug in your Solidity logic? Rather than refreshing the browser and re-entering
			everything from scratch, RivETH supports an instant fix-to-test loop.
		</p>

		<Info type="info" title="The Redeployment Loop">
			Edit your contract in VS Code → compile with <code>./compile [FileName]</code> or
			<code>make [FileName]</code> → click <strong>Load</strong> in RivETH → click
			<strong>Deploy</strong>.
		</Info>

		<p>
			Clicking <strong>Load</strong> fetches the latest artifacts from <code>artifacts/</code> and rebuilds
			the function interface in place.
		</p>

		<Info type="warning" title="Live Server Auto-Reload Setting">
			By default, VS Code's Live Server refreshes the browser whenever any file is saved. RivETH
			disables auto-reload for <code>.sol</code> files in <code>.vscode/settings.json</code> so saving
			Solidity code does not interrupt your active session. Keep this setting intact for the rapid redeployment
			workflow.
		</Info>

		<DocSubHead icon="ph:lightbulb-bold">Pro Tips</DocSubHead>
		<DocList items={OTHER_TIPS} />

		<DocNavLinks />
	</DocBody>
</section>
