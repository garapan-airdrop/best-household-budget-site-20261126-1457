// Hearth views: one render function per page. Each returns HTML; main.js wires the controls.
import { CATEGORIES, MONTH, SEED_HISTORY, categoryById, fmtDate, money, moneyShort, spentByCategory, totals } from "./data.js";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function chipFor(t) {
  if (t.type === "income") return '<span class="chip income">Income</span>';
  if (t.type === "saving") return '<span class="chip savings">Savings</span>';
  const c = categoryById(t.category);
  return '<span class="chip ' + esc(c.id) + '">' + esc(c.name) + "</span>";
}

function amountCell(t) {
  if (t.type === "income") return '<span class="pos">+' + money(t.amount) + "</span>";
  if (t.type === "saving") return '<span class="pos">' + money(t.amount) + " saved</span>";
  return '<span class="neg">−' + money(t.amount) + "</span>";
}

function txRows(list) {
  if (list.length === 0) return '<tr><td colspan="5" class="empty">No transactions match. Try clearing the filters.</td></tr>';
  return list.map((t) =>
    "<tr><td>" + fmtDate(t.date) + "</td><td>" + esc(t.desc) + "</td><td>" + chipFor(t) + "</td>" +
    '<td class="num">' + amountCell(t) + "</td>" +
    '<td class="num"><button type="button" class="linklike" data-action="edit-tx" data-id="' + esc(t.id) + '">Edit</button> · ' +
    '<button type="button" class="linklike" data-action="delete-tx" data-id="' + esc(t.id) + '">Delete</button></td></tr>'
  ).join("");
}

function progressClass(pct) {
  if (pct > 100) return "over";
  if (pct >= 85) return "warn";
  return "";
}

