<script lang="ts">
	import CodeSnippet from '../../../ui/CodeSnippet.svelte';
	import DocBody from '../../../ui/DocBody.svelte';
	import DocHeader from '../../../ui/DocHeader.svelte';
	import DocList from '../../../ui/DocList.svelte';
	import DocNavLinks from '../../../ui/DocNavLinks.svelte';
	import DocSubHead from '../../../ui/DocSubHead.svelte';
	import Info from '../../../ui/Info.svelte';

	const COMPILATION_STEPS = [
		{
			header: 'Shell Script',
			icon: 'ph:terminal-bold',
			details:
				'Run <code>./compile [FILE_NAME]</code> (omit the <code>.sol</code> extension) to invoke <code>solc</code> and generate artifacts.'
		},
		{
			header: 'Make Shortcut',
			icon: 'ph:lightning-bold',
			details:
				'Alternatively run <code>make [FILE_NAME]</code> (omit <code>.sol</code>) for the exact same compilation pipeline.'
		},
		{
			header: 'Automatic Artifacts',
			icon: 'ph:folder-open-bold',
			details:
				'The compiler writes <code>.abi</code> and <code>.bin</code> files into <code>artifacts/</code>. Do not manually edit or write files in this directory.'
		}
	];

	const compileCode = `# Method 1: Using the compile script (omit .sol)
./compile MyContract

# Method 2: Using the Makefile shortcut (omit .sol)
make MyContract`;
</script>

<section>
	<DocHeader>Writing &amp; Compiling</DocHeader>

	<DocBody>
		<p>
			RivETH follows a strict naming convention so the browser UI can automatically locate and load
			your contract's ABI and bytecode from the local workspace.
		</p>

		<DocSubHead icon="ph:file-code-bold">1. Writing Your Contract</DocSubHead>
		<p>
			Save your Solidity source files inside the <code>contracts/</code> directory. Sample contracts are
			included there for testing and learning.
		</p>

		<Info type="warning" title="Filename & Contract Name Must Match">
			Your file name should match the primary contract name inside it. For example,
			<code>MyContract.sol</code> should define <code>contract MyContract {'{ ... }'}</code>.
		</Info>

		<Info type="caution" title="Sample Contracts">
			The pre-written Solidity contracts in <code>contracts/</code> are for testing and learning only.
			They are unaudited and must not be used in production.
		</Info>

		<DocSubHead icon="ph:hammer-bold">2. Compiling Contracts</DocSubHead>
		<p>
			In a <strong>separate terminal window</strong> inside your project directory (while your
			Hardhat node keeps running), compile your contract without including the <code>.sol</code>
			extension:
		</p>

		<CodeSnippet code={compileCode} title="Terminal — Compile Contract" />
		<DocList items={COMPILATION_STEPS} />

		<DocSubHead icon="ph:check-circle-bold">3. Verifying Artifacts</DocSubHead>
		<p>
			After compiling, open the <code>artifacts/</code> folder to confirm <code>.abi</code> and
			<code>.bin</code> files matching your contract name were generated. RivETH reads these files directly
			when you load a contract in the UI.
		</p>

		<DocNavLinks />
	</DocBody>
</section>
