<script lang="ts">
	import CodeSnippet from '../../../ui/CodeSnippet.svelte';
	import DocBody from '../../../ui/DocBody.svelte';
	import DocHeader from '../../../ui/DocHeader.svelte';
	import DocNavLinks from '../../../ui/DocNavLinks.svelte';
	import DocSubHead from '../../../ui/DocSubHead.svelte';
	import Info from '../../../ui/Info.svelte';

	const updateCommand = `# Using Make shortcut
make update

# Or run the update script directly
./UpdateRivETH`;
</script>

<section>
	<DocHeader>Updating RivETH</DocHeader>

	<DocBody>
		<p>
			RivETH receives frequent updates, new features (such as <strong>RivETHScan</strong>,
			<strong>Injected Providers</strong>, and <strong><code>.riveth</code> Workflows</strong>), and
			Solidity toolchain patches. Keeping your local workspace synced takes one command.
		</p>

		<Info type="warning" title="Internet Connection Required">
			You must be online to check for and download updates from the official RivETH GitHub
			repository.
		</Info>

		<DocSubHead icon="ph:terminal-window-bold">1. Run the Update Command</DocSubHead>
		<p>
			Open your terminal inside your local <code>RivETH</code> directory and run either command:
		</p>

		<CodeSnippet title="Terminal — Update RivETH" code={updateCommand} />

		<DocSubHead icon="ph:arrows-clockwise-bold">2. What Happens During an Update</DocSubHead>
		<ul class="my-4 list-disc space-y-2 pl-6 text-slate-700 dark:text-slate-300">
			<li>
				<strong>Version Check:</strong> Compares your local installation against the latest release on
				GitHub.
			</li>
			<li>
				<strong>Fetch &amp; Pull:</strong> Downloads updated UI assets, explorer updates, and script improvements.
			</li>
			<li>
				<strong>Dependency Sync:</strong> Ensures compatibility with updated Solidity compiler (<code
					>solc</code
				>) and Hardhat versions.
			</li>
		</ul>

		<DocSubHead icon="ph:check-circle-bold">3. Post-Update Workflow</DocSubHead>
		<p>
			Once the update finishes, simply refresh your Live Server browser tab to start using the
			latest version (currently <strong>v1.7.4</strong>).
		</p>

		<Info type="info" title="Check Release Notes">
			Review the
			<a
				href="https://github.com/Temi-Tade/RivETH/releases"
				target="_blank"
				rel="noopener noreferrer">GitHub Releases</a
			>
			after updating to see new keyboard shortcuts, workflow additions, and UI improvements.
		</Info>

		<DocSubHead icon="ph:git-pull-request-bold">Contributing</DocSubHead>
		<p>Contributions are welcome! To contribute to RivETH:</p>
		<ol class="my-4 list-decimal space-y-1.5 pl-6 text-slate-700 dark:text-slate-300">
			<li>
				<strong>Fork</strong> the
				<a href="https://github.com/Temi-Tade/RivETH" target="_blank" rel="noopener noreferrer"
					>RivETH repository</a
				> and clone your fork locally.
			</li>
			<li><strong>Open an Issue</strong> detailing the feature, fix, or enhancement.</li>
			<li><strong>Create a branch</strong> and commit your changes.</li>
			<li><strong>Open a Pull Request</strong> referencing your issue for review.</li>
		</ol>

		<DocNavLinks />
	</DocBody>
</section>
