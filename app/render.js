// Rendering: turns filtered deals into cards, the true-low spotlight and
// the counts line. Every card shows the whole deal — product, store,
// sale price, usual price, discount, dollars saved, verdict, check time,
// source and the store link — so a screenshot alone tells the story.

import { deals } from "./deals.js";
import { discountPct, dollarsSaved, money, verdictFor } from "./filters.js";

export function cardHtml(deal) {
  const pct = discountPct(deal);
  const verdict = verdictFor(deal);
  const note = deal.note ? `<p class="note">${deal.note}</p>` : "";
  const checked = new Date(deal.checked).toUTCString().replace(" GMT", " UTC");
  return `<article class="card">
    <div class="card-top"><span class="store">${deal.store}</span><span class="cat">${deal.category}</span></div>
    <h3>${deal.title}</h3>
    <div class="price-row">
      <span class="price">${money(deal.price)}</span>
      <span class="was">${money(deal.was)}</span>
      <span class="off">−${pct}%</span>
    </div>
    <p class="save">You save ${money(dollarsSaved(deal))}</p>
    <span class="verdict ${verdict.kind}">${verdict.label}</span>
    ${note}
    <p class="checked">Checked ${checked} · Source: ${deal.source}</p>
    <a class="store-link" href="${deal.url}" target="_blank" rel="noopener">View at ${deal.store} →</a>
  </article>`;
}

export function spotHtml(deal) {
  return `<div class="spot-card">
    <div><span class="spot-price">${money(deal.price)}</span><span class="spot-was">${money(deal.was)}</span></div>
    <div class="spot-name">${deal.title}</div>
    <div class="spot-meta">${deal.store} · −${discountPct(deal)}% · ${deal.note}</div>
  </div>`;
}

export function renderSpotlight() {
  const lows = deals.filter((d) => d.low);
  document.getElementById("spot-grid").innerHTML = lows.map(spotHtml).join("");
}

export function renderCounts() {
  const stores = new Set(deals.map((d) => d.store)).size;
  const cats = new Set(deals.map((d) => d.category)).size;
  const totalSaved = deals.reduce((sum, d) => sum + dollarsSaved(d), 0);
  document.getElementById("counts").textContent =
    `${deals.length} deals · ${stores} stores · ${cats} categories · ${money(Math.round(totalSaved))} total savings if you bought them all`;
}

export function renderList(list) {
  const grid = document.getElementById("grid");
  const empty = document.getElementById("empty");
  grid.innerHTML = list.map(cardHtml).join("");
  empty.hidden = list.length > 0;
  document.getElementById("result-line").textContent =
    `Showing ${list.length} of ${deals.length} deals`;
}
