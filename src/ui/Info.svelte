<script lang="ts">
	import type { Snippet } from 'svelte';
	import Icon from '@iconify/svelte';

	type CalloutType = 'info' | 'warning' | 'caution' | 'tip';

	let {
		type = 'info',
		title,
		children
	}: {
		type?: CalloutType;
		title?: string;
		children?: Snippet;
	} = $props();

	const CONFIG: Record<
		CalloutType,
		{ label: string; icon: string; container: string; iconClass: string; titleClass: string }
	> = {
		info: {
			label: 'Note',
			icon: 'ph:info-bold',
			container:
				'border-blue-200 bg-blue-50/70 text-slate-800 dark:border-blue-900/60 dark:bg-blue-950/30 dark:text-slate-200',
			iconClass: 'text-blue-600 dark:text-blue-400',
			titleClass: 'text-blue-900 dark:text-blue-300'
		},
		tip: {
			label: 'Tip',
			icon: 'ph:lightbulb-bold',
			container:
				'border-emerald-200 bg-emerald-50/70 text-slate-800 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-slate-200',
			iconClass: 'text-emerald-600 dark:text-emerald-400',
			titleClass: 'text-emerald-900 dark:text-emerald-300'
		},
		warning: {
			label: 'Warning',
			icon: 'ph:warning-bold',
			container:
				'border-amber-200 bg-amber-50/80 text-slate-800 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-slate-200',
			iconClass: 'text-amber-600 dark:text-amber-400',
			titleClass: 'text-amber-900 dark:text-amber-300'
		},
		caution: {
			label: 'Caution',
			icon: 'ph:shield-warning-bold',
			container:
				'border-red-200 bg-red-50/80 text-slate-800 dark:border-red-900/60 dark:bg-red-950/30 dark:text-slate-200',
			iconClass: 'text-red-600 dark:text-red-400',
			titleClass: 'text-red-900 dark:text-red-300'
		}
	};

	const style = $derived(CONFIG[type] ?? CONFIG.info);
</script>

<div class="my-5 flex items-start gap-3 rounded-xl border p-4 {style.container}">
	<Icon icon={style.icon} class="mt-0.5 h-5 w-5 shrink-0 {style.iconClass}" />
	<div class="min-w-0 flex-1 text-sm leading-relaxed">
		<div class="mb-0.5 font-semibold {style.titleClass}">
			{title ?? style.label}
		</div>
		<div>
			{@render children?.()}
		</div>
	</div>
</div>