export function renderDashboard(state) {
  const t = totals(state);
  const spent = spentByCategory(state);
  const recent = [...state.transactions].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 6);
  const topGoals = [...state.goals].sort((a, b) => (b.saved / b.target) - (a.saved / a.target)).slice(0, 2);
  const overBudget = CATEGORIES.filter((c) => state.budgets[c.id] !== undefined && spent[c.id] > state.budgets[c.id]);
  const budgetRows = CATEGORIES.filter((c) => state.budgets[c.id] !== undefined)
    .map((c) => ({ c, pct: (spent[c.id] / state.budgets[c.id]) * 100, spent: spent[c.id], plan: state.budgets[c.id] }))
    .sort((a, b) => b.pct - a.pct).slice(0, 4);

  return '' +
  '<div class="page-head"><h1>Good evening, Alvarez family</h1>' +
  '<p>Here is where November stands: what came in, what went out, and what is left to enjoy. ' +
  (overBudget.length === 0
    ? "Every budget category is still on track — nice work."
    : "Watch out: " + overBudget.map((c) => esc(c.name)).join(" and ") + " are over budget.") +
  "</p></div>" +
  '<div class="grid grid-4">' +
    '<div class="card"><div class="stat-label">Income · Nov</div><div class="big">' + money(t.income) + '</div><div class="stat-sub">Two salaries + freelance</div></div>' +
    '<div class="card"><div class="stat-label">Spent · Nov</div><div class="big terra">' + money(t.spending) + '</div><div class="stat-sub">Across 9 categories</div></div>' +
    '<div class="card"><div class="stat-label">Set aside to savings</div><div class="big">' + money(t.saved) + '</div><div class="stat-sub">Emergency fund transfer</div></div>' +
    '<div class="card"><div class="stat-label">Left to spend</div><div class="big">' + money(t.left) + '</div><div class="stat-sub">Unallocated, safe to keep</div></div>' +
  "</div>" +
  '<div class="grid grid-2" style="margin-top:1rem">' +
    '<section class="card"><h2>Where the money went</h2>' +
      '<canvas class="chart" id="donutChart" width="460" height="300" role="img" aria-label="Donut chart of spending by category"></canvas>' +
      '<p class="muted">Housing is the biggest slice, as usual. Groceries come second at ' + money(spent.groceries) + ".</p></section>" +
    '<section class="card"><h2>Budget pace — closest to the limit</h2>' +
      budgetRows.map((r) =>
        '<div style="margin-bottom:0.9rem"><div class="bar-row"><span>' + esc(r.c.name) + '</span><strong>' + money(r.spent) + " of " + money(r.plan) + "</strong></div>" +
        '<div class="bar"><span class="' + progressClass(r.pct) + '" style="width:' + Math.min(100, r.pct).toFixed(1) + '%"></span></div>' +
        "<div class=\"muted\">" + r.pct.toFixed(0) + "% used · " + (r.spent <= r.plan ? money(r.plan - r.spent) + " left" : '<span class="over-text">' + money(r.spent - r.plan) + " over</span>") + "</div></div>"
      ).join("") +
      '<p><a class="btn ghost small" href="#/budget">See the full budget →</a></p></section>' +
  "</div>" +
  '<div class="grid grid-2" style="margin-top:1rem">' +
    '<section class="card"><h2>Recent transactions</h2>' +
      '<table><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th></tr></thead><tbody>' +
      recent.map((tx) =>
        "<tr><td>" + fmtDate(tx.date) + "</td><td>" + esc(tx.desc) + "</td><td>" + chipFor(tx) + '</td><td class="num">' + amountCell(tx) + "</td></tr>"
      ).join("") +
      '</tbody></table><p style="margin-top:0.8rem"><a class="btn ghost small" href="#/transactions">All transactions →</a></p></section>' +
    '<div class="grid" style="align-content:start">' +
      '<section class="card"><h2>Savings goals — nearest the finish</h2>' +
      topGoals.map((g) => {
        const pct = (g.saved / g.target) * 100;
        return '<div style="margin-bottom:0.9rem"><div class="bar-row"><span>' + esc(g.name) + '</span><strong>' + money(g.saved) + " of " + money(g.target) + "</strong></div>" +
          '<div class="bar"><span style="width:' + pct.toFixed(1) + '%"></span></div>' +
          '<div class="muted">' + pct.toFixed(0) + "% there · " + money(g.target - g.saved) + " to go</div></div>";
      }).join("") +
      '<p><a class="btn ghost small" href="#/goals">All savings goals →</a></p></section>' +
      '<aside class="tip"><strong>Tip of the week:</strong> November spending is ' + money(6850 - t.spending - t.saved - 0) + ' under income after savings. ' +
      "Moving even $100 of that into the Japan trip would bring it past the halfway mark.</aside>" +
    "</div>" +
  "</div>";
}

