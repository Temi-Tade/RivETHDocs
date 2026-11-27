<script lang="ts">
	import '../app.css';
	import { base } from '$app/paths';
	import { onMount } from 'svelte';
	import { registerIcons } from '$lib/icons';
	import { themeManager } from '$lib/theme.svelte';
	import SeoHead from '../ui/SeoHead.svelte';

	registerIcons();

	let { children } = $props();

	onMount(() => {
		themeManager.init();
	});
</script>

<SeoHead />

<svelte:head>
	<link rel="icon" href="{base}/images/RivETH.png" />
</svelte:head>

<div class="min-h-screen bg-white text-slate-900 dark:bg-[#090d16] dark:text-slate-100">
	{@render children()}
</div>
