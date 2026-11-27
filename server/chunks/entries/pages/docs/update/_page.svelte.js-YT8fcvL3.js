import { C as CodeSnippet } from '../../../../chunks/CodeSnippet.js-BiqYE5Jx.js';
import { D as DocHeader, a as DocBody, b as DocSubHead, c as DocNavLinks } from '../../../../chunks/DocSubHead.js-V2Y96aFo.js';
import { I as Info } from '../../../../chunks/Info.js-bD4LTqWd.js';
import '../../../../chunks/index2.js-B2Zh_Heh.js';
import '../../../../chunks/context.js-q8DMpIuO.js';
import '../../../../chunks/exports.js-DpEt6EnN.js';
import '../../../../chunks/equality.js-BR0r9mNr.js';
import '../../../../chunks/Icon.js-CJypGhFx.js';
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

function _page($$renderer) {
  const updateCommand = `# Using Make shortcut
make update

# Or run the update script directly
./UpdateRivETH`;
  $$renderer.push(`<section>`);
  DocHeader($$renderer, {
    children: ($$renderer2) => {
      $$renderer2.push(`<!---->Updating RivETH`);
    }
  });
  $$renderer.push(`<!----> `);
  DocBody($$renderer, {
    children: ($$renderer2) => {
      $$renderer2.push(`<p>RivETH receives frequent updates, new features (such as <strong>RivETHScan</strong>, <strong>Injected Providers</strong>, and <strong><code>.riveth</code> Workflows</strong>), and
			Solidity toolchain patches. Keeping your local workspace synced takes one command.</p> `);
      Info($$renderer2, {
        type: "warning",
        title: "Internet Connection Required",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->You must be online to check for and download updates from the official RivETH GitHub
			repository.`);
        }
      });
      $$renderer2.push(`<!----> `);
      DocSubHead($$renderer2, {
        icon: "ph:terminal-window-bold",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->1. Run the Update Command`);
        }
      });
      $$renderer2.push(`<!----> <p>Open your terminal inside your local <code>RivETH</code> directory and run either command:</p> `);
      CodeSnippet($$renderer2, { title: "Terminal — Update RivETH", code: updateCommand });
      $$renderer2.push(`<!----> `);
      DocSubHead($$renderer2, {
        icon: "ph:arrows-clockwise-bold",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->2. What Happens During an Update`);
        }
      });
      $$renderer2.push(`<!----> <ul class="my-4 list-disc space-y-2 pl-6 text-slate-700 dark:text-slate-300"><li><strong>Version Check:</strong> Compares your local installation against the latest release on
				GitHub.</li> <li><strong>Fetch &amp; Pull:</strong> Downloads updated UI assets, explorer updates, and script improvements.</li> <li><strong>Dependency Sync:</strong> Ensures compatibility with updated Solidity compiler (<code>solc</code>) and Hardhat versions.</li></ul> `);
      DocSubHead($$renderer2, {
        icon: "ph:check-circle-bold",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->3. Post-Update Workflow`);
        }
      });
      $$renderer2.push(`<!----> <p>Once the update finishes, simply refresh your Live Server browser tab to start using the
			latest version (currently <strong>v1.7.4</strong>).</p> `);
      Info($$renderer2, {
        type: "info",
        title: "Check Release Notes",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->Review the <a href="https://github.com/Temi-Tade/RivETH/releases" target="_blank" rel="noopener noreferrer">GitHub Releases</a> after updating to see new keyboard shortcuts, workflow additions, and UI improvements.`);
        }
      });
      $$renderer2.push(`<!----> `);
      DocSubHead($$renderer2, {
        icon: "ph:git-pull-request-bold",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->Contributing`);
        }
      });
      $$renderer2.push(`<!----> <p>Contributions are welcome! To contribute to RivETH:</p> <ol class="my-4 list-decimal space-y-1.5 pl-6 text-slate-700 dark:text-slate-300"><li><strong>Fork</strong> the <a href="https://github.com/Temi-Tade/RivETH" target="_blank" rel="noopener noreferrer">RivETH repository</a> and clone your fork locally.</li> <li><strong>Open an Issue</strong> detailing the feature, fix, or enhancement.</li> <li><strong>Create a branch</strong> and commit your changes.</li> <li><strong>Open a Pull Request</strong> referencing your issue for review.</li></ol> `);
      DocNavLinks($$renderer2);
      $$renderer2.push(`<!---->`);
    }
  });
  $$renderer.push(`<!----></section>`);
}

export { _page as default };
//# sourceMappingURL=_page.svelte.js-YT8fcvL3.js.map
