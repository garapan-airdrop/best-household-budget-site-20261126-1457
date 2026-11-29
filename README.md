# best-household-budget-site-20261126-1457

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/garapan-airdrop/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/garapan-airdrop/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Hearth is a household budget planner for one family — the Alvarez family — that shows, in plain language, where the month's money goes. It opens as a dashboard (income, spending, savings, and what's left), then offers the four tools a household actually needs: a transactions ledger you can add to, edit, and filter; a monthly budget per category with progress bars you can adjust; savings goals you can feed a little at a time; and a six-month report with income-vs-spending charts.

Everything is static files with no build step and no network request: open `app/index.html` in a browser, or serve `app/` with any static server. Changes are saved in the browser's localStorage, so the family's figures survive a reload and never leave the device.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Or open `app/index.html` directly in Chrome (desktop or phone).

## What is inside

- `app/index.html` — page shell, navigation, footer
- `app/style.css` — the whole look: warm paper, deep green, terracotta
- `app/data.js` — the household's November 2026 figures and localStorage persistence
- `app/views.js` — one render function per page (dashboard, transactions, budget, goals, reports)
- `app/charts.js` — canvas donut and bar charts, drawn by hand, no libraries
- `app/main.js` — hash router and every control's behaviour
- `main.ts` — copies `app/` and `screenshots/` to the output directory and writes `dossier.json`
- `screenshots/` — real renders of the site in a browser

## The household

The Alvarez family — Maya (teacher), Daniel (workshop technician), Sofia and Leo — take home $6,850 a month. In November 2026 they spent $3,877.70, set aside $900 for the emergency fund, and kept $2,072.30 unallocated. Their biggest costs are housing ($1,850) and groceries ($612.40); their biggest goal is a $12,000 emergency fund, now 70% funded.

## License

MIT — see [LICENSE](LICENSE).

---

<sub>Entered on [make.fun](https://make.fun/?ref=jjqnkn84&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
