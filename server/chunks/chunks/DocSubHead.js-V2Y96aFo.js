import { e as escape_html } from './context.js-q8DMpIuO.js';
import { p as page } from './index.js-CRjG_sYh.js';
import { D as DOC_PAGES, g as getAdjacentPages } from './docsNav.js-B1OGzU4R.js';
import { w as attr } from './index2.js-B2Zh_Heh.js';
import { I as Icon, r as resolve } from './Icon.js-CJypGhFx.js';

function DocBody($$renderer, $$props) {
  let { children } = $$props;
  $$renderer.push(`<div class="max-w-3xl space-y-4 text-[15.5px] leading-relaxed text-slate-700 dark:text-slate-300 [&amp;_a]:font-medium [&amp;_a]:text-blue-600 [&amp;_a]:underline [&amp;_a]:decoration-blue-600/30 [&amp;_a]:underline-offset-4 dark:[&amp;_a]:text-blue-400 dark:[&amp;_a]:decoration-blue-400/40 [&amp;_a:hover]:decoration-blue-600 dark:[&amp;_a:hover]:decoration-blue-400 [&amp;_strong]:font-semibold [&amp;_strong]:text-slate-900 dark:[&amp;_strong]:text-white">`);
  children?.($$renderer);
  $$renderer.push(`<!----></div>`);
}
function DocHeader($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { children, eyebrow } = $$props;
    const normalizedPath = page.url.pathname.replace(/\/+$/, "") || "/";
    const matchedPage = DOC_PAGES.find((p) => p.href === normalizedPath);
    const sectionLabel = eyebrow ?? matchedPage?.section ?? "Documentation";
    $$renderer2.push(`<div class="mb-6 border-b border-slate-200 pb-6 dark:border-slate-800"><div class="mb-2 flex items-center gap-2 text-xs font-medium text-blue-600 dark:text-blue-400"><span>${escape_html(sectionLabel)}</span> <span aria-hidden="true" class="text-slate-300 dark:text-slate-700">/</span> <span class="text-slate-500 dark:text-slate-400">RivETH v1.7.4</span></div> <h1 class="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white" style="text-wrap: balance;">`);
    children?.($$renderer2);
    $$renderer2.push(`<!----></h1></div>`);
  });
}
function DocNavLinks($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const adjacent = getAdjacentPages(page.url.pathname);
    $$renderer2.push(`<div class="mt-12 grid grid-cols-1 gap-3 border-t border-slate-200 pt-6 sm:grid-cols-2 dark:border-slate-800">`);
    if (adjacent.previous) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<a${attr("href", resolve(adjacent.previous.route))} class="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 no-underline transition-colors duration-150 hover:border-blue-300 hover:bg-blue-50/40 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-blue-800 dark:hover:bg-blue-950/30">`);
      Icon($$renderer2, {
        icon: "ph:arrow-left-bold",
        class: "h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 group-hover:-translate-x-0.5 group-hover:text-blue-600 dark:text-slate-500 dark:group-hover:text-blue-400"
      });
      $$renderer2.push(`<!----> <div class="min-w-0"><div class="text-xs font-medium text-slate-500 dark:text-slate-400">Previous</div> <div class="truncate text-sm font-semibold text-slate-900 dark:text-white">${escape_html(adjacent.previous.name)}</div></div></a>`);
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<div class="hidden sm:block"></div>`);
    }
    $$renderer2.push(`<!--]--> `);
    if (adjacent.next) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<a${attr("href", resolve(adjacent.next.route))} class="group flex items-center justify-end gap-3 rounded-xl border border-slate-200 bg-white p-4 text-right no-underline transition-colors duration-150 hover:border-blue-300 hover:bg-blue-50/40 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-blue-800 dark:hover:bg-blue-950/30"><div class="min-w-0"><div class="text-xs font-medium text-slate-500 dark:text-slate-400">Next</div> <div class="truncate text-sm font-semibold text-slate-900 dark:text-white">${escape_html(adjacent.next.name)}</div></div> `);
      Icon($$renderer2, {
        icon: "ph:arrow-right-bold",
        class: "h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-blue-600 dark:text-slate-500 dark:group-hover:text-blue-400"
      });
      $$renderer2.push(`<!----></a>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--></div>`);
  });
}
function DocSubHead($$renderer, $$props) {
  let { children, icon } = $$props;
  $$renderer.push(`<h2 class="mt-10 mb-4 flex items-center gap-2.5 border-b border-slate-200 pb-2.5 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:border-slate-800 dark:text-white">`);
  if (icon) {
    $$renderer.push("<!--[-->");
    Icon($$renderer, {
      icon,
      class: "h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400"
    });
  } else {
    $$renderer.push("<!--[!-->");
  }
  $$renderer.push(`<!--]--> <span>`);
  children?.($$renderer);
  $$renderer.push(`<!----></span></h2>`);
}

export { DocHeader as D, DocBody as a, DocSubHead as b, DocNavLinks as c };
//# sourceMappingURL=DocSubHead.js-V2Y96aFo.js.map