export function renderTransactions(state, filter) {
  const q = (filter.q || "").toLowerCase();
  let list = [...state.transactions].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  if (filter.category && filter.category !== "all") list = list.filter((t) => t.category === filter.category || (filter.category === "income" && t.type === "income"));
  if (filter.type && filter.type !== "all") list = list.filter((t) => t.type === filter.type);
  if (q) list = list.filter((t) => t.desc.toLowerCase().includes(q) || t.date.includes(q));
  const editing = filter.editing ? state.transactions.find((t) => t.id === filter.editing) : null;

  const catOptions = ['<option value="all">All categories</option>']
    .concat(CATEGORIES.map((c) => '<option value="' + c.id + '"' + (filter.category === c.id ? " selected" : "") + ">" + esc(c.name) + "</option>"))
    .join("");

  return '' +
  '<div class="page-head"><h1>Transactions</h1>' +
  "<p>Every dollar in and out for " + MONTH + ". Add a new one below, or fix a mistake with Edit — the totals everywhere update at once.</p></div>" +
  '<section class="card" style="margin-bottom:1rem"><h2>' + (editing ? "Edit transaction" : "Add a transaction") + "</h2>" +
  '<form id="txForm"><input type="hidden" name="id" value="' + (editing ? esc(editing.id) : "") + '">' +
  '<div class="form-row"><div class="field"><label for="f-desc">Description</label>' +
  '<input id="f-desc" name="desc" required maxlength="120" placeholder="e.g. Weekly shop at Trader Joe\'s" value="' + (editing ? esc(editing.desc) : "") + '"></div>' +
  '<div class="field"><label for="f-amount">Amount ($)</label>' +
  '<input id="f-amount" name="amount" type="number" min="0.01" step="0.01" required placeholder="0.00" value="' + (editing ? editing.amount : "") + '"></div></div>' +
  '<div class="form-row"><div class="field"><label for="f-cat">Category</label><select id="f-cat" name="category">' +
  CATEGORIES.map((c) => '<option value="' + c.id + '"' + (editing && editing.category === c.id ? " selected" : "") + ">" + esc(c.name) + "</option>").join("") +
  '</select></div>' +
  '<div class="field"><label for="f-type">Type</label><select id="f-type" name="type">' +
  '<option value="expense"' + (editing && editing.type === "expense" ? " selected" : "") + '>Expense</option>' +
  '<option value="income"' + (editing && editing.type === "income" ? " selected" : "") + '>Income</option>' +
  '<option value="saving"' + (editing && editing.type === "saving" ? " selected" : "") + '>Saving transfer</option>' +
  '</select></div></div>' +
  '<div class="form-row"><div class="field"><label for="f-date">Date</label>' +
  '<input id="f-date" name="date" type="date" required value="' + (editing ? editing.date : "2026-11-29") + '"></div>' +
  '<div class="field" style="align-self:end"><button class="btn terra" type="submit">' + (editing ? "Save changes" : "Add transaction") + "</button> " +
  (editing ? '<button class="btn ghost" type="button" data-action="cancel-edit">Cancel</button>' : "") + "</div></div>" +
  '<p class="muted" id="txMsg" role="status"></p></form></section>' +
  '<section class="card"><h2>' + list.length + " transactions</h2>" +
  '<div class="toolbar"><div class="field"><label for="f-search">Search</label>' +
  '<input id="f-search" type="search" placeholder="Search description or date" value="' + esc(filter.q || "") + '"></div>' +
  '<div class="field"><label for="f-filter-cat">Category</label><select id="f-filter-cat">' + catOptions + "</select></div>" +
  '<div class="field"><label for="f-filter-type">Type</label><select id="f-filter-type">' +
  '<option value="all"' + (filter.type === "all" ? " selected" : "") + '>All types</option>' +
  '<option value="expense"' + (filter.type === "expense" ? " selected" : "") + '>Expenses</option>' +
  '<option value="income"' + (filter.type === "income" ? " selected" : "") + '>Income</option>' +
  '<option value="saving"' + (filter.type === "saving" ? " selected" : "") + '>Savings</option>' +
  "</select></div></div>" +
  '<div style="overflow-x:auto"><table><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th><th class="num">Manage</th></tr></thead><tbody>' +
  txRows(list) + "</tbody></table></div></section>";
}

