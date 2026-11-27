import { D as DocHeader, a as DocBody, b as DocSubHead, c as DocNavLinks } from '../../../chunks/DocSubHead.js-V2Y96aFo.js';
import { D as DocList } from '../../../chunks/DocList.js-DEJewfpC.js';
import { I as Info } from '../../../chunks/Info.js-bD4LTqWd.js';
import '../../../chunks/context.js-q8DMpIuO.js';
import '../../../chunks/index.js-CRjG_sYh.js';
import '../../../chunks/equality.js-BR0r9mNr.js';
import '../../../index.js-B5uGQRgF.js';
import '../../../chunks/environment.js-BjCz4nfN.js';
import '../../../chunks/server.js-DFnxmD-j.js';
import '../../../chunks/exports.js-DpEt6EnN.js';
import '../../../chunks/utils.js-BcDcUdgK.js';
import '../../../chunks/internal.js-Cmqrsrwz.js';
import '../../../chunks/index2.js-B2Zh_Heh.js';
import '../../../chunks/routing.js-B6aI5G68.js';
import '../../../chunks/shared.js-B8sQUDA4.js';
import '../../../chunks/docsNav.js-B1OGzU4R.js';
import '../../../chunks/Icon.js-CJypGhFx.js';
import '../../../chunks/functions.js-Dv3hB_5I.js';

function _page($$renderer) {
  const FACTS = [
    {
      header: "Developer-First Local Workflow",
      icon: "ph:code-bold",
      details: "Write Solidity in VS Code, run your local Hardhat node in the terminal, and deploy or test right inside the browser."
    },
    {
      header: "RivETHScan Block Explorer",
      icon: "ph:magnifying-glass-bold",
      details: "Monitor blocks and transactions in real time and decode transaction calldata directly in a dedicated local explorer tab."
    },
    {
      header: "Automated .riveth Scripting",
      icon: "ph:flow-arrow-bold",
      details: "Write and execute automated contract deployment and test workflows using declarative <code>.riveth</code> scripts."
    },
    {
      header: "Multi-Tab Orchestration",
      icon: "ph:browsers-bold",
      details: "Run multiple contracts in separate browser tabs connected to the same local RPC to test cross-contract calls, proxies, and DAOs."
    },
    {
      header: "Injected Wallet & Provider Support",
      icon: "ph:wallet-bold",
      details: "Switch between 20 pre-funded Hardhat accounts and browser wallets like MetaMask or Frame with a single keyboard shortcut."
    },
    {
      header: "Zero-Friction Compilation & Reload",
      icon: "ph:lightning-bold",
      details: "Compile with <code>./compile</code> or <code>make</code> and click <strong>Load</strong> in the UI to grab fresh ABI and bytecode without restarting."
    },
    {
      header: "Install Once, Use Offline",
      icon: "ph:hard-drives-bold",
      details: "Set up dependencies locally with <code>./setup</code> and work completely offline for core contract development."
    },
    {
      header: "Open Source & Alchemy Verified",
      icon: "ph:seal-check-bold",
      details: 'Listed on the <a href="https://www.alchemy.com/dapps/riveth" target="_blank" rel="noopener noreferrer">Alchemy dApp Store</a> and maintained openly on <a href="https://github.com/Temi-Tade/RivETH" target="_blank" rel="noopener noreferrer">GitHub</a>.'
    }
  ];
  $$renderer.push(`<section>`);
  DocHeader($$renderer, {
    children: ($$renderer2) => {
      $$renderer2.push(`<!---->What is RivETH?`);
    }
  });
  $$renderer.push(`<!----> `);
  DocBody($$renderer, {
    children: ($$renderer2) => {
      $$renderer2.push(`<p><strong>RivETH</strong> is a local, web-based, open-source Ethereum smart contract development
			toolkit featuring the <strong>RivETHScan</strong> block explorer, automated <code>.riveth</code> test scripting, and multi-tab orchestration.</p> `);
      DocSubHead($$renderer2, {
        icon: "ph:sparkle-bold",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->Why RivETH?`);
        }
      });
      $$renderer2.push(`<!----> <p>Traditional smart contract setups often require heavy boilerplate before you can even test a
			single function call. RivETH removes that setup friction so beginners can learn Solidity
			quickly and experienced developers can prototype, deploy, and inspect contracts directly in
			the browser.</p> <p>Instead of rewriting terminal scripts for every call, every compiled function is generated as
			an interactive control in the dashboard, backed by a local Hardhat node and real-time
			explorer.</p> `);
      DocList($$renderer2, { items: FACTS });
      $$renderer2.push(`<!----> <p>Focus on writing solid smart contracts while RivETH handles ABI loading, constructor setup,
			account switching, and transaction inspection.</p> `);
      Info($$renderer2, {
        type: "warning",
        title: "Prototyping vs. Production",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->While RivETH provides a fast workflow for local prototyping and development-level contracts,
			production-grade protocols should also undergo comprehensive testing and auditing with tools
			such as Foundry.`);
        }
      });
      $$renderer2.push(`<!----> `);
      DocNavLinks($$renderer2);
      $$renderer2.push(`<!---->`);
    }
  });
  $$renderer.push(`<!----></section>`);
}

export { _page as default };
//# sourceMappingURL=_page.svelte.js-CoDT-wjC.js.map
