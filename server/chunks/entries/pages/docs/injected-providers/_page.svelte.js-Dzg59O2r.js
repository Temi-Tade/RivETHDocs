import { x as stringify } from '../../../../chunks/index2.js-B2Zh_Heh.js';
import { b as base } from '../../../../chunks/server.js-DFnxmD-j.js';
import '../../../../index.js-B5uGQRgF.js';
import { I as Icon } from '../../../../chunks/Icon.js-CJypGhFx.js';
import { C as CopyButton } from '../../../../chunks/CopyButton.js-C1gcKCYn.js';
import { D as DocHeader, a as DocBody, b as DocSubHead, c as DocNavLinks } from '../../../../chunks/DocSubHead.js-V2Y96aFo.js';
import { D as DocImage } from '../../../../chunks/DocImage.js-_Gu6Sfus.js';
import { I as Info } from '../../../../chunks/Info.js-bD4LTqWd.js';
import '../../../../chunks/context.js-q8DMpIuO.js';
import '../../../../chunks/exports.js-DpEt6EnN.js';
import '../../../../chunks/equality.js-BR0r9mNr.js';
import '../../../../chunks/environment.js-BjCz4nfN.js';
import '../../../../chunks/utils.js-BcDcUdgK.js';
import '../../../../chunks/internal.js-Cmqrsrwz.js';
import '../../../../chunks/routing.js-B6aI5G68.js';
import '../../../../chunks/shared.js-B8sQUDA4.js';
import '../../../../chunks/functions.js-Dv3hB_5I.js';
import '../../../../chunks/index.js-CRjG_sYh.js';
import '../../../../chunks/docsNav.js-B1OGzU4R.js';

function _page($$renderer) {
  const networkConfigText = `Network Name: Hardhat Local
RPC URL: http://127.0.0.1:8545
Chain ID: 31337
Currency Symbol: ETH`;
  $$renderer.push(`<section>`);
  DocHeader($$renderer, {
    children: ($$renderer2) => {
      $$renderer2.push(`<!---->Injected Providers`);
    }
  });
  $$renderer.push(`<!----> `);
  DocBody($$renderer, {
    children: ($$renderer2) => {
      $$renderer2.push(`<p>To test how your contracts behave with real browser signature prompts and gas dialogs, RivETH
			supports <strong>Injected Web3 Providers</strong>—allowing you to seamlessly connect wallets
			such as <strong>MetaMask</strong> or <strong>Frame</strong> alongside your local Hardhat provider.</p> `);
      DocImage($$renderer2, {
        src: `${stringify(base)}/images/injected-provider.png`,
        caption: "Connecting MetaMask to RivETH via an injected provider."
      });
      $$renderer2.push(`<!----> `);
      Info($$renderer2, {
        type: "warning",
        title: "Internet Connection Required for Browser Wallets",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->While core RivETH features work fully offline after installation, browser wallet extensions
			such as MetaMask require connectivity to initialize and prompt signatures.`);
        }
      });
      $$renderer2.push(`<!----> `);
      DocSubHead($$renderer2, {
        icon: "ph:gear-bold",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->1. Configuring Your Wallet`);
        }
      });
      $$renderer2.push(`<!----> <p>Add a custom network in MetaMask or Frame pointing to your running local Hardhat node:</p> <div class="my-5 overflow-hidden rounded-xl border border-slate-200 bg-[#0d1117] dark:border-slate-800"><div class="flex items-center justify-between border-b border-slate-800 bg-[#161b22] px-4 py-2.5"><div class="flex items-center gap-2 text-xs font-medium text-slate-300">`);
      Icon($$renderer2, { icon: "ph:globe-bold", class: "h-4 w-4 text-blue-400" });
      $$renderer2.push(`<!----> <span class="font-mono">Custom Network Settings</span></div> `);
      CopyButton($$renderer2, { textToCopy: networkConfigText, label: "Copy" });
      $$renderer2.push(`<!----></div> <dl class="grid grid-cols-1 gap-3 p-4 font-mono text-xs text-slate-200 sm:grid-cols-2"><div><dt class="text-slate-400">Network Name</dt> <dd class="mt-0.5 font-semibold text-white">Hardhat Local</dd></div> <div><dt class="text-slate-400">RPC URL</dt> <dd class="mt-0.5 font-semibold text-white">http://127.0.0.1:8545</dd></div> <div><dt class="text-slate-400">Chain ID</dt> <dd class="mt-0.5 font-semibold text-white tabular-nums">31337</dd></div> <div><dt class="text-slate-400">Currency Symbol</dt> <dd class="mt-0.5 font-semibold text-white">ETH</dd></div></dl></div> <p>Next, import a pre-funded test account into your wallet by copying one of the private keys
			printed by <code>npx hardhat node</code> into your wallet's <strong>Import Account</strong> panel.</p> `);
      DocSubHead($$renderer2, {
        icon: "ph:plug-bold",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->2. Connecting &amp; Disconnecting`);
        }
      });
      $$renderer2.push(`<!----> <p>Toggle between internal Hardhat accounts and your injected wallet at any time:</p> <ul class="my-4 list-disc space-y-2 pl-6 text-slate-700 dark:text-slate-300"><li><strong>Connect:</strong> Press <kbd>I</kbd> to request a wallet connection. Once approved, your
				browser wallet address becomes the active signer.</li> <li><strong>Disconnect:</strong> Press <kbd>I</kbd> again while connected to switch back to RivETH's
				internal Hardhat accounts.</li></ul> `);
      DocSubHead($$renderer2, {
        icon: "ph:check-circle-bold",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->3. Connection Status`);
        }
      });
      $$renderer2.push(`<!----> <p>Verify your active signer mode from the status indicator next to the <strong>Accounts</strong> dropdown:</p> <ul class="my-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-sm dark:border-slate-800 dark:bg-slate-900/40"><li class="flex items-start gap-3">`);
      Icon($$renderer2, {
        icon: "ph:check-circle-bold",
        class: "mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400"
      });
      $$renderer2.push(`<!----> <span><strong class="text-emerald-700 dark:text-emerald-400">Connected (Green):</strong> Injected Provider is active. Hover the indicator to inspect connected account details.</span></li> <li class="flex items-start gap-3">`);
      Icon($$renderer2, {
        icon: "ph:x-circle-bold",
        class: "mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400"
      });
      $$renderer2.push(`<!----> <span><strong class="text-red-700 dark:text-red-400">Disconnected (Red):</strong> RivETH is using its internal Hardhat development accounts.</span></li></ul> `);
      Info($$renderer2, {
        type: "tip",
        title: "Why Test With Injected Wallets?",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->Testing through MetaMask or Frame verifies gas estimation prompts, user signature approvals,
			and network mismatch handling that automated local signers do not surface.`);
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
//# sourceMappingURL=_page.svelte.js-Dzg59O2r.js.map
