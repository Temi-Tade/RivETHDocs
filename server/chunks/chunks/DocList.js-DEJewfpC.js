import { z as ensure_array_like, w as attr } from './index2.js-B2Zh_Heh.js';
import { I as Icon } from './Icon.js-CJypGhFx.js';
import { e as escape_html } from './context.js-q8DMpIuO.js';

function DocList($$renderer, $$props) {
  let { items } = $$props;
  function parseInline(input) {
    const tokens = [];
    const regex = /<(code|strong|em|kbd)>(.*?)<\/\1>|<a\s+href="([^"]+)"[^>]*>(.*?)<\/a>/g;
    let lastIndex = 0;
    let match;
    while ((match = regex.exec(input)) !== null) {
      if (match.index > lastIndex) {
        tokens.push({ type: "text", text: input.slice(lastIndex, match.index) });
      }
      if (match[1]) {
        tokens.push({ type: match[1], text: match[2] });
      } else if (match[3]) {
        tokens.push({ type: "link", href: match[3], text: match[4] });
      }
      lastIndex = regex.lastIndex;
    }
    if (lastIndex < input.length) {
      tokens.push({ type: "text", text: input.slice(lastIndex) });
    }
    return tokens;
  }
  $$renderer.push(`<ul class="my-5 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-slate-50/50 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900/40"><!--[-->`);
  const each_array = ensure_array_like(items);
  for (let idx = 0, $$length = each_array.length; idx < $$length; idx++) {
    let item = each_array[idx];
    $$renderer.push(`<li class="flex items-start gap-3.5 px-4 py-3.5 sm:px-5"><span class="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-600 dark:bg-blue-950/70 dark:text-blue-400">`);
    Icon($$renderer, { icon: item.icon ?? "ph:check-bold", class: "h-3.5 w-3.5" });
    $$renderer.push(`<!----></span> <div class="min-w-0 flex-1"><h3 class="text-[15px] font-semibold text-slate-900 dark:text-white">${escape_html(item.header)}</h3> `);
    if (item.details) {
      $$renderer.push("<!--[-->");
      $$renderer.push(`<p class="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400"><!--[-->`);
      const each_array_1 = ensure_array_like(parseInline(item.details));
      for (let tIdx = 0, $$length2 = each_array_1.length; tIdx < $$length2; tIdx++) {
        let token = each_array_1[tIdx];
        if (token.type === "code") {
          $$renderer.push("<!--[-->");
          $$renderer.push(`<code>${escape_html(token.text)}</code>`);
        } else {
          $$renderer.push("<!--[!-->");
          if (token.type === "strong") {
            $$renderer.push("<!--[-->");
            $$renderer.push(`<strong>${escape_html(token.text)}</strong>`);
          } else {
            $$renderer.push("<!--[!-->");
            if (token.type === "em") {
              $$renderer.push("<!--[-->");
              $$renderer.push(`<em>${escape_html(token.text)}</em>`);
            } else {
              $$renderer.push("<!--[!-->");
              if (token.type === "kbd") {
                $$renderer.push("<!--[-->");
                $$renderer.push(`<kbd>${escape_html(token.text)}</kbd>`);
              } else {
                $$renderer.push("<!--[!-->");
                if (token.type === "link" && token.href) {
                  $$renderer.push("<!--[-->");
                  $$renderer.push(`<a${attr("href", token.href)} target="_blank" rel="noopener noreferrer">${escape_html(token.text)}</a>`);
                } else {
                  $$renderer.push("<!--[!-->");
                  $$renderer.push(`${escape_html(token.text)}`);
                }
                $$renderer.push(`<!--]-->`);
              }
              $$renderer.push(`<!--]-->`);
            }
            $$renderer.push(`<!--]-->`);
          }
          $$renderer.push(`<!--]-->`);
        }
        $$renderer.push(`<!--]-->`);
      }
      $$renderer.push(`<!--]--></p>`);
    } else {
      $$renderer.push("<!--[!-->");
    }
    $$renderer.push(`<!--]--></div></li>`);
  }
  $$renderer.push(`<!--]--></ul>`);
}

export { DocList as D };
//# sourceMappingURL=DocList.js-DEJewfpC.js.map
