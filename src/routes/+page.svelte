<script lang="ts">
	import { browser } from '$app/environment';
	import DocFooter from '../ui/DocFooter.svelte';
	import Header from '../ui/Header.svelte';
	import Landing from '../ui/Landing.svelte';
	import ToTopButton from '../ui/ToTopButton.svelte';

	let showScrollToTopButton = $state(false);

	function handleScroll() {
		if (browser) {
			showScrollToTopButton = window.scrollY > 240;
		}
	}
</script>

<svelte:window onscroll={handleScroll} />

<div class="flex min-h-screen flex-col">
	<Header />
	<main class="flex-1">
		<Landing />
	</main>
	<DocFooter />

	{#if showScrollToTopButton}
		<ToTopButton />
	{/if}
</div>
