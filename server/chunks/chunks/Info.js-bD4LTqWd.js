import { F as attr_class, x as stringify } from './index2.js-B2Zh_Heh.js';
import { I as Icon } from './Icon.js-CJypGhFx.js';
import { e as escape_html } from './context.js-q8DMpIuO.js';

function Info($$renderer, $$props) {
  let { type = "info", title, children } = $$props;
  const CONFIG = {
    info: {
      label: "Note",
      icon: "ph:info-bold",
      container: "border-blue-200 bg-blue-50/70 text-slate-800 dark:border-blue-900/60 dark:bg-blue-950/30 dark:text-slate-200",
      iconClass: "text-blue-600 dark:text-blue-400",
      titleClass: "text-blue-900 dark:text-blue-300"
    },
    tip: {
      label: "Tip",
      icon: "ph:lightbulb-bold",
      container: "border-emerald-200 bg-emerald-50/70 text-slate-800 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-slate-200",
      iconClass: "text-emerald-600 dark:text-emerald-400",
      titleClass: "text-emerald-900 dark:text-emerald-300"
    },
    warning: {
      label: "Warning",
      icon: "ph:warning-bold",
      container: "border-amber-200 bg-amber-50/80 text-slate-800 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-slate-200",
      iconClass: "text-amber-600 dark:text-amber-400",
      titleClass: "text-amber-900 dark:text-amber-300"
    },
    caution: {
      label: "Caution",
      icon: "ph:shield-warning-bold",
      container: "border-red-200 bg-red-50/80 text-slate-800 dark:border-red-900/60 dark:bg-red-950/30 dark:text-slate-200",
      iconClass: "text-red-600 dark:text-red-400",
      titleClass: "text-red-900 dark:text-red-300"
    }
  };
  const style = CONFIG[type] ?? CONFIG.info;
  $$renderer.push(`<div${attr_class(`my-5 flex items-start gap-3 rounded-xl border p-4 ${stringify(style.container)}`)}>`);
  Icon($$renderer, {
    icon: style.icon,
    class: `mt-0.5 h-5 w-5 shrink-0 ${stringify(style.iconClass)}`
  });
  $$renderer.push(`<!----> <div class="min-w-0 flex-1 text-sm leading-relaxed"><div${attr_class(`mb-0.5 font-semibold ${stringify(style.titleClass)}`)}>${escape_html(title ?? style.label)}</div> <div>`);
  children?.($$renderer);
  $$renderer.push(`<!----></div></div></div>`);
}

export { Info as I };
//# sourceMappingURL=Info.js-bD4LTqWd.js.map
