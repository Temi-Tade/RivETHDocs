<script lang="ts">
	import DocFooter from '../../ui/DocFooter.svelte';
	import DocNavBar from '../../ui/DocNavBar.svelte';
	import Header from '../../ui/Header.svelte';

	let { children } = $props();
</script>

<div class="flex min-h-screen flex-col">
	<Header />

	<div class="mx-auto flex w-full max-w-7xl flex-1 flex-col md:flex-row md:px-6 lg:px-8">
		<DocNavBar />

		<main class="min-w-0 flex-1 px-4 py-8 sm:px-6 md:py-10 md:pr-2 md:pl-10 lg:pl-12">
			{@render children()}
		</main>
	</div>

	<DocFooter />
</div>
