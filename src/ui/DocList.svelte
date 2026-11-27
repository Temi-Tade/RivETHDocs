<script lang="ts">
	import Icon from '@iconify/svelte';

	interface ListItem {
		header: string;
		details?: string;
		icon?: string;
	}

	interface TextToken {
		type: 'text' | 'code' | 'strong' | 'em' | 'kbd' | 'link';
		text: string;
		href?: string;
	}

	let { items }: { items: ListItem[] } = $props();

	function parseInline(input: string): TextToken[] {
		const tokens: TextToken[] = [];
		const regex = /<(code|strong|em|kbd)>(.*?)<\/\1>|<a\s+href="([^"]+)"[^>]*>(.*?)<\/a>/g;
		let lastIndex = 0;
		let match: RegExpExecArray | null;

		while ((match = regex.exec(input)) !== null) {
			if (match.index > lastIndex) {
				tokens.push({ type: 'text', text: input.slice(lastIndex, match.index) });
			}
			if (match[1]) {
				tokens.push({
					type: match[1] as 'code' | 'strong' | 'em' | 'kbd',
					text: match[2]
				});
			} else if (match[3]) {
				tokens.push({
					type: 'link',
					href: match[3],
					text: match[4]
				});
			}
			lastIndex = regex.lastIndex;
		}

		if (lastIndex < input.length) {
			tokens.push({ type: 'text', text: input.slice(lastIndex) });
		}

		return tokens;
	}
</script>

<ul
	class="my-5 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-slate-50/50 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900/40"
>
	{#each items as item, idx (item.header + idx)}
		<li class="flex items-start gap-3.5 px-4 py-3.5 sm:px-5">
			<span
				class="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-600 dark:bg-blue-950/70 dark:text-blue-400"
			>
				<Icon icon={item.icon ?? 'ph:check-bold'} class="h-3.5 w-3.5" />
			</span>
			<div class="min-w-0 flex-1">
				<h3 class="text-[15px] font-semibold text-slate-900 dark:text-white">{item.header}</h3>
				{#if item.details}
					<p class="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
						{#each parseInline(item.details) as token, tIdx (tIdx)}
							{#if token.type === 'code'}
								<code>{token.text}</code>
							{:else if token.type === 'strong'}
								<strong>{token.text}</strong>
							{:else if token.type === 'em'}
								<em>{token.text}</em>
							{:else if token.type === 'kbd'}
								<kbd>{token.text}</kbd>
							{:else if token.type === 'link' && token.href}
								<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
								<a href={token.href} target="_blank" rel="noopener noreferrer">{token.text}</a>
							{:else}
								{token.text}
							{/if}
						{/each}
					</p>
				{/if}
			</div>
		</li>
	{/each}
</ul>
