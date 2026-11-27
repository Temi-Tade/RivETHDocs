import { D as DocHeader, a as DocBody, b as DocSubHead, c as DocNavLinks } from '../../../../chunks/DocSubHead.js-V2Y96aFo.js';
import { D as DocList } from '../../../../chunks/DocList.js-DEJewfpC.js';
import { I as Info } from '../../../../chunks/Info.js-bD4LTqWd.js';
import '../../../../chunks/context.js-q8DMpIuO.js';
import '../../../../chunks/index.js-CRjG_sYh.js';
import '../../../../chunks/equality.js-BR0r9mNr.js';
import '../../../../index.js-B5uGQRgF.js';
import '../../../../chunks/environment.js-BjCz4nfN.js';
import '../../../../chunks/server.js-DFnxmD-j.js';
import '../../../../chunks/exports.js-DpEt6EnN.js';
import '../../../../chunks/utils.js-BcDcUdgK.js';
import '../../../../chunks/internal.js-Cmqrsrwz.js';
import '../../../../chunks/index2.js-B2Zh_Heh.js';
import '../../../../chunks/routing.js-B6aI5G68.js';
import '../../../../chunks/shared.js-B8sQUDA4.js';
import '../../../../chunks/docsNav.js-B1OGzU4R.js';
import '../../../../chunks/Icon.js-CJypGhFx.js';
import '../../../../chunks/functions.js-Dv3hB_5I.js';

function _page($$renderer) {
  const OTHER_TIPS = [
    {
      header: "The 'Load' Refresh",
      icon: "ph:arrows-clockwise-bold",
      details: "After updating and compiling your contract, click <strong>Load</strong> (or press <kbd>L</kbd>) in RivETH to pull the new ABI and bytecode without reloading the browser tab or restarting the node."
    },
    {
      header: "Persistent Node Session",
      icon: "ph:terminal-window-bold",
      details: "RivETH stays connected to your local Hardhat node as long as the terminal running <code>npx hardhat node</code> remains active."
    }
  ];
  $$renderer.push(`<section>`);
  DocHeader($$renderer, {
    children: ($$renderer2) => {
      $$renderer2.push(`<!---->Redeploying a Contract`);
    }
  });
  $$renderer.push(`<!----> `);
  DocBody($$renderer, {
    children: ($$renderer2) => {
      DocSubHead($$renderer2, {
        icon: "ph:lightning-bold",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->Rapid Redeployment Loop`);
        }
      });
      $$renderer2.push(`<!----> <p>Need to fix a bug in your Solidity logic? Rather than refreshing the browser and re-entering
			everything from scratch, RivETH supports an instant fix-to-test loop.</p> `);
      Info($$renderer2, {
        type: "info",
        title: "The Redeployment Loop",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->Edit your contract in VS Code → compile with <code>./compile [FileName]</code> or <code>make [FileName]</code> → click <strong>Load</strong> in RivETH → click <strong>Deploy</strong>.`);
        }
      });
      $$renderer2.push(`<!----> <p>Clicking <strong>Load</strong> fetches the latest artifacts from <code>artifacts/</code> and rebuilds
			the function interface in place.</p> `);
      Info($$renderer2, {
        type: "warning",
        title: "Live Server Auto-Reload Setting",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->By default, VS Code's Live Server refreshes the browser whenever any file is saved. RivETH
			disables auto-reload for <code>.sol</code> files in <code>.vscode/settings.json</code> so saving
			Solidity code does not interrupt your active session. Keep this setting intact for the rapid redeployment
			workflow.`);
        }
      });
      $$renderer2.push(`<!----> `);
      DocSubHead($$renderer2, {
        icon: "ph:lightbulb-bold",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->Pro Tips`);
        }
      });
      $$renderer2.push(`<!----> `);
      DocList($$renderer2, { items: OTHER_TIPS });
      $$renderer2.push(`<!----> `);
      DocNavLinks($$renderer2);
      $$renderer2.push(`<!---->`);
    }
  });
  $$renderer.push(`<!----></section>`);
}

export { _page as default };
//# sourceMappingURL=_page.svelte.js-CGrPeAU2.js.map
