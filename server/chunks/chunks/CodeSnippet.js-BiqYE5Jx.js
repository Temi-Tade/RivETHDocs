import { x as stringify } from './index2.js-B2Zh_Heh.js';
import { I as Icon } from './Icon.js-CJypGhFx.js';
import { e as escape_html } from './context.js-q8DMpIuO.js';

function CodeSnippet($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { title = "", code = "" } = $$props;
    const isTerminal = title.toLowerCase().includes("terminal") || title.toLowerCase().includes("bash") || title.toLowerCase().includes("command") || title.toLowerCase().includes("install");
    $$renderer2.push(`<div class="my-5 overflow-hidden rounded-xl border border-slate-200 bg-[#0d1117] shadow-xs dark:border-slate-800"><div class="flex items-center justify-between border-b border-slate-800 bg-[#161b22] px-4 py-2.5"><div class="flex items-center gap-2 text-xs font-medium text-slate-300">`);
    Icon($$renderer2, {
      icon: isTerminal ? "ph:terminal-window-bold" : "ph:file-code-bold",
      class: "h-4 w-4 text-blue-400"
    });
    $$renderer2.push(`<!----> <span class="font-mono">${escape_html(title || "Code")}</span></div> <button type="button" aria-label="Copy code snippet" class="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-xs font-medium text-slate-300 transition-colors duration-150 hover:border-slate-600 hover:bg-slate-700 hover:text-white">`);
    Icon($$renderer2, {
      icon: "ph:copy-bold",
      class: `h-3.5 w-3.5 ${stringify("")}`
    });
    $$renderer2.push(`<!----> <span>${escape_html("Copy")}</span></button></div> <pre class="overflow-x-auto p-4 text-[13.5px] leading-relaxed text-slate-100"><code class="!border-0 !bg-transparent !p-0 text-inherit">${escape_html(code)}</code></pre></div>`);
  });
}

export { CodeSnippet as C };
//# sourceMappingURL=CodeSnippet.js-BiqYE5Jx.js.map
