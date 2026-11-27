import { x as stringify } from './index2.js-B2Zh_Heh.js';
import { I as Icon } from './Icon.js-CJypGhFx.js';
import { e as escape_html } from './context.js-q8DMpIuO.js';

function CopyButton($$renderer, $$props) {
  let { textToCopy, label = "Copy" } = $$props;
  $$renderer.push(`<button type="button" title="Copy to clipboard" aria-label="Copy to clipboard" class="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors duration-150 hover:border-slate-600 hover:bg-slate-700 hover:text-white">`);
  Icon($$renderer, {
    icon: "ph:copy-bold",
    class: `h-3.5 w-3.5 ${stringify("")}`
  });
  $$renderer.push(`<!----> <span>${escape_html(label)}</span></button>`);
}

export { CopyButton as C };
//# sourceMappingURL=CopyButton.js-C1gcKCYn.js.map
