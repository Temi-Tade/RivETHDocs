import { C as CodeSnippet } from '../../../../chunks/CodeSnippet.js-BiqYE5Jx.js';
import { D as DocHeader, a as DocBody, b as DocSubHead, c as DocNavLinks } from '../../../../chunks/DocSubHead.js-V2Y96aFo.js';
import { D as DocList } from '../../../../chunks/DocList.js-DEJewfpC.js';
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
  const COMPILATION_STEPS = [
    {
      header: "Shell Script",
      icon: "ph:terminal-bold",
      details: "Run <code>./compile [FILE_NAME]</code> (omit the <code>.sol</code> extension) to invoke <code>solc</code> and generate artifacts."
    },
    {
      header: "Make Shortcut",
      icon: "ph:lightning-bold",
      details: "Alternatively run <code>make [FILE_NAME]</code> (omit <code>.sol</code>) for the exact same compilation pipeline."
    },
    {
      header: "Automatic Artifacts",
      icon: "ph:folder-open-bold",
      details: "The compiler writes <code>.abi</code> and <code>.bin</code> files into <code>artifacts/</code>. Do not manually edit or write files in this directory."
    }
  ];
  const compileCode = `# Method 1: Using the compile script (omit .sol)
./compile MyContract

# Method 2: Using the Makefile shortcut (omit .sol)
make MyContract`;
  $$renderer.push(`<section>`);
  DocHeader($$renderer, {
    children: ($$renderer2) => {
      $$renderer2.push(`<!---->Writing &amp; Compiling`);
    }
  });
  $$renderer.push(`<!----> `);
  DocBody($$renderer, {
    children: ($$renderer2) => {
      $$renderer2.push(`<p>RivETH follows a strict naming convention so the browser UI can automatically locate and load
			your contract's ABI and bytecode from the local workspace.</p> `);
      DocSubHead($$renderer2, {
        icon: "ph:file-code-bold",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->1. Writing Your Contract`);
        }
      });
      $$renderer2.push(`<!----> <p>Save your Solidity source files inside the <code>contracts/</code> directory. Sample contracts are
			included there for testing and learning.</p> `);
      Info($$renderer2, {
        type: "warning",
        title: "Filename & Contract Name Must Match",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->Your file name should match the primary contract name inside it. For example, <code>MyContract.sol</code> should define <code>contract MyContract { ... }</code>.`);
        }
      });
      $$renderer2.push(`<!----> `);
      Info($$renderer2, {
        type: "caution",
        title: "Sample Contracts",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->The pre-written Solidity contracts in <code>contracts/</code> are for testing and learning only.
			They are unaudited and must not be used in production.`);
        }
      });
      $$renderer2.push(`<!----> `);
      DocSubHead($$renderer2, {
        icon: "ph:hammer-bold",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->2. Compiling Contracts`);
        }
      });
      $$renderer2.push(`<!----> <p>In a <strong>separate terminal window</strong> inside your project directory (while your
			Hardhat node keeps running), compile your contract without including the <code>.sol</code> extension:</p> `);
      CodeSnippet($$renderer2, { code: compileCode, title: "Terminal — Compile Contract" });
      $$renderer2.push(`<!----> `);
      DocList($$renderer2, { items: COMPILATION_STEPS });
      $$renderer2.push(`<!----> `);
      DocSubHead($$renderer2, {
        icon: "ph:check-circle-bold",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->3. Verifying Artifacts`);
        }
      });
      $$renderer2.push(`<!----> <p>After compiling, open the <code>artifacts/</code> folder to confirm <code>.abi</code> and <code>.bin</code> files matching your contract name were generated. RivETH reads these files directly
			when you load a contract in the UI.</p> `);
      DocNavLinks($$renderer2);
      $$renderer2.push(`<!---->`);
    }
  });
  $$renderer.push(`<!----></section>`);
}

export { _page as default };
//# sourceMappingURL=_page.svelte.js-DEEkEikZ.js.map
