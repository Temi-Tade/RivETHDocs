import { resolve } from '$app/paths';

export type DocRoute =
	| '/docs'
	| '/docs/getting-started'
	| '/docs/compiling'
	| '/docs/interacting'
	| '/docs/other'
	| '/docs/redeployment'
	| '/docs/debugging'
	| '/docs/cross-contract-calls'
	| '/docs/rivethscan'
	| '/docs/workflows'
	| '/docs/injected-providers'
	| '/docs/update';

export interface DocPageItem {
	id: number;
	name: string;
	route: DocRoute;
	href: string;
	section: 'Introduction' | 'Core Workflow' | 'Tools & Automation' | 'Maintenance';
	icon: string;
	summary: string;
}

export const DOC_PAGES: DocPageItem[] = [
	{
		id: 0,
		name: 'What is RivETH?',
		route: '/docs',
		href: resolve('/docs'),
		section: 'Introduction',
		icon: 'ph:compass-bold',
		summary: 'Overview of the local browser-based Ethereum smart contract toolkit.'
	},
	{
		id: 1,
		name: 'Getting Started',
		route: '/docs/getting-started',
		href: resolve('/docs/getting-started'),
		section: 'Introduction',
		icon: 'ph:rocket-launch-bold',
		summary: 'Prerequisites, one-line installer, manual setup, and Hardhat node launch.'
	},
	{
		id: 2,
		name: 'Writing & Compiling',
		route: '/docs/compiling',
		href: resolve('/docs/compiling'),
		section: 'Core Workflow',
		icon: 'ph:file-code-bold',
		summary: 'Solidity naming conventions, solc compilation, and artifact generation.'
	},
	{
		id: 3,
		name: 'Interacting',
		route: '/docs/interacting',
		href: resolve('/docs/interacting'),
		section: 'Core Workflow',
		icon: 'ph:cursor-click-bold',
		summary: 'Loading contracts, constructor params, color-coded functions, and accounts.'
	},
	{
		id: 4,
		name: 'Other Features',
		route: '/docs/other',
		href: resolve('/docs/other'),
		section: 'Core Workflow',
		icon: 'ph:squares-four-bold',
		summary: 'Overview of advanced capabilities and developer productivity tools.'
	},
	{
		id: 5,
		name: 'Redeploying a Contract',
		route: '/docs/redeployment',
		href: resolve('/docs/redeployment'),
		section: 'Tools & Automation',
		icon: 'ph:arrows-clockwise-bold',
		summary: 'Rapid fix-to-test loop with live ABI/bytecode reload without page refreshes.'
	},
	{
		id: 6,
		name: 'Debugging',
		route: '/docs/debugging',
		href: resolve('/docs/debugging'),
		section: 'Tools & Automation',
		icon: 'ph:bug-bold',
		summary: 'Hardhat terminal stack traces, revert reasons, and JSON-RPC inspection.'
	},
	{
		id: 7,
		name: 'Cross-Contract Calls',
		route: '/docs/cross-contract-calls',
		href: resolve('/docs/cross-contract-calls'),
		section: 'Tools & Automation',
		icon: 'ph:git-merge-bold',
		summary: 'Multi-tab orchestration for proxies, DEXs, DAOs, and modular contracts.'
	},
	{
		id: 8,
		name: 'RivETHScan',
		route: '/docs/rivethscan',
		href: resolve('/docs/rivethscan'),
		section: 'Tools & Automation',
		icon: 'ph:magnifying-glass-bold',
		summary: 'Built-in local block explorer for real-time blocks and calldata decoding.'
	},
	{
		id: 9,
		name: 'Workflows (.riveth)',
		route: '/docs/workflows',
		href: resolve('/docs/workflows'),
		section: 'Tools & Automation',
		icon: 'ph:flow-arrow-bold',
		summary: 'Automated smart contract test scripting with .riveth workflow files.'
	},
	{
		id: 10,
		name: 'Injected Providers',
		route: '/docs/injected-providers',
		href: resolve('/docs/injected-providers'),
		section: 'Tools & Automation',
		icon: 'ph:wallet-bold',
		summary: 'Connect MetaMask, Frame, or browser wallets to your local Hardhat chain.'
	},
	{
		id: 11,
		name: 'Updating RivETH',
		route: '/docs/update',
		href: resolve('/docs/update'),
		section: 'Maintenance',
		icon: 'ph:cloud-arrow-down-bold',
		summary: 'Keep your local toolkit synced with the latest RivETH releases.'
	}
];

export const DOC_SECTIONS: DocPageItem['section'][] = [
	'Introduction',
	'Core Workflow',
	'Tools & Automation',
	'Maintenance'
];

export function getAdjacentPages(pathname: string) {
	const normalized = pathname.replace(/\/+$/, '') || '/';
	const index = DOC_PAGES.findIndex((p) => p.href === normalized);
	const current = index >= 0 ? DOC_PAGES[index] : DOC_PAGES[0];
	const previous = index > 0 ? DOC_PAGES[index - 1] : null;
	const next = index >= 0 && index < DOC_PAGES.length - 1 ? DOC_PAGES[index + 1] : null;
	return { current, previous, next };
}
