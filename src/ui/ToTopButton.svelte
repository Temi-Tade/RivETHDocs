<script lang="ts">
	import { browser } from '$app/environment';
	import Icon from '@iconify/svelte';

	function scrollToTop() {
		if (browser) {
			window.scrollTo({ top: 0, behavior: 'smooth' });
		}
	}
</script>

<button
	type="button"
	onclick={scrollToTop}
	aria-label="Back to top"
	title="Back to top"
	class="fixed right-5 bottom-5 z-40 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-md transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-700 dark:hover:text-blue-400"
>
	<Icon icon="ph:arrow-up-bold" class="h-4.5 w-4.5" />
</button>
