import { x as stringify } from '../../../../chunks/index2.js-B2Zh_Heh.js';
import { b as base } from '../../../../chunks/server.js-DFnxmD-j.js';
import '../../../../index.js-B5uGQRgF.js';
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
import '../../../../chunks/index.js-CRjG_sYh.js';
import '../../../../chunks/docsNav.js-B1OGzU4R.js';
import '../../../../chunks/Icon.js-CJypGhFx.js';
import '../../../../chunks/functions.js-Dv3hB_5I.js';

function _page($$renderer) {
  $$renderer.push(`<section>`);
  DocHeader($$renderer, {
    children: ($$renderer2) => {
      $$renderer2.push(`<!---->RivETHScan Block Explorer`);
    }
  });
  $$renderer.push(`<!----> `);
  DocBody($$renderer, {
    children: ($$renderer2) => {
      $$renderer2.push(`<p><strong>RivETHScan</strong> is the built-in local block explorer included with RivETH. It provides
			a real-time visual record of every block and transaction mined on your local Hardhat node, complementing
			the raw traces in your terminal.</p> `);
      DocImage($$renderer2, {
        src: `${stringify(base)}/images/rivethscan-empty.png`,
        caption: "RivETHScan initial state listening for local Hardhat transactions."
      });
      $$renderer2.push(`<!----> `);
      DocSubHead($$renderer2, {
        icon: "ph:rocket-launch-bold",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->1. Launching the Explorer`);
        }
      });
      $$renderer2.push(`<!----> <p>Open RivETHScan in a separate tab at any time without interrupting your contract session:</p> <ul class="my-4 list-disc space-y-2 pl-6 text-slate-700 dark:text-slate-300"><li><strong>Via the Main Menu:</strong> Click the <strong>RivETH Logo</strong> in the navigation
				bar (or press <kbd>M</kbd>), then select <strong>Launch Explorer</strong>.</li> <li><strong>Keyboard Shortcut:</strong> Press <kbd>E</kbd> while the RivETH dashboard window is focused.</li></ul> `);
      DocSubHead($$renderer2, {
        icon: "ph:pulse-bold",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->2. Real-Time Monitoring`);
        }
      });
      $$renderer2.push(`<!----> <p>RivETHScan runs as a live passive listener synced with your local node. For every mined
			transaction:</p> <ul class="my-4 list-disc space-y-2 pl-6 text-slate-700 dark:text-slate-300"><li>New blocks appear immediately at the top of the explorer feed.</li> <li><strong>Block Number</strong>, <strong>Timestamp</strong>, and unique <strong>Block Hash</strong> are captured automatically.</li> <li>The <strong>Transactions</strong> column tracks interactions and deployed contracts included in
				each block.</li></ul> `);
      DocImage($$renderer2, {
        src: `${stringify(base)}/images/rivethscan.png`,
        caption: "Live block and transaction feed inside RivETHScan."
      });
      $$renderer2.push(`<!----> `);
      DocSubHead($$renderer2, {
        icon: "ph:code-bold",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->3. Decoding Calldata`);
        }
      });
      $$renderer2.push(`<!----> <p>Click any transaction and scroll to the <strong>data</strong> row to <strong>Decode</strong> its raw calldata. RivETHScan resolves the exact function signature and human-readable arguments
			passed to the contract, making it straightforward to verify complex multi-argument calls.</p> `);
      Info($$renderer2, {
        type: "info",
        title: "Current Explorer Scope (v1.7.4)",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->Introduced in v1.4.0 and visually refreshed in v1.7.3, RivETHScan focuses on real-time block
			monitoring, deployed contract inspection, and calldata decoding. Event decoding and internal
			call traces are planned for future releases.`);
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
//# sourceMappingURL=_page.svelte.js-UzRQSTe3.js.map
