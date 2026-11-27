// Boot: wires the controls to the filter/sort/render pipeline and reads
// the URL query string, so a link can open a pre-filtered view
// (?q=lego, ?cat=Toys, ?store=Amazon, ?min=30, ?sort=saved, ?lows=1).

import { deals } from "./deals.js";
import { applyFilters, sortDeals } from "./filters.js";
import { renderCounts, renderList, renderSpotlight } from "./render.js";

const params = new URLSearchParams(location.search);

const state = {
  q: params.get("q") || "",
  cat: params.get("cat") || "All",
  store: params.get("store") || "All",
  minDisc: Number(params.get("min") || 0),
  sort: params.get("sort") || "pct",
  lowsOnly: params.get("lows") === "1",
};

function fillSelect(id, values, current) {
  const el = document.getElementById(id);
  el.innerHTML = ["All", ...values].map((v) =>
    `<option value="${v}"${v === current ? " selected" : ""}>${v}</option>`).join("");
  return el;
}

const categories = [...new Set(deals.map((d) => d.category))].sort();
const stores = [...new Set(deals.map((d) => d.store))].sort();
const catEl = fillSelect("cat", categories, state.cat);
const storeEl = fillSelect("store", stores, state.store);

const qEl = document.getElementById("q");
const minEl = document.getElementById("mindisc");
const sortEl = document.getElementById("sort");
const lowsEl = document.getElementById("lows");
qEl.value = state.q;
minEl.value = String(state.minDisc);
sortEl.value = state.sort;
lowsEl.checked = state.lowsOnly;

function refresh() {
  state.q = qEl.value;
  state.cat = catEl.value;
  state.store = storeEl.value;
  state.minDisc = Number(minEl.value);
  state.sort = sortEl.value;
  state.lowsOnly = lowsEl.checked;
  renderList(sortDeals(applyFilters(deals, state), state.sort));
}

for (const el of [qEl, catEl, storeEl, minEl, sortEl, lowsEl]) {
  el.addEventListener("input", refresh);
  el.addEventListener("change", refresh);
}

renderCounts();
renderSpotlight();
refresh();
