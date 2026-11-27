<script lang="ts">
	import { base } from '$app/paths';
	import DocBody from '../../../ui/DocBody.svelte';
	import DocHeader from '../../../ui/DocHeader.svelte';
	import DocImage from '../../../ui/DocImage.svelte';
	import DocNavLinks from '../../../ui/DocNavLinks.svelte';
	import DocSubHead from '../../../ui/DocSubHead.svelte';
	import Info from '../../../ui/Info.svelte';
</script>

<section>
	<DocHeader>RivETHScan Block Explorer</DocHeader>

	<DocBody>
		<p>
			<strong>RivETHScan</strong> is the built-in local block explorer included with RivETH. It provides
			a real-time visual record of every block and transaction mined on your local Hardhat node, complementing
			the raw traces in your terminal.
		</p>

		<DocImage
			src="{base}/images/rivethscan-empty.png"
			caption="RivETHScan initial state listening for local Hardhat transactions."
		/>

		<DocSubHead icon="ph:rocket-launch-bold">1. Launching the Explorer</DocSubHead>
		<p>Open RivETHScan in a separate tab at any time without interrupting your contract session:</p>
		<ul class="my-4 list-disc space-y-2 pl-6 text-slate-700 dark:text-slate-300">
			<li>
				<strong>Via the Main Menu:</strong> Click the <strong>RivETH Logo</strong> in the navigation
				bar (or press <kbd>M</kbd>), then select <strong>Launch Explorer</strong>.
			</li>
			<li>
				<strong>Keyboard Shortcut:</strong> Press <kbd>E</kbd> while the RivETH dashboard window is focused.
			</li>
		</ul>

		<DocSubHead icon="ph:pulse-bold">2. Real-Time Monitoring</DocSubHead>
		<p>
			RivETHScan runs as a live passive listener synced with your local node. For every mined
			transaction:
		</p>
		<ul class="my-4 list-disc space-y-2 pl-6 text-slate-700 dark:text-slate-300">
			<li>New blocks appear immediately at the top of the explorer feed.</li>
			<li>
				<strong>Block Number</strong>, <strong>Timestamp</strong>, and unique
				<strong>Block Hash</strong> are captured automatically.
			</li>
			<li>
				The <strong>Transactions</strong> column tracks interactions and deployed contracts included in
				each block.
			</li>
		</ul>

		<DocImage
			src="{base}/images/rivethscan.png"
			caption="Live block and transaction feed inside RivETHScan."
		/>

		<DocSubHead icon="ph:code-bold">3. Decoding Calldata</DocSubHead>
		<p>
			Click any transaction and scroll to the <strong>data</strong> row to <strong>Decode</strong>
			its raw calldata. RivETHScan resolves the exact function signature and human-readable arguments
			passed to the contract, making it straightforward to verify complex multi-argument calls.
		</p>

		<Info type="info" title="Current Explorer Scope (v1.7.4)">
			Introduced in v1.4.0 and visually refreshed in v1.7.3, RivETHScan focuses on real-time block
			monitoring, deployed contract inspection, and calldata decoding. Event decoding and internal
			call traces are planned for future releases.
		</Info>

		<DocNavLinks />
	</DocBody>
</section>
