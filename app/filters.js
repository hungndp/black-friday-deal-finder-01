// Filtering and sorting for the deal finder. Pure functions over the deals
// array, so the same rules drive the list, the counts and the screenshots.

export function discountPct(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function dollarsSaved(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

// The honest "is it really a deal" verdict. A record low beats everything;
// otherwise the depth of the cut decides, and a cut under 20% is called
// what it is: a routine sale, not a bargain.
export function verdictFor(deal) {
  const pct = discountPct(deal);
  if (deal.low) return { label: "★ New low", kind: "low" };
  if (pct >= 50) return { label: "Deep cut", kind: "deep" };
  if (pct >= 30) return { label: "Strong price", kind: "strong" };
  if (pct >= 20) return { label: "Solid deal", kind: "solid" };
  return { label: "Routine sale", kind: "routine" };
}

export function applyFilters(all, state) {
  const q = state.q.trim().toLowerCase();
  return all.filter((deal) => {
    if (q && !(deal.title + " " + deal.store + " " + deal.category).toLowerCase().includes(q)) return false;
    if (state.cat !== "All" && deal.category !== state.cat) return false;
    if (state.store !== "All" && deal.store !== state.store) return false;
    if (discountPct(deal) < state.minDisc) return false;
    if (state.lowsOnly && !deal.low) return false;
    return true;
  });
}

export function sortDeals(list, mode) {
  const rows = [...list];
  if (mode === "pct") rows.sort((a, b) => discountPct(b) - discountPct(a));
  else if (mode === "saved") rows.sort((a, b) => dollarsSaved(b) - dollarsSaved(a));
  else if (mode === "price") rows.sort((a, b) => a.price - b.price);
  else if (mode === "az") rows.sort((a, b) => a.title.localeCompare(b.title));
  return rows;
}

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });
}
