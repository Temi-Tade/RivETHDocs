import { H as Header, D as DocFooter } from '../../../chunks/Header.js-wvDp3Q91.js';
import { w as attr, F as attr_class, x as stringify, z as ensure_array_like, G as bind_props } from '../../../chunks/index2.js-B2Zh_Heh.js';
import { I as Icon, r as resolve } from '../../../chunks/Icon.js-CJypGhFx.js';
import { p as page } from '../../../chunks/index.js-CRjG_sYh.js';
import { D as DOC_PAGES, a as DOC_SECTIONS } from '../../../chunks/docsNav.js-B1OGzU4R.js';
import { e as escape_html } from '../../../chunks/context.js-q8DMpIuO.js';
import '../../../chunks/server.js-DFnxmD-j.js';
import '../../../chunks/exports.js-DpEt6EnN.js';
import '../../../chunks/equality.js-BR0r9mNr.js';
import '../../../chunks/routing.js-B6aI5G68.js';
import '../../../index.js-B5uGQRgF.js';
import '../../../chunks/environment.js-BjCz4nfN.js';
import '../../../chunks/utils.js-BcDcUdgK.js';
import '../../../chunks/internal.js-Cmqrsrwz.js';
import '../../../chunks/shared.js-B8sQUDA4.js';
import '../../../chunks/functions.js-Dv3hB_5I.js';

