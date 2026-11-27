import { x as stringify, z as ensure_array_like } from '../../../../chunks/index2.js-B2Zh_Heh.js';
import { b as base } from '../../../../chunks/server.js-DFnxmD-j.js';
import '../../../../index.js-B5uGQRgF.js';
import { D as DocHeader, a as DocBody, b as DocSubHead, c as DocNavLinks } from '../../../../chunks/DocSubHead.js-V2Y96aFo.js';
import { D as DocImage } from '../../../../chunks/DocImage.js-_Gu6Sfus.js';
import { D as DocList } from '../../../../chunks/DocList.js-DEJewfpC.js';
import { I as Info } from '../../../../chunks/Info.js-bD4LTqWd.js';
import { e as escape_html } from '../../../../chunks/context.js-q8DMpIuO.js';
import '../../../../chunks/exports.js-DpEt6EnN.js';
import '../../../../chunks/equality.js-BR0r9mNr.js';
import '../../../../chunks/environment.js-BjCz4nfN.js';
import '../../../../chunks/utils.js-BcDcUdgK.js';
import '../../../../chunks/internal.js-Cmqrsrwz.js';
import '../../../../chunks/routing.js-B6aI5G68.js';
import '../../../../chunks/shared.js-B8sQUDA4.js';
import '../../../../chunks/index.js-CRjG_sYh.js';
import '../../../../chunks/docsNav.js-B1OGzU4R.js';
import '../../../../chunks/Icon.js-CJypGhFx.js';
import '../../../../chunks/functions.js-Dv3hB_5I.js';

