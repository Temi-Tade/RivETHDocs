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
  const workflowExample = `RivETH => workflow<=

Run deploy =>
function: _
params: "My Token", "MTK"
<=

Run Mint =>
function: mintTokens
params: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266, 200
caller:
value:
<=

Run ApproveSpender =>
function: approve
params: 0x70997970C51812dc3A010C7d01b50e0d17dc79C8, 100
caller: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
value:
<=

Run CheckBalance =>
function: balanceOf
params: 0x70997970C51812dc3A010C7d01b50e0d17dc79C8
caller:
value:
<=`;
  const DIRECTIVES = [
    {
      header: "RivETH => workflow<=",
      icon: "ph:play-bold",
      details: "Header declaration required at the top of every <code>.riveth</code> script file."
    },
    {
      header: "Run <StepName> => ... <=",
      icon: "ph:steps-bold",
      details: "Defines a named execution step. Use <code>Run deploy</code> with <code>function: _</code> to pass constructor parameters."
    },
    {
      header: "function: & params:",
      icon: "ph:function-bold",
      details: "Specifies the contract function name (or <code>_</code> for deployment) and comma-separated arguments."
    },
    {
      header: "caller: & value:",
      icon: "ph:user-switch-bold",
      details: "Optionally override the <code>msg.sender</code> Hardhat account address and ETH value attached to the step. Leave blank to use defaults."
    }
  ];
  $$renderer.push(`<section>`);
  DocHeader($$renderer, {
    children: ($$renderer2) => {
      $$renderer2.push(`<!---->Automated Workflows (.riveth)`);
    }
  });
  $$renderer.push(`<!----> `);
  DocBody($$renderer, {
    children: ($$renderer2) => {
      $$renderer2.push(`<p>Added in <strong>v1.7.0</strong>, RivETH supports declarative automated scripting using <code>.riveth</code> files. Instead of clicking through the same deployment, minting, and approval
			steps manually after every recompile, you can encode repeatable test sequences in a single workflow
			file.</p> `);
      Info($$renderer2, {
        type: "warning",
        title: "Beta Feature & Wallet Scope",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->Automated <code>.riveth</code> workflows currently execute against local Hardhat development accounts
			and are not yet configured for injected browser wallets (MetaMask / Frame).`);
        }
      });
      $$renderer2.push(`<!----> `);
      DocSubHead($$renderer2, {
        icon: "ph:file-text-bold",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->1. Workflow File Anatomy`);
        }
      });
      $$renderer2.push(`<!----> <p>Each <code>.riveth</code> file starts with the <code>RivETH => workflow&lt;=</code> header
			followed by one or more <code>Run</code> blocks delimited by <code>&lt;=</code>:</p> `);
      DocList($$renderer2, { items: DIRECTIVES });
      $$renderer2.push(`<!----> `);
      DocSubHead($$renderer2, {
        icon: "ph:code-bold",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->2. Example: ERC20.riveth`);
        }
      });
      $$renderer2.push(`<!----> <p>Sample workflows are included inside the <code>tests/</code> directory of the RivETH
			repository (including <code>ERC20.riveth</code>, <code>Raffle.riveth</code>, <code>WrappedETH.riveth</code>, and <code>AppStore.riveth</code>):</p> `);
      CodeSnippet($$renderer2, { title: "tests/ERC20.riveth", code: workflowExample });
      $$renderer2.push(`<!----> `);
      DocSubHead($$renderer2, {
        icon: "ph:lightning-bold",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->3. Multi-Caller Testing`);
        }
      });
      $$renderer2.push(`<!----> <p>By setting <code>caller:</code> to different pre-funded Hardhat addresses across steps, a
			single workflow can simulate multi-user token approvals, transfers, and permission checks in
			seconds—and every transaction still appears in <strong>RivETHScan</strong> and your Hardhat terminal
			logs.</p> `);
      DocNavLinks($$renderer2);
      $$renderer2.push(`<!---->`);
    }
  });
  $$renderer.push(`<!----></section>`);
}

export { _page as default };
//# sourceMappingURL=_page.svelte.js-Clb72fDx.js.map
