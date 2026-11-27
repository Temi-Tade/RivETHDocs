let base = "";
let assets = base;
const app_dir = "_app";
const relative = true;
const initial = { base, assets };
const initial_base = initial.base;
function override(paths) {
  base = paths.base;
  assets = paths.assets;
}
function reset() {
  base = initial.base;
  assets = initial.assets;
}

export { app_dir as a, base as b, assets as c, reset as d, initial_base as i, override as o, relative as r };
//# sourceMappingURL=server.js-DFnxmD-j.js.map