function _page($$renderer) {
  const CONSTRUCTOR_RULES = [
    {
      header: "Single Constructor Input",
      icon: "ph:textbox-bold",
      details: "Constructors use a <strong>single input field</strong> regardless of how many parameters they accept."
    },
    {
      header: "Comma-Separated Arguments",
      icon: "ph:brackets-curly-bold",
      details: 'Separate multiple constructor arguments with a comma and a space, e.g. <code>"TokenName", "TKN", 18</code>.'
    },
    {
      header: "Strings, Bytes & Addresses in Constructors",
      icon: "ph:quotes-bold",
      details: 'Wrap strings, bytes, and addresses in double quotes inside the constructor field, e.g. <code>"0x123..."</code>.'
    },
    {
      header: "Arrays",
      icon: "ph:brackets-square-bold",
      details: 'Use square brackets with comma-separated elements, e.g. <code>["0xAbc","0xDef"]</code>.'
    }
  ];
  const SHORTCUTS = [
    { key: "L", action: "Load compiled contract ABI & bytecode" },
    { key: "D", action: "Deploy the loaded contract" },
    { key: "C", action: "Launch the ETH / Wei unit converter" },
    { key: "A", action: "Switch active Hardhat account" },
    { key: "M", action: "Open the RivETH main menu" },
    { key: "E", action: "Launch RivETHScan local block explorer" },
    {
      key: "I",
      action: "Connect or disconnect Injected Web3 Provider"
    }
  ];
  $$renderer.push(`<section>`);
  DocHeader($$renderer, {
    children: ($$renderer2) => {
      $$renderer2.push(`<!---->Interacting with a Contract`);
    }
  });
  $$renderer.push(`<!----> `);
  DocBody($$renderer, {
    children: ($$renderer2) => {
      $$renderer2.push(`<p>RivETH generates a live interaction interface directly from your compiled ABI—adapting
			automatically between contract deployment and post-deployment function calls.</p> `);
      DocSubHead($$renderer2, {
        icon: "ph:upload-simple-bold",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->1. Loading the Contract`);
        }
      });
      $$renderer2.push(`<!----> <p>Enter your <strong>Contract Name</strong> and click <strong>Load</strong> (or press <kbd>L</kbd>). RivETH fetches the ABI and bytecode from <code>artifacts/</code>. Whenever you
			edit and recompile a contract, click <strong>Load</strong> again to pull the latest build.</p> `);
      DocImage($$renderer2, {
        src: `${stringify(base)}/images/riveth-load-contract.png`,
        caption: "Load the compiled contract into the RivETH UI."
      });
      $$renderer2.push(`<!----> `);
      DocSubHead($$renderer2, {
        icon: "ph:rocket-bold",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->2. Deployment &amp; Constructor Parameters`);
        }
      });
      $$renderer2.push(`<!----> <p>If your contract defines a constructor, RivETH enables the constructor argument field prior to
			deployment:</p> `);
      DocImage($$renderer2, {
        src: `${stringify(base)}/images/riveth-pass-constructor.png`,
        caption: "Pass constructor arguments before clicking Deploy."
      });
      $$renderer2.push(`<!----> `);
      DocList($$renderer2, { items: CONSTRUCTOR_RULES });
      $$renderer2.push(`<!----> `);
      Info($$renderer2, {
        type: "info",
        title: "No Constructor Parameters",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->If your contract has no constructor or accepts zero arguments, the constructor input field is
			disabled automatically.`);
        }
      });
      $$renderer2.push(`<!----> `);
      DocSubHead($$renderer2, {
        icon: "ph:sliders-bold",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->3. Calling Contract Functions`);
        }
      });
      $$renderer2.push(`<!----> <p>Once deployed, RivETH renders a button and dedicated parameter inputs for every function in
			your contract. Function inputs are color-coded by Solidity state mutability:</p> `);
      DocImage($$renderer2, {
        src: `${stringify(base)}/images/riveth-tx-buttons.png`,
        caption: "Color-coded function buttons (left) and live transaction output logs (right)."
      });
      $$renderer2.push(`<!----> <ul class="my-4 space-y-2.5 rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-sm dark:border-slate-800 dark:bg-slate-900/40"><li class="flex items-center gap-3"><span class="h-3 w-3 shrink-0 rounded-sm bg-blue-500"></span> <span><strong class="text-blue-600 dark:text-blue-400">Blue Buttons:</strong> Non-payable <code>view</code> or <code>pure</code> functions (read state, zero gas).</span></li> <li class="flex items-center gap-3"><span class="h-3 w-3 shrink-0 rounded-sm bg-amber-500"></span> <span><strong class="text-amber-600 dark:text-amber-400">Orange Buttons:</strong> State-changing
					functions (write state, consumes gas).</span></li> <li class="flex items-center gap-3"><span class="h-3 w-3 shrink-0 rounded-sm bg-red-500"></span> <span><strong class="text-red-600 dark:text-red-400">Red Buttons:</strong> <code>payable</code> functions — use the <strong>Value</strong> field to attach ETH.</span></li></ul> `);
      Info($$renderer2, {
        type: "tip",
        title: "v1.6.0+ Parameter Input Improvement",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->As of RivETH <strong>v1.6.0</strong>, individual function parameter inputs no longer require
			wrapping strings, addresses, or bytes in double quotes before calling transactions.`);
        }
      });
      $$renderer2.push(`<!----> `);
      DocSubHead($$renderer2, {
        icon: "ph:users-bold",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->4. Account Selection`);
        }
      });
      $$renderer2.push(`<!----> <p>Select any of the 20 pre-funded Hardhat accounts from the <strong>Accounts</strong> dropdown.
			RivETH tracks each address and live ETH balance so you can switch <code>msg.sender</code> signers instantaneously when testing role-based permissions.</p> `);
      DocImage($$renderer2, {
        src: `${stringify(base)}/images/riveth-default-accounts.png`,
        caption: "Default Hardhat test accounts in the RivETH dropdown."
      });
      $$renderer2.push(`<!----> `);
      Info($$renderer2, {
        type: "caution",
        title: "Publicly Known Test Keys",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->Default Hardhat accounts and their private keys are publicly documented. Never send real funds
			to these addresses on Ethereum Mainnet or public networks.`);
        }
      });
      $$renderer2.push(`<!----> `);
      DocSubHead($$renderer2, {
        icon: "ph:keyboard-bold",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->5. Keyboard Shortcuts`);
        }
      });
      $$renderer2.push(`<!----> <p>Navigate the dashboard rapidly without leaving your keyboard:</p> <div class="my-4 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800"><table class="w-full text-left text-sm"><thead class="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"><tr><th class="px-4 py-2.5">Shortcut</th><th class="px-4 py-2.5">Action</th></tr></thead><tbody class="divide-y divide-slate-200 dark:divide-slate-800"><!--[-->`);
      const each_array = ensure_array_like(SHORTCUTS);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let sc = each_array[$$index];
        $$renderer2.push(`<tr class="bg-white dark:bg-[#0b101b]"><td class="px-4 py-2.5"><kbd>${escape_html(sc.key)}</kbd></td><td class="px-4 py-2.5 text-slate-700 dark:text-slate-300">${escape_html(sc.action)}</td></tr>`);
      }
      $$renderer2.push(`<!--]--></tbody></table></div> `);
      DocNavLinks($$renderer2);
      $$renderer2.push(`<!---->`);
    }
  });
  $$renderer.push(`<!----></section>`);
}

export { _page as default };
//# sourceMappingURL=_page.svelte.js-B5PNPxF3.js.map