export function renderBudget(state) {
  const t = totals(state);
  const spent = spentByCategory(state);
  const planned = Object.values(state.budgets).reduce((s, v) => s + v, 0);
  const cards = CATEGORIES.filter((c) => state.budgets[c.id] !== undefined).map((c) => {
    const plan = state.budgets[c.id];
    const actual = spent[c.id];
    const pct = (actual / plan) * 100;
    const left = plan - actual;
    return '<article class="card"><h3>' + esc(c.name) + '</h3>' +
      '<div class="bar-row"><span>Spent</span><strong>' + money(actual) + " of " + money(plan) + "</strong></div>" +
      '<div class="bar"><span class="' + progressClass(pct) + '" style="width:' + Math.min(100, pct).toFixed(1) + '%"></span></div>' +
      '<p class="muted">' + pct.toFixed(0) + "% of the monthly budget · " +
      (left >= 0 ? money(left) + " left" : '<span class="over-text">' + money(-left) + " over budget</span>") + "</p>" +
      '<form class="budget-form" data-category="' + c.id + '"><div class="form-row" style="grid-template-columns:1fr auto">' +
      '<div class="field"><label for="b-' + c.id + '">Monthly budget ($)</label>' +
      '<input id="b-' + c.id + '" name="amount" type="number" min="0" step="5" required value="' + plan + '"></div>' +
      '<div class="field" style="align-self:end"><button class="btn small" type="submit">Update</button></div>' +
      "</div></form></article>";
  }).join("");

  return '' +
  '<div class="page-head"><h1>Monthly budget</h1>' +
  "<p>What the Alvarez family planned to spend in " + MONTH + ", against what actually went out. " +
  "Change any number and the plan updates everywhere — dashboard, reports and the remaining balance.</p></div>" +
  '<div class="grid grid-3" style="margin-bottom:1rem">' +
  '<div class="card"><div class="stat-label">Planned spending</div><div class="big">' + money(planned) + '</div><div class="stat-sub">Across 9 categories</div></div>' +
  '<div class="card"><div class="stat-label">Actually spent</div><div class="big terra">' + money(t.spending) + '</div><div class="stat-sub">' + (planned - t.spending >= 0 ? money(planned - t.spending) + " under plan" : money(t.spending - planned) + " over plan") + '</div></div>' +
  '<div class="card"><div class="stat-label">Left after spending &amp; saving</div><div class="big">' + money(t.left) + '</div><div class="stat-sub">From ' + money(t.income) + " income</div></div>" +
  "</div>" +
  '<div class="grid grid-3">' + cards + "</div>" +
  '<p class="muted" style="margin-top:1rem">Savings are not a spending category: the $900 moved to the emergency fund is tracked on the <a href="#/goals">Goals</a> page instead.</p>';
}

export function renderGoals(state) {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  const cards = state.goals.map((g) => {
    const pct = (g.saved / g.target) * 100;
    return '<article class="card"><h3>' + esc(g.name) + "</h3>" +
      '<p class="muted">' + esc(g.note) + "</p>" +
      '<div class="goal-amount">' + money(g.saved) + ' <span class="muted" style="font-size:1rem">of ' + money(g.target) + "</span></div>" +
      '<div class="bar"><span style="width:' + Math.min(100, pct).toFixed(1) + '%"></span></div>' +
      '<p class="muted">' + pct.toFixed(0) + "% there · " + money(g.target - g.saved) + " to go</p>" +
      '<form class="goal-form" data-goal="' + esc(g.id) + '"><div class="form-row" style="grid-template-columns:1fr auto">' +
      '<div class="field"><label for="g-' + esc(g.id) + '">Add to this goal ($)</label>' +
      '<input id="g-' + esc(g.id) + '" name="amount" type="number" min="1" step="1" required placeholder="50"></div>' +
      '<div class="field" style="align-self:end"><button class="btn small terra" type="submit">Add money</button></div>' +
      "</div></form></article>";
  }).join("");

  return '' +
  '<div class="page-head"><h1>Savings goals</h1>' +
  "<p>Four things the family is saving for. Add money to any goal and its progress bar moves right away; " +
  "the totals below count everything saved so far.</p></div>" +
  '<div class="grid grid-2" style="margin-bottom:1rem">' +
  '<div class="card"><div class="stat-label">Saved across all goals</div><div class="big">' + money(totalSaved) + '</div><div class="stat-sub">' + Math.round((totalSaved / totalTarget) * 100) + "% of all targets combined</div></div>" +
  '<div class="card"><div class="stat-label">Still to save</div><div class="big terra">' + money(totalTarget - totalSaved) + '</div><div class="stat-sub">Across ' + state.goals.length + " goals</div></div>" +
  "</div>" +
  '<div class="grid grid-2">' + cards + "</div>" +
  '<section class="card" style="margin-top:1rem"><h2>Start a new goal</h2>' +
  '<form id="goalForm"><div class="form-row">' +
  '<div class="field"><label for="ng-name">Goal name</label><input id="ng-name" name="name" required maxlength="80" placeholder="e.g. Summer camp for Sofia"></div>' +
  '<div class="field"><label for="ng-target">Target amount ($)</label><input id="ng-target" name="target" type="number" min="10" step="10" required placeholder="1000"></div></div>' +
  '<div class="form-row"><div class="field"><label for="ng-saved">Already saved ($)</label><input id="ng-saved" name="saved" type="number" min="0" step="1" value="0"></div>' +
  '<div class="field"><label for="ng-note">Why it matters</label><input id="ng-note" name="note" maxlength="140" placeholder="e.g. Two weeks in July"></div></div>' +
  '<button class="btn terra" type="submit">Create goal</button> <span class="muted" id="goalMsg" role="status"></span></form></section>';
}

