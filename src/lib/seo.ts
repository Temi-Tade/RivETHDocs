export interface RouteSeoMeta {
	title: string;
	description: string;
	keywords: string[];
	ogImage?: string;
	ogImageAlt?: string;
	section?: string;
	isHome?: boolean;
}

export const SITE_NAME = 'RivETH Docs';
export const DEFAULT_ORIGIN = 'https://temi-tade.github.io';
export const REPO_URL = 'https://github.com/Temi-Tade/RivETH';
export const ALCHEMY_URL = 'https://www.alchemy.com/dapps/riveth';
export const RIVETH_VERSION = '1.7.4';

export const ROUTE_SEO: Record<string, RouteSeoMeta> = {
	'/': {
		title: 'RivETH – Local Ethereum Smart Contract Toolkit',
		description:
			'Compile, deploy, debug, and automate Ethereum smart contracts locally in your browser with RivETH, RivETHScan, and .riveth workflows.',
		keywords: [
			'RivETH',
			'Ethereum smart contract toolkit',
			'local Hardhat UI',
			'RivETHScan',
			'Solidity browser IDE',
			'.riveth workflows'
		],
		ogImage: '/images/riveth-landing-page-post-install-and-setup.png',
		ogImageAlt: 'RivETH local Ethereum smart contract dashboard interface',
		isHome: true
	},
	'/docs': {
		title: 'What is RivETH? – RivETH Documentation',
		description:
			'Explore RivETH v1.7.4: a local, open-source Solidity toolkit with RivETHScan block explorer, .riveth automation, and injected wallet support.',
		keywords: [
			'RivETH overview',
			'Ethereum developer toolkit',
			'Hardhat GUI',
			'Solidity prototyping'
		],
		section: 'Introduction'
	},
	'/docs/getting-started': {
		title: 'Getting Started – RivETH Installation & Setup',
		description:
			'Install RivETH locally with one command or ./setup, configure Node.js and VS Code extensions, and launch your local Hardhat blockchain node.',
		keywords: ['RivETH install', 'setup.sh', 'Hardhat node setup', 'solc v0.8.36'],
		section: 'Introduction',
		ogImage: '/images/riveth-landing-page-post-install-and-setup.png',
		ogImageAlt: 'RivETH dashboard running after installation and setup'
	},
	'/docs/compiling': {
		title: 'Writing & Compiling Solidity – RivETH Docs',
		description:
			'Learn RivETH Solidity contract naming conventions and compile smart contracts into ABI and bytecode artifacts with ./compile or make.',
		keywords: ['compile Solidity', 'solc ABI bytecode', 'RivETH contracts folder', 'make compile'],
		section: 'Core Workflow'
	},
	'/docs/interacting': {
		title: 'Interacting with Smart Contracts – RivETH Docs',
		description:
			'Load compiled ABIs, pass constructor parameters, call color-coded Solidity functions, switch 20 Hardhat accounts, and use keyboard shortcuts.',
		keywords: [
			'deploy Solidity contract',
			'Hardhat accounts',
			'view payable functions',
			'RivETH shortcuts'
		],
		section: 'Core Workflow',
		ogImage: '/images/riveth-tx-buttons.png',
		ogImageAlt: 'Color-coded contract interaction buttons and transaction logs in RivETH'
	},
	'/docs/other': {
		title: 'Advanced RivETH Features – Documentation Guide',
		description:
			'Browse advanced RivETH capabilities: rapid contract redeployment, Hardhat debugging, multi-tab calls, RivETHScan, and .riveth workflows.',
		keywords: ['RivETH features', 'Solidity workflow tools', 'multi-tab Ethereum testing'],
		section: 'Core Workflow'
	},
	'/docs/redeployment': {
		title: 'Redeploying Contracts Rapidly – RivETH Docs',
		description:
			'Use RivETH rapid redeployment to recompile Solidity contracts and reload updated ABI and bytecode in place without refreshing the browser.',
		keywords: ['redeploy smart contract', 'reload ABI', 'Live Server Solidity workflow'],
		section: 'Tools & Automation'
	},
	'/docs/debugging': {
		title: 'Debugging Solidity with Hardhat – RivETH Docs',
		description:
			'Inspect Hardhat stack traces, revert reasons, eth_estimateGas errors, and live JSON-RPC calls while debugging contracts in RivETH.',
		keywords: ['Hardhat revert reason', 'Solidity debugging', 'eth_estimateGas', 'JSON-RPC logs'],
		section: 'Tools & Automation',
		ogImage: '/images/riveth-node-logs.png',
		ogImageAlt: 'Hardhat node terminal logs displaying a contract revert reason'
	},
	'/docs/cross-contract-calls': {
		title: 'Cross-Contract Calls & Multi-Tab Testing – RivETH',
		description:
			'Test proxies, DEXs, and multi-contract protocols by running separate contract dashboards across browser tabs on one local Hardhat RPC.',
		keywords: ['cross-contract calls', 'multi-tab orchestration', 'Solidity proxy testing'],
		section: 'Tools & Automation'
	},
	'/docs/rivethscan': {
		title: 'RivETHScan Local Block Explorer – RivETH Docs',
		description:
			'Monitor blocks and transactions in real time and decode raw calldata locally with RivETHScan, RivETH built-in block explorer.',
		keywords: [
			'RivETHScan',
			'local Ethereum block explorer',
			'decode calldata',
			'Hardhat explorer'
		],
		section: 'Tools & Automation',
		ogImage: '/images/rivethscan.png',
		ogImageAlt: 'RivETHScan real-time block and transaction explorer interface'
	},
	'/docs/workflows': {
		title: 'Automated .riveth Workflows – RivETH Scripting',
		description:
			'Automate smart contract deployments, multi-caller test flows, and ETH transfers using declarative .riveth workflow scripts.',
		keywords: [
			'.riveth script',
			'automated Solidity testing',
			'RivETH workflow syntax',
			'ERC20.riveth'
		],
		section: 'Tools & Automation'
	},
	'/docs/injected-providers': {
		title: 'Injected Providers (MetaMask & Frame) – RivETH',
		description:
			'Connect MetaMask, Frame, or browser Web3 wallets to your local Hardhat network (Chain ID 31337) inside RivETH with one shortcut.',
		keywords: [
			'MetaMask Hardhat localhost',
			'Frame wallet RivETH',
			'Chain ID 31337',
			'injected Web3 provider'
		],
		section: 'Tools & Automation',
		ogImage: '/images/injected-provider.png',
		ogImageAlt: 'Connecting MetaMask to RivETH local Hardhat network'
	},
	'/docs/update': {
		title: 'Updating RivETH & Contributing – RivETH Docs',
		description:
			'Keep your local RivETH installation synced with the latest v1.7.4 release via make update or ./UpdateRivETH and learn how to contribute.',
		keywords: ['UpdateRivETH', 'make update', 'RivETH releases', 'contribute RivETH'],
		section: 'Maintenance'
	}
};

export function getSeoForPath(pathname: string, basePath: string): RouteSeoMeta {
	let relative = pathname;
	if (basePath && relative.startsWith(basePath)) {
		relative = relative.slice(basePath.length) || '/';
	}
	relative = relative.replace(/\/+$/, '') || '/';
	return ROUTE_SEO[relative] ?? ROUTE_SEO['/docs'];
}
