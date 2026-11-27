<script lang="ts">
	import CodeSnippet from '../../../ui/CodeSnippet.svelte';
	import DocBody from '../../../ui/DocBody.svelte';
	import DocHeader from '../../../ui/DocHeader.svelte';
	import DocList from '../../../ui/DocList.svelte';
	import DocNavLinks from '../../../ui/DocNavLinks.svelte';
	import DocSubHead from '../../../ui/DocSubHead.svelte';
	import Info from '../../../ui/Info.svelte';

	const workflowExample = `RivETH => workflow<=

Run deploy =>
function: _
params: "My Token", "MTK"
<=

Run Mint =>
function: mintTokens
params: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266, 200
caller:
value:
<=

Run ApproveSpender =>
function: approve
params: 0x70997970C51812dc3A010C7d01b50e0d17dc79C8, 100
caller: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
value:
<=

Run CheckBalance =>
function: balanceOf
params: 0x70997970C51812dc3A010C7d01b50e0d17dc79C8
caller:
value:
<=`;

	const DIRECTIVES = [
		{
			header: 'RivETH => workflow<=',
			icon: 'ph:play-bold',
			details: 'Header declaration required at the top of every <code>.riveth</code> script file.'
		},
		{
			header: 'Run <StepName> => ... <=',
			icon: 'ph:steps-bold',
			details:
				'Defines a named execution step. Use <code>Run deploy</code> with <code>function: _</code> to pass constructor parameters.'
		},
		{
			header: 'function: & params:',
			icon: 'ph:function-bold',
			details:
				'Specifies the contract function name (or <code>_</code> for deployment) and comma-separated arguments.'
		},
		{
			header: 'caller: & value:',
			icon: 'ph:user-switch-bold',
			details:
				'Optionally override the <code>msg.sender</code> Hardhat account address and ETH value attached to the step. Leave blank to use defaults.'
		}
	];
</script>

<section>
	<DocHeader>Automated Workflows (.riveth)</DocHeader>

	<DocBody>
		<p>
			Added in <strong>v1.7.0</strong>, RivETH supports declarative automated scripting using
			<code>.riveth</code> files. Instead of clicking through the same deployment, minting, and approval
			steps manually after every recompile, you can encode repeatable test sequences in a single workflow
			file.
		</p>

		<Info type="warning" title="Beta Feature &amp; Wallet Scope">
			Automated <code>.riveth</code> workflows currently execute against local Hardhat development accounts
			and are not yet configured for injected browser wallets (MetaMask / Frame).
		</Info>

		<DocSubHead icon="ph:file-text-bold">1. Workflow File Anatomy</DocSubHead>
		<p>
			Each <code>.riveth</code> file starts with the <code>RivETH =&gt; workflow&lt;=</code> header
			followed by one or more <code>Run</code> blocks delimited by <code>&lt;=</code>:
		</p>

		<DocList items={DIRECTIVES} />

		<DocSubHead icon="ph:code-bold">2. Example: ERC20.riveth</DocSubHead>
		<p>
			Sample workflows are included inside the <code>tests/</code> directory of the RivETH
			repository (including <code>ERC20.riveth</code>, <code>Raffle.riveth</code>,
			<code>WrappedETH.riveth</code>, and <code>AppStore.riveth</code>):
		</p>

		<CodeSnippet title="tests/ERC20.riveth" code={workflowExample} />

		<DocSubHead icon="ph:lightning-bold">3. Multi-Caller Testing</DocSubHead>
		<p>
			By setting <code>caller:</code> to different pre-funded Hardhat addresses across steps, a
			single workflow can simulate multi-user token approvals, transfers, and permission checks in
			seconds—and every transaction still appears in <strong>RivETHScan</strong> and your Hardhat terminal
			logs.
		</p>

		<DocNavLinks />
	</DocBody>
</section>
