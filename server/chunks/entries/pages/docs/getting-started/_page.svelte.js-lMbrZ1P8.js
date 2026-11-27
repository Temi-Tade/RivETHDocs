import { x as stringify } from '../../../../chunks/index2.js-B2Zh_Heh.js';
import { b as base } from '../../../../chunks/server.js-DFnxmD-j.js';
import '../../../../index.js-B5uGQRgF.js';
import { C as CodeSnippet } from '../../../../chunks/CodeSnippet.js-BiqYE5Jx.js';
import { D as DocHeader, a as DocBody, b as DocSubHead, c as DocNavLinks } from '../../../../chunks/DocSubHead.js-V2Y96aFo.js';
import { D as DocImage } from '../../../../chunks/DocImage.js-_Gu6Sfus.js';
import { D as DocList } from '../../../../chunks/DocList.js-DEJewfpC.js';
import { I as Info } from '../../../../chunks/Info.js-bD4LTqWd.js';
import '../../../../chunks/context.js-q8DMpIuO.js';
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
  const oneLinerCode = `curl -L https://temi-tade.github.io/RivETHDocs/install.sh | bash`;
  const manualDownloadCode = `# Create and enter your workspace directory
mkdir solidity-smart-contract-practice && cd solidity-smart-contract-practice

# Download and extract the latest RivETH codebase
curl -L -O https://github.com/Temi-Tade/RivETH/archive/refs/heads/main.zip --output RivETH.zip && unzip RivETH.zip -d temp && mv temp/RivETH-main/* . && rm -rf temp RivETH.zip`;
  const setupCode = `cd RivETH
chmod +x setup
./setup`;
  const REQUIREMENTS = [
    {
      header: "Node.js (LTS or Current)",
      icon: "ph:cpu-bold",
      details: 'Required to run the local Hardhat network and manage project packages. Download from <a href="https://nodejs.org/" target="_blank" rel="noopener noreferrer">nodejs.org</a>.'
    },
    {
      header: "VS Code Extensions",
      icon: "ph:puzzle-piece-bold",
      details: "Install <strong>Solidity</strong> (by <em>Nomic Foundation</em>) and <strong>Live Server</strong> (by <em>Ritwick Dey</em>). Verify publisher names before installing."
    },
    {
      header: "Terminal Access",
      icon: "ph:terminal-window-bold",
      details: "Used on macOS, Linux, or Windows (Git Bash) for running the setup script, Hardhat node, and compilation commands."
    }
  ];
  $$renderer.push(`<section>`);
  DocHeader($$renderer, {
    children: ($$renderer2) => {
      $$renderer2.push(`<!---->Getting Started`);
    }
  });
  $$renderer.push(`<!----> `);
  DocBody($$renderer, {
    children: ($$renderer2) => {
      $$renderer2.push(`<p>Follow these steps to initialize your local Ethereum workspace with RivETH, install the
			Solidity compiler, and launch the browser dashboard.</p> `);
      DocSubHead($$renderer2, {
        icon: "ph:list-checks-bold",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->1. Prerequisites`);
        }
      });
      $$renderer2.push(`<!----> `);
      DocList($$renderer2, { items: REQUIREMENTS });
      $$renderer2.push(`<!----> `);
      Info($$renderer2, {
        type: "info",
        title: "Automatic Toolchain Installation",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->Both <code>solc</code> (Solidity compiler v0.8.36) and <code>hardhat</code> (local blockchain node
			provider) are installed automatically alongside project dependencies when you run the setup script.`);
        }
      });
      $$renderer2.push(`<!----> `);
      DocSubHead($$renderer2, {
        icon: "ph:download-simple-bold",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->2. Download &amp; Initialize`);
        }
      });
      $$renderer2.push(`<!----> <p>You can install and initialize RivETH using the <strong>one-line installer</strong>, or run
			the manual download and setup steps in your terminal (or Git Bash on Windows).</p> `);
      CodeSnippet($$renderer2, { title: "Terminal — One-Line Installer", code: oneLinerCode });
      $$renderer2.push(`<!----> <p>Or download and extract RivETH manually into a new workspace directory:</p> `);
      CodeSnippet($$renderer2, {
        title: "Terminal — Manual Download",
        code: manualDownloadCode
      });
      $$renderer2.push(`<!----> `);
      DocSubHead($$renderer2, {
        icon: "ph:gear-bold",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->3. Run the Setup Script`);
        }
      });
      $$renderer2.push(`<!----> <p>Navigate into the <code>RivETH</code> directory and run <code>./setup</code>. This downloads
			the <code>solc</code> binary, runs <code>npm install</code>, and starts your local Hardhat
			node with 20 pre-funded test accounts:</p> `);
      CodeSnippet($$renderer2, { title: "Terminal — Initialize & Start Node", code: setupCode });
      $$renderer2.push(`<!----> `);
      Info($$renderer2, {
        type: "warning",
        title: "Keep the Node Terminal Running",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->RivETH connects directly to your local Hardhat RPC (<code>127.0.0.1:8545</code>). Keep this
			terminal session active while using the dashboard—if the node stops, contracts and state
			cannot be loaded.`);
        }
      });
      $$renderer2.push(`<!----> `);
      DocSubHead($$renderer2, {
        icon: "ph:browser-bold",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->4. Launch Web App &amp; Block Explorer`);
        }
      });
      $$renderer2.push(`<!----> <p>Open the project folder in VS Code and start the <strong>Live Server</strong> extension (click <strong>Go Live</strong> in the bottom status bar). This opens the RivETH dashboard interface directly
			in your browser.</p> `);
      DocImage($$renderer2, {
        src: `${stringify(base)}/images/riveth-landing-page-post-install-and-setup.png`,
        caption: "RivETH dashboard running in the browser after setup."
      });
      $$renderer2.push(`<!----> `);
      Info($$renderer2, {
        type: "tip",
        title: "About Solidity Knowledge",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->This documentation covers how to compile, deploy, debug, and automate contracts using RivETH.
			It assumes familiarity with basic Solidity syntax.`);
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
//# sourceMappingURL=_page.svelte.js-lMbrZ1P8.js.map