export function renderReports(state) {
  const t = totals(state);
  const spent = spentByCategory(state);
  const rows = CATEGORIES.filter((c) => spent[c.id] > 0 && c.id !== "savings")
    .map((c) => ({ c, amount: spent[c.id], share: (spent[c.id] / t.spending) * 100 }))
    .sort((a, b) => b.amount - a.amount);
  const biggest = rows[0];
  const avgMonth = SEED_HISTORY.reduce((s, m) => s + m.spending, 0) / SEED_HISTORY.length;
  const savedRate = ((t.saved / t.income) * 100).toFixed(1);

  return '' +
  '<div class="page-head"><h1>Reports</h1>' +
  "<p>Six months of the household's money at a glance. November is the calmest month since June — " +
  "spending is " + money(avgMonth - t.spending) + " below the six-month average.</p></div>" +
  '<section class="card" style="margin-bottom:1rem"><h2>Income vs spending — last 6 months</h2>' +
  '<canvas class="chart" id="barsChart" width="640" height="320" role="img" aria-label="Bar chart of income versus spending for the last six months"></canvas>' +
  '<p class="muted">Green bars are take-home income, terracotta bars are spending (savings transfers excluded). ' +
  "August was the priciest month: back-to-school costs pushed spending to " + money(4960) + ".</p></section>" +
  '<div class="grid grid-2">' +
  '<section class="card"><h2>November spending by category</h2>' +
  '<table><thead><tr><th>Category</th><th class="num">Amount</th><th class="num">Share</th></tr></thead><tbody>' +
  rows.map((r) =>
    "<tr><td>" + chipFor({ type: "expense", category: r.c.id }) + "</td>" +
    '<td class="num">' + money(r.amount) + '</td><td class="num">' + r.share.toFixed(1) + "%</td></tr>"
  ).join("") +
  '</tbody></table></section>' +
  '<section class="card"><h2>What the numbers say</h2>' +
  "<ul>" +
  "<li><strong>Biggest cost: " + esc(biggest.c.name) + ".</strong> " + money(biggest.amount) + " is " + biggest.share.toFixed(0) + "% of all November spending — rent dominates, as it should in a family budget.</li>" +
  "<li><strong>Savings rate: " + savedRate + "%.</strong> " + money(t.saved) + " of " + money(t.income) + " income went straight to the emergency fund.</li>" +
  "<li><strong>Dining out is under control.</strong> " + money(spent.dining) + " against a " + money(state.budgets.dining) + " budget, even with a birthday dinner in it.</li>" +
  "<li><strong>Groceries beat the plan.</strong> " + money(spent.groceries) + " spent of " + money(state.budgets.groceries) + " budgeted — bulk buying at Costco is paying off.</li>" +
  "<li><strong>Room to breathe.</strong> " + money(t.left) + " is still unallocated. The family could move half of it to the Japan trip and still keep a cushion.</li>" +
  "</ul>" +
  '<p><a class="btn ghost small" href="#/budget">Review the budget →</a></p></section>' +
  "</div>";
}
