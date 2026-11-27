import { w as attr } from '../../../../chunks/index2.js-B2Zh_Heh.js';
import { r as resolve } from '../../../../chunks/Icon.js-CJypGhFx.js';
import { C as CodeSnippet } from '../../../../chunks/CodeSnippet.js-BiqYE5Jx.js';
import { D as DocHeader, a as DocBody, b as DocSubHead, c as DocNavLinks } from '../../../../chunks/DocSubHead.js-V2Y96aFo.js';
import '../../../../chunks/context.js-q8DMpIuO.js';
import '../../../../chunks/exports.js-DpEt6EnN.js';
import '../../../../chunks/equality.js-BR0r9mNr.js';
import '../../../../chunks/server.js-DFnxmD-j.js';
import '../../../../chunks/routing.js-B6aI5G68.js';
import '../../../../index.js-B5uGQRgF.js';
import '../../../../chunks/environment.js-BjCz4nfN.js';
import '../../../../chunks/utils.js-BcDcUdgK.js';
import '../../../../chunks/internal.js-Cmqrsrwz.js';
import '../../../../chunks/shared.js-B8sQUDA4.js';
import '../../../../chunks/functions.js-Dv3hB_5I.js';
import '../../../../chunks/index.js-CRjG_sYh.js';
import '../../../../chunks/docsNav.js-B1OGzU4R.js';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const counterCode = `// Tab 1: Deploy Counter first
contract Counter {
    uint256 public count;

    function increment() external {
        count++;
    }
}`;
    const callerCode = `// Tab 2: Pass the deployed Counter address to callIncrement()
import { Counter } from "./Counter.sol";

contract Caller {
    function callIncrement(address _counter) external {
        Counter(_counter).increment();
    }
}`;
    $$renderer2.push(`<section>`);
    DocHeader($$renderer2, {
      children: ($$renderer3) => {
        $$renderer3.push(`<!---->Cross-Contract Calls`);
      }
    });
    $$renderer2.push(`<!----> `);
    DocBody($$renderer2, {
      children: ($$renderer3) => {
        DocSubHead($$renderer3, {
          icon: "ph:browsers-bold",
          children: ($$renderer4) => {
            $$renderer4.push(`<!---->Multi-Tab Orchestration`);
          }
        });
        $$renderer3.push(`<!----> <p>RivETH supports complex multi-contract architectures—such as proxies, DEXs, lending pools, and
			DAO governance—through <strong>Multi-Tab Orchestration</strong>.</p> <ol class="my-4 list-decimal space-y-2 pl-6 text-slate-700 dark:text-slate-300"><li>Open a dedicated browser tab for each smart contract you are testing.</li> <li>Each tab operates as an independent dashboard for its loaded contract.</li> <li>Because every tab connects to the same local Hardhat RPC (<code>127.0.0.1:8545</code>),
				contracts can call each other on-chain without interference.</li></ol> `);
        DocSubHead($$renderer3, {
          icon: "ph:git-merge-bold",
          children: ($$renderer4) => {
            $$renderer4.push(`<!---->Example: Interactive Cross-Contract Testing`);
          }
        });
        $$renderer3.push(`<!----> <p>Deploy <code>Counter</code> in Tab 1, copy its deployed contract address from the RivETH UI,
			and pass it into <code>Caller.callIncrement</code> in Tab 2. See the <a${attr("href", resolve("/docs/interacting"))}>Interacting guide</a> for parameter formatting details.</p> `);
        CodeSnippet($$renderer3, { title: "Counter.sol", code: counterCode });
        $$renderer3.push(`<!----> `);
        CodeSnippet($$renderer3, { title: "Caller.sol", code: callerCode });
        $$renderer3.push(`<!----> <p>Calling <code>callIncrement</code> increments <code>count</code> inside the <code>Counter</code> contract in real time. Switch back to Tab 1 and click <code>count</code> to verify the updated state.</p> `);
        DocNavLinks($$renderer3);
        $$renderer3.push(`<!---->`);
      }
    });
    $$renderer2.push(`<!----></section>`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte.js-DWay6-eZ.js.map
