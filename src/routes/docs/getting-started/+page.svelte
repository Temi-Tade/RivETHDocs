<script lang="ts">
	import { base } from '$app/paths';
	import CodeSnippet from '../../../ui/CodeSnippet.svelte';
	import DocBody from '../../../ui/DocBody.svelte';
	import DocHeader from '../../../ui/DocHeader.svelte';
	import DocImage from '../../../ui/DocImage.svelte';
	import DocList from '../../../ui/DocList.svelte';
	import DocNavLinks from '../../../ui/DocNavLinks.svelte';
	import DocSubHead from '../../../ui/DocSubHead.svelte';
	import Info from '../../../ui/Info.svelte';

	const oneLinerCode = `curl -L https://temi-tade.github.io/RivETHDocs/install.sh | bash`;

	const manualDownloadCode = `# Create and enter your workspace directory
mkdir solidity-smart-contract-practice && cd solidity-smart-contract-practice

# Download and extract the latest RivETH codebase
curl -L -O https://github.com/Temi-Tade/RivETH/archive/refs/heads/main.zip --output RivETH.zip && unzip RivETH.zip -d temp && mv temp/RivETH-main/* . && rm -rf temp RivETH.zip`;

	const setupCode = `cd RivETH
chmod +x setup
./setup`;

	const REQUIREMENTS = [
		{
			header: 'Node.js (LTS or Current)',
			icon: 'ph:cpu-bold',
			details:
				'Required to run the local Hardhat network and manage project packages. Download from <a href="https://nodejs.org/" target="_blank" rel="noopener noreferrer">nodejs.org</a>.'
		},
		{
			header: 'VS Code Extensions',
			icon: 'ph:puzzle-piece-bold',
			details:
				'Install <strong>Solidity</strong> (by <em>Nomic Foundation</em>) and <strong>Live Server</strong> (by <em>Ritwick Dey</em>). Verify publisher names before installing.'
		},
		{
			header: 'Terminal Access',
			icon: 'ph:terminal-window-bold',
			details:
				'Used on macOS, Linux, or Windows (Git Bash) for running the setup script, Hardhat node, and compilation commands.'
		}
	];
</script>

<section>
	<DocHeader>Getting Started</DocHeader>

	<DocBody>
		<p>
			Follow these steps to initialize your local Ethereum workspace with RivETH, install the
			Solidity compiler, and launch the browser dashboard.
		</p>

		<DocSubHead icon="ph:list-checks-bold">1. Prerequisites</DocSubHead>
		<DocList items={REQUIREMENTS} />

		<Info type="info" title="Automatic Toolchain Installation">
			Both <code>solc</code> (Solidity compiler v0.8.36) and <code>hardhat</code> (local blockchain node
			provider) are installed automatically alongside project dependencies when you run the setup script.
		</Info>

		<DocSubHead icon="ph:download-simple-bold">2. Download &amp; Initialize</DocSubHead>
		<p>
			You can install and initialize RivETH using the <strong>one-line installer</strong>, or run
			the manual download and setup steps in your terminal (or Git Bash on Windows).
		</p>

		<CodeSnippet title="Terminal — One-Line Installer" code={oneLinerCode} />

		<p>Or download and extract RivETH manually into a new workspace directory:</p>
		<CodeSnippet title="Terminal — Manual Download" code={manualDownloadCode} />

		<DocSubHead icon="ph:gear-bold">3. Run the Setup Script</DocSubHead>
		<p>
			Navigate into the <code>RivETH</code> directory and run <code>./setup</code>. This downloads
			the <code>solc</code> binary, runs <code>npm install</code>, and starts your local Hardhat
			node with 20 pre-funded test accounts:
		</p>
		<CodeSnippet title="Terminal — Initialize & Start Node" code={setupCode} />

		<Info type="warning" title="Keep the Node Terminal Running">
			RivETH connects directly to your local Hardhat RPC (<code>127.0.0.1:8545</code>). Keep this
			terminal session active while using the dashboard—if the node stops, contracts and state
			cannot be loaded.
		</Info>

		<DocSubHead icon="ph:browser-bold">4. Launch Web App &amp; Block Explorer</DocSubHead>
		<p>
			Open the project folder in VS Code and start the <strong>Live Server</strong> extension (click
			<strong>Go Live</strong> in the bottom status bar). This opens the RivETH dashboard interface directly
			in your browser.
		</p>

		<DocImage
			src="{base}/images/riveth-landing-page-post-install-and-setup.png"
			caption="RivETH dashboard running in the browser after setup."
		/>

		<Info type="tip" title="About Solidity Knowledge">
			This documentation covers how to compile, deploy, debug, and automate contracts using RivETH.
			It assumes familiarity with basic Solidity syntax.
		</Info>

		<DocNavLinks />
	</DocBody>
</section>
