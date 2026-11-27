<script lang="ts">
	import Icon from '@iconify/svelte';
	import { themeManager, type ThemePreference } from '$lib/theme.svelte';

	const OPTIONS: { value: ThemePreference; label: string; icon: string }[] = [
		{ value: 'light', label: 'Light', icon: 'ph:sun-bold' },
		{ value: 'dark', label: 'Dark', icon: 'ph:moon-bold' },
		{ value: 'device', label: 'Device', icon: 'ph:desktop-bold' }
	];
</script>

<div
	role="group"
	aria-label="Theme preference"
	class="inline-flex items-center gap-0.5 rounded-lg border border-slate-200 bg-slate-100/90 p-0.5 dark:border-slate-800 dark:bg-slate-900"
>
	{#each OPTIONS as opt (opt.value)}
		{@const active = themeManager.preference === opt.value}
		<button
			type="button"
			onclick={() => themeManager.setTheme(opt.value)}
			aria-label={`${opt.label} theme`}
			aria-pressed={active}
			title={`${opt.label} theme`}
			class="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 {active
				? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
				: 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'}"
		>
			<Icon icon={opt.icon} class="h-3.5 w-3.5 shrink-0" />
			<span class="hidden lg:inline">{opt.label}</span>
		</button>
	{/each}
</div>
