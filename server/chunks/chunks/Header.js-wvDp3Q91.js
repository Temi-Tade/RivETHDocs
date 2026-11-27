import { w as attr, x as stringify, z as ensure_array_like, F as attr_class } from './index2.js-B2Zh_Heh.js';
import { r as resolve, I as Icon } from './Icon.js-CJypGhFx.js';
import { b as base } from './server.js-DFnxmD-j.js';
import { p as page } from './index.js-CRjG_sYh.js';
import { e as escape_html } from './context.js-q8DMpIuO.js';

function getInitialPreference() {
  return "device";
}
function resolveIsDark(pref) {
  return false;
}
class ThemeManager {
  preference = getInitialPreference();
  resolvedDark = resolveIsDark();
  initialized = false;
  init() {
    return;
  }
  setTheme(next) {
    this.preference = next;
    this.apply(next);
  }
  apply(pref) {
    return;
  }
}
const themeManager = new ThemeManager();
function DocFooter($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    $$renderer2.push(`<footer class="border-t border-slate-200 bg-slate-50/70 py-10 text-sm text-slate-600 dark:border-slate-800/80 dark:bg-[#0b101b] dark:text-slate-400"><div class="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8"><div class="flex items-center gap-3"><img${attr("src", `${stringify(base)}/images/RivETH.png`)} alt="RivETH logo" width="24" height="24" class="h-6 w-6 rounded object-contain"/> <div><span class="font-bold text-slate-900 dark:text-white">RivETH</span> <span class="mx-2 text-slate-300 dark:text-slate-700">·</span> <span>Open-source Ethereum smart contract toolkit</span></div></div> <div class="flex flex-wrap items-center gap-x-6 gap-y-2"><a${attr("href", resolve("/docs"))} class="text-slate-600 no-underline transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white">Documentation</a> <a href="https://www.alchemy.com/dapps/riveth" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-slate-600 no-underline transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"><span>Alchemy dApp Store</span> `);
    Icon($$renderer2, { icon: "ph:arrow-up-right-bold", class: "h-3.5 w-3.5" });
    $$renderer2.push(`<!----></a> <a href="https://github.com/Temi-Tade/RivETH/releases" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-slate-600 no-underline transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"><span>Releases</span> `);
    Icon($$renderer2, { icon: "ph:arrow-up-right-bold", class: "h-3.5 w-3.5" });
    $$renderer2.push(`<!----></a> <a href="https://github.com/Temi-Tade/RivETH" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-slate-600 no-underline transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white">`);
    Icon($$renderer2, { icon: "mdi:github", class: "h-4 w-4" });
    $$renderer2.push(`<!----> <span>GitHub</span></a></div></div></footer>`);
  });
}
function ThemeToggle($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const OPTIONS = [
      { value: "light", label: "Light", icon: "ph:sun-bold" },
      { value: "dark", label: "Dark", icon: "ph:moon-bold" },
      { value: "device", label: "Device", icon: "ph:desktop-bold" }
    ];
    $$renderer2.push(`<div role="group" aria-label="Theme preference" class="inline-flex items-center gap-0.5 rounded-lg border border-slate-200 bg-slate-100/90 p-0.5 dark:border-slate-800 dark:bg-slate-900"><!--[-->`);
    const each_array = ensure_array_like(OPTIONS);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let opt = each_array[$$index];
      const active = themeManager.preference === opt.value;
      $$renderer2.push(`<button type="button"${attr("aria-label", `${opt.label} theme`)}${attr("aria-pressed", active)}${attr("title", `${opt.label} theme`)}${attr_class(`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${stringify(active ? "bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white" : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200")}`)}>`);
      Icon($$renderer2, { icon: opt.icon, class: "h-3.5 w-3.5 shrink-0" });
      $$renderer2.push(`<!----> <span class="hidden lg:inline">${escape_html(opt.label)}</span></button>`);
    }
    $$renderer2.push(`<!--]--></div>`);
  });
}
function Header($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const NAV_LINKS = [
      { label: "Docs", route: "/docs", match: "/docs" },
      {
        label: "Quick Start",
        route: "/docs/getting-started",
        match: "/docs/getting-started"
      },
      {
        label: "Workflows",
        route: "/docs/workflows",
        match: "/docs/workflows"
      },
      {
        label: "RivETHScan",
        route: "/docs/rivethscan",
        match: "/docs/rivethscan"
      }
    ];
    function isActive(route, match) {
      const path = page.url.pathname.replace(/\/+$/, "") || "/";
      const href = resolve(route);
      if (match === "/docs") {
        return path === href;
      }
      return path === href;
    }
    $$renderer2.push(`<header class="sticky top-0 z-50 h-14 border-b border-slate-200/90 bg-white/90 backdrop-blur-md dark:border-slate-800/90 dark:bg-[#090d16]/90"><div class="mx-auto flex h-full max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8"><a${attr("href", resolve("/"))} class="flex shrink-0 items-center gap-2.5 text-slate-900 no-underline transition-opacity hover:opacity-85 dark:text-white"><img${attr("src", `${stringify(base)}/images/RivETH.png`)} alt="RivETH logo" width="28" height="28" class="h-7 w-7 rounded-md object-contain"/> <span class="text-lg font-extrabold tracking-tight whitespace-nowrap">RivETH</span></a> <nav aria-label="Primary navigation" class="hidden items-center gap-6 md:flex"><!--[-->`);
    const each_array = ensure_array_like(NAV_LINKS);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let link = each_array[$$index];
      $$renderer2.push(`<a${attr("href", resolve(link.route))}${attr_class(`shrink-0 text-sm font-medium whitespace-nowrap no-underline transition-colors duration-150 ${stringify(isActive(link.route, link.match) ? "text-blue-600 dark:text-blue-400" : "text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white")}`)}>${escape_html(link.label)}</a>`);
    }
    $$renderer2.push(`<!--]--></nav> <div class="flex shrink-0 items-center gap-2.5">`);
    ThemeToggle($$renderer2);
    $$renderer2.push(`<!----> <a href="https://github.com/Temi-Tade/RivETH" target="_blank" rel="noopener noreferrer" aria-label="RivETH GitHub repository" title="View RivETH on GitHub" class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 no-underline transition-colors duration-150 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:bg-slate-800 dark:hover:text-white">`);
    Icon($$renderer2, { icon: "mdi:github", class: "h-4.5 w-4.5" });
    $$renderer2.push(`<!----></a></div></div></header>`);
  });
}

export { DocFooter as D, Header as H };
//# sourceMappingURL=Header.js-wvDp3Q91.js.map
