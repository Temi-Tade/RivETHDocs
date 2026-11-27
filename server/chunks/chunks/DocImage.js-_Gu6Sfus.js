import { w as attr } from './index2.js-B2Zh_Heh.js';
import { e as escape_html } from './context.js-q8DMpIuO.js';
import { I as Icon } from './Icon.js-CJypGhFx.js';

function DocImage($$renderer, $$props) {
  let { src, caption } = $$props;
  $$renderer.push(`<figure class="my-6"><div class="group relative overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/60"><img${attr("src", src)}${attr("alt", caption ?? "RivETH screenshot")} referrerPolicy="no-referrer" loading="lazy" class="mx-auto w-full object-contain"/> <button type="button" aria-label="Expand image" title="Expand screenshot" class="absolute right-3 bottom-3 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200/90 bg-white/90 px-2.5 py-1.5 text-xs font-medium text-slate-700 opacity-0 shadow-xs backdrop-blur-xs transition-opacity duration-150 group-hover:opacity-100 focus-visible:opacity-100 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200">`);
  Icon($$renderer, { icon: "ph:arrows-out-bold", class: "h-3.5 w-3.5" });
  $$renderer.push(`<!----> <span>Zoom</span></button></div> `);
  if (caption) {
    $$renderer.push("<!--[-->");
    $$renderer.push(`<figcaption class="mt-2.5 text-center text-xs text-slate-500 dark:text-slate-400">${escape_html(caption)}</figcaption>`);
  } else {
    $$renderer.push("<!--[!-->");
  }
  $$renderer.push(`<!--]--></figure> `);
  {
    $$renderer.push("<!--[!-->");
  }
  $$renderer.push(`<!--]-->`);
}

export { DocImage as D };
//# sourceMappingURL=DocImage.js-_Gu6Sfus.js.map
