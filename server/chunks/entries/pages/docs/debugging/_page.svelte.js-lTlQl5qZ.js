import { z as ensure_array_like, x as stringify } from '../../../../chunks/index2.js-B2Zh_Heh.js';
import { b as base } from '../../../../chunks/server.js-DFnxmD-j.js';
import '../../../../index.js-B5uGQRgF.js';
import { C as CodeSnippet } from '../../../../chunks/CodeSnippet.js-BiqYE5Jx.js';
import { D as DocHeader, a as DocBody, b as DocSubHead, c as DocNavLinks } from '../../../../chunks/DocSubHead.js-V2Y96aFo.js';
import { D as DocImage } from '../../../../chunks/DocImage.js-_Gu6Sfus.js';
import { I as Info } from '../../../../chunks/Info.js-bD4LTqWd.js';
import { e as escape_html } from '../../../../chunks/context.js-q8DMpIuO.js';
import '../../../../chunks/exports.js-DpEt6EnN.js';
import '../../../../chunks/equality.js-BR0r9mNr.js';
import '../../../../chunks/environment.js-BjCz4nfN.js';
import '../../../../chunks/utils.js-BcDcUdgK.js';
import '../../../../chunks/internal.js-Cmqrsrwz.js';
import '../../../../chunks/routing.js-B6aI5G68.js';
import '../../../../chunks/shared.js-B8sQUDA4.js';
import '../../../../chunks/Icon.js-CJypGhFx.js';
import '../../../../chunks/functions.js-Dv3hB_5I.js';
import '../../../../chunks/index.js-CRjG_sYh.js';
import '../../../../chunks/docsNav.js-B1OGzU4R.js';

function _page($$renderer) {
  const accessCode = `// Tab 1: Deploy as the first signer (0xf39F...2266)
contract Protected {
    address public owner;

    constructor() {
        owner = msg.sender;
    }

    function secureAction() external {
        // Reverts if called by a different signer (e.g. 0x7099...79C8)
        require(msg.sender == owner, "Caller is not owner");
    }
}`;
  const RPC_METHODS = [
    {
      method: "eth_call",
      trigger: "Triggered by blue read-only (view / pure) buttons"
    },
    {
      method: "eth_sendTransaction",
      trigger: "Triggered by orange and red state-changing buttons"
    },
    {
      method: "eth_getBalance",
      trigger: "Triggered when switching or refreshing accounts"
    }
  ];
  $$renderer.push(`<section>`);
  DocHeader($$renderer, {
    children: ($$renderer2) => {
      $$renderer2.push(`<!---->Debugging with Hardhat`);
    }
  });
  $$renderer.push(`<!----> `);
  DocBody($$renderer, {
    children: ($$renderer2) => {
      $$renderer2.push(`<p>While RivETH provides the interactive browser UI, the terminal running your local Hardhat node
			is your primary source of truth. Whenever a transaction reverts, the terminal prints the full <strong>stack trace</strong> and exact <strong>revert reason</strong>.</p> `);
      DocImage($$renderer2, {
        src: `${stringify(base)}/images/riveth-node-logs.png`,
        caption: "Hardhat terminal logs showing a 'Caller is not owner' revert."
      });
      $$renderer2.push(`<!----> `);
      DocSubHead($$renderer2, {
        icon: "ph:shield-check-bold",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->Access-Based Debugging`);
        }
      });
      $$renderer2.push(`<!----> <p>Permission checks are one of the most common causes of transaction reverts. When testing
			multi-role contracts (such as those using <code>Ownable</code>), switching signers in RivETH
			and watching the Hardhat logs exposes identity mismatches immediately.</p> `);
      CodeSnippet($$renderer2, { title: "AccessControl.sol", code: accessCode });
      $$renderer2.push(`<!----> <p>Each transaction initiated in RivETH prints a detailed trace in the node terminal:</p> <ul class="my-4 list-disc space-y-2 pl-6 text-slate-700 dark:text-slate-300"><li><strong>Transaction Hash:</strong> The unique identifier for the mined or reverted call.</li> <li><strong>From / To:</strong> The active <code>msg.sender</code> signer and target contract address.</li> <li><strong>Revert Reason:</strong> String messages such as <code>"Caller is not owner"</code>,
				custom Solidity errors, or failing <code>assert</code> conditions.</li></ul> `);
      Info($$renderer2, {
        type: "warning",
        title: "Gas Estimation Failures",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->If a transaction fails during <em>Gas Estimation</em>, RivETH blocks the broadcast before it
			reaches the chain. In that case, your terminal logs an <code>eth_estimateGas</code> error rather
			than a mined transaction trace—inspect your function parameters and active signer to see why the
			EVM expects a revert.`);
        }
      });
      $$renderer2.push(`<!----> `);
      DocSubHead($$renderer2, {
        icon: "ph:plugs-connected-bold",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->The JSON-RPC Handshake`);
        }
      });
      $$renderer2.push(`<!----> <p>Every interaction in the RivETH dashboard maps directly to a JSON-RPC request in your local
			Hardhat terminal:</p> <div class="my-4 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800"><table class="w-full text-left text-sm"><thead class="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"><tr><th class="px-4 py-2.5">RPC Method</th><th class="px-4 py-2.5">RivETH Trigger</th></tr></thead><tbody class="divide-y divide-slate-200 dark:divide-slate-800"><!--[-->`);
      const each_array = ensure_array_like(RPC_METHODS);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let item = each_array[$$index];
        $$renderer2.push(`<tr class="bg-white dark:bg-[#0b101b]"><td class="px-4 py-2.5 font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">${escape_html(item.method)}</td><td class="px-4 py-2.5 text-slate-700 dark:text-slate-300">${escape_html(item.trigger)}</td></tr>`);
      }
      $$renderer2.push(`<!--]--></tbody></table></div> `);
      DocNavLinks($$renderer2);
      $$renderer2.push(`<!---->`);
    }
  });
  $$renderer.push(`<!----></section>`);
}

export { _page as default };
//# sourceMappingURL=_page.svelte.js-lTlQl5qZ.js.map
