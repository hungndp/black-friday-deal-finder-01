# Black Friday Beacon — 40 real deals, checked 27 Nov 2026

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/hungndp/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/hungndp/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A deal finder for shoppers hunting real Black Friday and Cyber Monday
bargains: **40 deals at Amazon, Best Buy, Walmart and Target**, each with
its product, store, store link, sale price, usual price, discount, dollars
saved and the time its price was checked — plus an honest "is it really a
deal" verdict on every card, from "New low" to "Routine sale".

Every price was read on **27 November 2026 at 06:30 UTC** in a named deals
source that names the store (TechRadar's Black Friday live blog, Popular
Science, Good Housekeeping, TechResearchOnline, DealNews, Neeshu, the
Houston News Network ad roundup). Four of the forty are record lows. The
deepest cut is the 98-inch Hisense QD5 TV at Best Buy: $799.99, down from
$2,499.99 — $1,700 off.

## Use it

Search by name, filter by category, store and minimum discount, show true
lows only, and sort by biggest discount, most dollars saved, lowest price
or name. A link can open a pre-filtered view, e.g.
`?cat=Toys&min=30` or `?sort=saved` or `?lows=1`.

The site is plain static files under `app/` — no build step, no framework,
no network requests — and works on a desktop and on a phone.

## Run it

```sh
python3 -m http.server 8080 --directory app  # serves app/ at http://localhost:8080
```

Or open `app/index.html` through any static server. The hand-in program
is `main.ts` (Node 22, standard library only): it copies `app/` and
`screenshots/` to `/output` and writes `/output/dossier.json` with the
kit's vendored library.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## How the deals were checked

See [DEALS.md](DEALS.md): every deal with its source, its check time and
its evidence. Prices move fast on Black Friday — the store link on each
card is the live truth.