function Search($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { searchParam = "", onInput } = $$props;
    $$renderer2.push(`<div class="relative">`);
    Icon($$renderer2, {
      icon: "ph:magnifying-glass-bold",
      class: "pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500"
    });
    $$renderer2.push(`<!----> <input type="search"${attr("value", searchParam)} placeholder="Filter docs..." aria-label="Filter documentation pages" class="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pr-9 pl-9 text-sm text-slate-900 placeholder-slate-400 transition-colors duration-150 focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-600/15 focus:outline-none dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-100 dark:placeholder-slate-500 dark:focus:border-blue-500 dark:focus:bg-slate-900 dark:focus:ring-blue-500/20"/> `);
    if (searchParam) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<button type="button" aria-label="Clear search" class="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer rounded p-1 text-slate-400 hover:text-slate-700 dark:text-slate-500 dark:hover:text-slate-200">`);
      Icon($$renderer2, { icon: "ph:x-bold", class: "h-3.5 w-3.5" });
      $$renderer2.push(`<!----></button>`);
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<kbd aria-hidden="true" class="pointer-events-none absolute top-1/2 right-2.5 hidden -translate-y-1/2 text-[11px] sm:inline-flex">/</kbd>`);
    }
    $$renderer2.push(`<!--]--></div>`);
    bind_props($$props, { searchParam });
  });
}
function DocNavBar($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let searchQuery = "";
    let showMobileNav = false;
    const normalizedPath = page.url.pathname.replace(/\/+$/, "") || "/";
    const activePage = DOC_PAGES.find((p) => p.href === normalizedPath) ?? DOC_PAGES[0];
    const filteredPages = (() => {
      const q = searchQuery.trim().toLowerCase();
      if (!q) return DOC_PAGES;
      return DOC_PAGES.filter((p) => p.name.toLowerCase().includes(q) || p.summary.toLowerCase().includes(q));
    })();
    function pagesForSection(section) {
      return filteredPages.filter((p) => p.section === section);
    }
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      $$renderer3.push(`<aside class="w-full md:w-68 md:shrink-0"><div class="flex items-center justify-between border-b border-slate-200 px-4 py-2.5 md:hidden dark:border-slate-800"><div class="flex min-w-0 items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">`);
      Icon($$renderer3, {
        icon: activePage.icon,
        class: "h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400"
      });
      $$renderer3.push(`<!----> <span class="truncate">${escape_html(activePage.name)}</span></div> <button type="button"${attr("aria-expanded", showMobileNav)} aria-label="Toggle documentation menu" class="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">`);
      Icon($$renderer3, {
        icon: "ph:list-bold",
        class: "h-4 w-4"
      });
      $$renderer3.push(`<!----> <span>Menu</span></button></div> <nav aria-label="Documentation sections"${attr_class(`${stringify("hidden")} md:sticky md:top-14 md:block md:h-[calc(100dvh-3.5rem)] md:overflow-y-auto md:border-r md:border-slate-200 md:py-6 md:pr-4 md:pl-2 md:dark:border-slate-800`)}><div class="p-4 md:p-0"><div class="mb-5">`);
      Search($$renderer3, {
        onInput: (val) => searchQuery = val,
        get searchParam() {
          return searchQuery;
        },
        set searchParam($$value) {
          searchQuery = $$value;
          $$settled = false;
        }
      });
      $$renderer3.push(`<!----></div> `);
      if (filteredPages.length > 0) {
        $$renderer3.push("<!--[-->");
        $$renderer3.push(`<div class="space-y-6"><!--[-->`);
        const each_array = ensure_array_like(DOC_SECTIONS);
        for (let $$index_1 = 0, $$length = each_array.length; $$index_1 < $$length; $$index_1++) {
          let section = each_array[$$index_1];
          const sectionPages = pagesForSection(section);
          if (sectionPages.length > 0) {
            $$renderer3.push("<!--[-->");
            $$renderer3.push(`<div><h3 class="mb-2 px-2.5 text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">${escape_html(section)}</h3> <ul class="space-y-0.5"><!--[-->`);
            const each_array_1 = ensure_array_like(sectionPages);
            for (let $$index = 0, $$length2 = each_array_1.length; $$index < $$length2; $$index++) {
              let p = each_array_1[$$index];
              const isActive = activePage.id === p.id;
              $$renderer3.push(`<li><a${attr("href", resolve(p.route))}${attr_class(`group flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm no-underline transition-colors duration-150 ${stringify(isActive ? "bg-blue-50 font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300" : "font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-slate-100")}`)}>`);
              Icon($$renderer3, {
                icon: p.icon,
                class: `h-4 w-4 shrink-0 transition-colors ${stringify(isActive ? "text-blue-600 dark:text-blue-400" : "text-slate-400 group-hover:text-slate-700 dark:text-slate-500 dark:group-hover:text-slate-300")}`
              });
              $$renderer3.push(`<!----> <span class="truncate">${escape_html(p.name)}</span></a></li>`);
            }
            $$renderer3.push(`<!--]--></ul></div>`);
          } else {
            $$renderer3.push("<!--[!-->");
          }
          $$renderer3.push(`<!--]-->`);
        }
        $$renderer3.push(`<!--]--></div>`);
      } else {
        $$renderer3.push("<!--[!-->");
        $$renderer3.push(`<div class="rounded-lg border border-slate-200 bg-slate-50 p-4 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-400">No pages matching "${escape_html(searchQuery)}".</div>`);
      }
      $$renderer3.push(`<!--]--> <div class="mt-8 border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400"><div class="flex items-center justify-between px-2"><span>Latest Release</span> <a href="https://github.com/Temi-Tade/RivETH/releases" target="_blank" rel="noopener noreferrer" class="font-mono font-medium text-blue-600 no-underline hover:underline dark:text-blue-400">v1.7.4</a></div> <div class="mt-2 flex items-center justify-between px-2"><span>Ecosystem</span> <a href="https://www.alchemy.com/dapps/riveth" target="_blank" rel="noopener noreferrer" class="font-medium text-slate-700 no-underline hover:text-blue-600 hover:underline dark:text-slate-300 dark:hover:text-blue-400">Alchemy Store</a></div></div></div></nav></aside>`);
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
  });
}
function _layout($$renderer, $$props) {
  let { children } = $$props;
  $$renderer.push(`<div class="flex min-h-screen flex-col">`);
  Header($$renderer);
  $$renderer.push(`<!----> <div class="mx-auto flex w-full max-w-7xl flex-1 flex-col md:flex-row md:px-6 lg:px-8">`);
  DocNavBar($$renderer);
  $$renderer.push(`<!----> <main class="min-w-0 flex-1 px-4 py-8 sm:px-6 md:py-10 md:pr-2 md:pl-10 lg:pl-12">`);
  children($$renderer);
  $$renderer.push(`<!----></main></div> `);
  DocFooter($$renderer);
  $$renderer.push(`<!----></div>`);
}

export { _layout as default };
//# sourceMappingURL=_layout.svelte.js-C344Nqhm.js.map
