import { z as ensure_array_like, w as attr } from '../../../../chunks/index2.js-B2Zh_Heh.js';
import { r as resolve, I as Icon } from '../../../../chunks/Icon.js-CJypGhFx.js';
import { D as DocHeader, a as DocBody, b as DocSubHead, c as DocNavLinks } from '../../../../chunks/DocSubHead.js-V2Y96aFo.js';
import { e as escape_html } from '../../../../chunks/context.js-q8DMpIuO.js';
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
    const OTHER_FEATURES = [
      {
        header: "Redeploying a Contract",
        icon: "ph:arrows-clockwise-bold",
        href: resolve("/docs/redeployment"),
        details: "Refresh compiled ABIs and bytecode in place with a rapid fix-to-test loop."
      },
      {
        header: "Debugging with Hardhat",
        icon: "ph:bug-bold",
        href: resolve("/docs/debugging"),
        details: "Inspect revert reasons, stack traces, and raw JSON-RPC calls in your node logs."
      },
      {
        header: "Multi-Tab Orchestration",
        icon: "ph:git-merge-bold",
        href: resolve("/docs/cross-contract-calls"),
        details: "Test cross-contract interactions across independent browser tabs sharing one RPC."
      },
      {
        header: "RivETHScan Block Explorer",
        icon: "ph:magnifying-glass-bold",
        href: resolve("/docs/rivethscan"),
        details: "Watch blocks live in a dedicated explorer tab and decode transaction calldata."
      },
      {
        header: "Automated .riveth Workflows",
        icon: "ph:flow-arrow-bold",
        href: resolve("/docs/workflows"),
        details: "Script repeatable multi-step deployment and test sequences with .riveth files."
      },
      {
        header: "Injected Providers (Browser Wallets)",
        icon: "ph:wallet-bold",
        href: resolve("/docs/injected-providers"),
        details: "Connect MetaMask, Frame, or browser wallets to test real signature prompts."
      }
    ];
    $$renderer2.push(`<section>`);
    DocHeader($$renderer2, {
      children: ($$renderer3) => {
        $$renderer3.push(`<!---->Other Features`);
      }
    });
    $$renderer2.push(`<!----> `);
    DocBody($$renderer2, {
      children: ($$renderer3) => {
        $$renderer3.push(`<p>Beyond single-contract deployment, RivETH includes built-in workflows for rapid iteration,
			multi-tab orchestration, block exploration, automated scripting, and browser wallet testing.</p> <p>The following guides focus on how each RivETH tool fits into your Solidity workflow and assume
			basic familiarity with smart contract concepts.</p> `);
        DocSubHead($$renderer3, {
          icon: "ph:squares-four-bold",
          children: ($$renderer4) => {
            $$renderer4.push(`<!---->Feature Guides`);
          }
        });
        $$renderer3.push(`<!----> <div class="my-5 grid grid-cols-1 gap-3 sm:grid-cols-2"><!--[-->`);
        const each_array = ensure_array_like(OTHER_FEATURES);
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let feat = each_array[$$index];
          $$renderer3.push(`<a${attr("href", feat.href)} class="group flex items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-4 no-underline transition-colors duration-150 hover:border-blue-300 hover:bg-blue-50/40 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-blue-800 dark:hover:bg-blue-950/30"><span class="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-blue-400">`);
          Icon($$renderer3, { icon: feat.icon, class: "h-4.5 w-4.5" });
          $$renderer3.push(`<!----></span> <div class="min-w-0 flex-1"><div class="flex items-center justify-between gap-2"><h3 class="text-sm font-semibold text-slate-900 dark:text-white">${escape_html(feat.header)}</h3> `);
          Icon($$renderer3, {
            icon: "ph:arrow-right-bold",
            class: "h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-blue-600 dark:text-slate-500 dark:group-hover:text-blue-400"
          });
          $$renderer3.push(`<!----></div> <p class="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">${escape_html(feat.details)}</p></div></a>`);
        }
        $$renderer3.push(`<!--]--></div> `);
        DocNavLinks($$renderer3);
        $$renderer3.push(`<!---->`);
      }
    });
    $$renderer2.push(`<!----></section>`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte.js-DMuakMtr.js.map
