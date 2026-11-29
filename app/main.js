// Hearth main: hash router, page rendering, and every control's behaviour.
// Routes: #/ dashboard, #/transactions, #/budget, #/goals, #/reports.
import { CATEGORIES, MONTH, SEED_HISTORY, loadState, money, resetState, saveState, spentByCategory } from "./data.js";
import { drawDonut, drawMonthBars } from "./charts.js";
import { renderBudget, renderDashboard, renderGoals, renderReports, renderTransactions } from "./views.js";

const view = document.getElementById("view");
let state = loadState();

// Transactions page filter lives in memory (not persisted).
const txFilter = { q: "", category: "all", type: "all", editing: null };

function setActiveNav(route) {
  document.querySelectorAll("[data-nav]").forEach((a) => {
    a.classList.toggle("active", a.dataset.nav === route);
  });
  const label = document.getElementById("monthLabel");
  if (label) label.textContent = MONTH;
}

function drawCharts(route) {
  if (route === "dashboard") {
    const canvas = document.getElementById("donutChart");
    if (canvas) {
      const spent = spentByCategory(state);
      drawDonut(canvas, CATEGORIES.filter((c) => c.id !== "savings").map((c) => ({
        label: c.name, value: spent[c.id] || 0, color: c.color,
      })));
    }
  }
  if (route === "reports") {
    const canvas = document.getElementById("barsChart");
    if (canvas) drawMonthBars(canvas, SEED_HISTORY);
  }
}

function render() {
  const hash = window.location.hash || "#/";
  const route = hash.replace(/^#\//, "").split("/")[0] || "dashboard";
  const known = ["dashboard", "transactions", "budget", "goals", "reports"];
  const page = known.includes(route) ? route : "dashboard";
  setActiveNav(page);
  if (page === "dashboard") view.innerHTML = renderDashboard(state);
  else if (page === "transactions") view.innerHTML = renderTransactions(state, txFilter);
  else if (page === "budget") view.innerHTML = renderBudget(state);
  else if (page === "goals") view.innerHTML = renderGoals(state);
  else view.innerHTML = renderReports(state);
  drawCharts(page);
  bindTransactions();
  bindBudget();
  bindGoals();
  window.scrollTo(0, 0);
}

function nextId(prefix) {
  return prefix + Date.now().toString(36) + Math.floor(Math.random() * 1000).toString(36);
}

// ---- transactions page ----
function bindTransactions() {
  const form = document.getElementById("txForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const desc = String(data.get("desc") || "").trim();
    const amount = Number(data.get("amount"));
    const category = String(data.get("category"));
    const type = String(data.get("type"));
    const date = String(data.get("date"));
    const msg = document.getElementById("txMsg");
    if (!desc || !Number.isFinite(amount) || amount <= 0 || !date) {
      if (msg) msg.textContent = "Please fill in a description, a positive amount and a date.";
      return;
    }
    const id = String(data.get("id") || "");
    if (id) {
      const tx = state.transactions.find((t) => t.id === id);
      if (tx) Object.assign(tx, { desc, amount, category, type, date });
      if (msg) msg.textContent = "Transaction updated.";
    } else {
      state.transactions.push({ id: nextId("t"), desc, amount, category, type, date });
      if (msg) msg.textContent = "Added “" + desc + "” (" + money(amount) + ").";
    }
    txFilter.editing = null;
    saveState(state);
    render();
    const after = document.getElementById("txMsg");
    if (after && msg) after.textContent = msg.textContent;
  });

  const search = document.getElementById("f-search");
  if (search) search.addEventListener("input", () => { txFilter.q = search.value; render(); const el = document.getElementById("f-search"); if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); } });
  const fcat = document.getElementById("f-filter-cat");
  if (fcat) fcat.addEventListener("change", () => { txFilter.category = fcat.value; render(); });
  const ftype = document.getElementById("f-filter-type");
  if (ftype) ftype.addEventListener("change", () => { txFilter.type = ftype.value; render(); });
}

// ---- budget page ----
function bindBudget() {
  document.querySelectorAll(".budget-form").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const amount = Number(new FormData(form).get("amount"));
      const cat = form.dataset.category;
      if (!Number.isFinite(amount) || amount < 0 || !cat) return;
      state.budgets[cat] = amount;
      saveState(state);
      render();
    });
  });
}

// ---- goals page ----
function bindGoals() {
  document.querySelectorAll(".goal-form").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const amount = Number(new FormData(form).get("amount"));
      const goal = state.goals.find((g) => g.id === form.dataset.goal);
      if (!goal || !Number.isFinite(amount) || amount <= 0) return;
      goal.saved = Math.round((goal.saved + amount) * 100) / 100;
      saveState(state);
      render();
    });
  });
  const form = document.getElementById("goalForm");
  if (form) form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const target = Number(data.get("target"));
    const saved = Number(data.get("saved") || 0);
    const note = String(data.get("note") || "").trim() || "A new goal for the family.";
    const msg = document.getElementById("goalMsg");
    if (!name || !Number.isFinite(target) || target <= 0) {
      if (msg) msg.textContent = "Give the goal a name and a target above $0.";
      return;
    }
    state.goals.push({ id: nextId("g"), name, note, target, saved: Math.max(0, saved) });
    saveState(state);
    render();
    const after = document.getElementById("goalMsg");
    if (after) after.textContent = "Goal “" + name + "” created.";
  });
}

// ---- global clicks: edit / delete / cancel / reset ----
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action]");
  if (btn) {
    const action = btn.dataset.action;
    if (action === "edit-tx") {
      txFilter.editing = btn.dataset.id;
      render();
      const desc = document.getElementById("f-desc");
      if (desc) desc.focus();
    } else if (action === "delete-tx") {
      state.transactions = state.transactions.filter((t) => t.id !== btn.dataset.id);
      saveState(state);
      render();
    } else if (action === "cancel-edit") {
      txFilter.editing = null;
      render();
    }
    return;
  }
  if (e.target && e.target.id === "resetDemo") {
    state = resetState();
    txFilter.q = ""; txFilter.category = "all"; txFilter.type = "all"; txFilter.editing = null;
    saveState(state);
    render();
  }
});

window.addEventListener("hashchange", render);

render();
