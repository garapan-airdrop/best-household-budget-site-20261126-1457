// Hearth data: the Alvarez household's November 2026 figures, plus persistence.
// All money is US dollars. Spending excludes savings transfers; income is take-home pay.

export const MONTH = "November 2026";

export const CATEGORIES = [
  { id: "housing", name: "Housing", color: "#33517a" },
  { id: "groceries", name: "Groceries", color: "#5a8a3c" },
  { id: "utilities", name: "Utilities", color: "#c08a1e" },
  { id: "transport", name: "Transport", color: "#3d6b8e" },
  { id: "dining", name: "Dining out", color: "#c96f3f" },
  { id: "entertainment", name: "Entertainment", color: "#7a5a9e" },
  { id: "health", name: "Health", color: "#2e8a76" },
  { id: "kids", name: "Kids & school", color: "#b34a72" },
  { id: "clothing", name: "Clothing", color: "#8a7a4a" },
  { id: "savings", name: "Savings", color: "#1f4d3a" },
];

export const SEED_BUDGETS = {
  housing: 1850, groceries: 720, utilities: 310, transport: 380,
  dining: 240, entertainment: 150, health: 220, kids: 300, clothing: 120,
};

// type: "income" | "expense" | "saving". Savings transfers are set aside, not spent.
export const SEED_TRANSACTIONS = [
  { id: "t01", date: "2026-11-01", desc: "Monthly rent — Maple Court apartment", amount: 1850.00, category: "housing", type: "expense" },
  { id: "t02", date: "2026-11-02", desc: "Whole Foods — weekly shop", amount: 142.60, category: "groceries", type: "expense" },
  { id: "t03", date: "2026-11-03", desc: "Electric bill — City Power", amount: 96.40, category: "utilities", type: "expense" },
  { id: "t04", date: "2026-11-04", desc: "Gas fill-up — Shell on 5th", amount: 48.20, category: "transport", type: "expense" },
  { id: "t05", date: "2026-11-05", desc: "Maya Alvarez — salary (teaching)", amount: 4200.00, category: "income", type: "income" },
  { id: "t06", date: "2026-11-06", desc: "Trader Joe's — weekly shop", amount: 118.35, category: "groceries", type: "expense" },
  { id: "t07", date: "2026-11-07", desc: "Internet — Fiber 300 Mbps", amount: 79.99, category: "utilities", type: "expense" },
  { id: "t08", date: "2026-11-08", desc: "Movie night — cinema tickets x4", amount: 46.00, category: "entertainment", type: "expense" },
  { id: "t09", date: "2026-11-09", desc: "Daniel Alvarez — salary (workshop)", amount: 2350.00, category: "income", type: "income" },
  { id: "t10", date: "2026-11-10", desc: "Pharmacy — cold medicine & vitamins", amount: 32.45, category: "health", type: "expense" },
  { id: "t11", date: "2026-11-11", desc: "School lunch fees — Sofia & Leo", amount: 64.50, category: "kids", type: "expense" },
  { id: "t12", date: "2026-11-12", desc: "Costco — bulk groceries & paper goods", amount: 186.20, category: "groceries", type: "expense" },
  { id: "t13", date: "2026-11-13", desc: "Bus passes — monthly, x2", amount: 72.00, category: "transport", type: "expense" },
  { id: "t14", date: "2026-11-14", desc: "Pizza night — family dinner", amount: 38.50, category: "dining", type: "expense" },
  { id: "t15", date: "2026-11-15", desc: "Water bill — City Water", amount: 58.76, category: "utilities", type: "expense" },
  { id: "t16", date: "2026-11-16", desc: "Kids' winter shoes — Leo", amount: 86.30, category: "clothing", type: "expense" },
  { id: "t17", date: "2026-11-17", desc: "Freelance design — Maya, weekend project", amount: 300.00, category: "income", type: "income" },
  { id: "t18", date: "2026-11-18", desc: "Mobile plan — family, 4 lines", amount: 49.00, category: "utilities", type: "expense" },
  { id: "t19", date: "2026-11-19", desc: "Dentist checkup — Sofia", amount: 63.75, category: "health", type: "expense" },
  { id: "t20", date: "2026-11-20", desc: "Farmers market — vegetables & eggs", amount: 74.25, category: "groceries", type: "expense" },
  { id: "t21", date: "2026-11-21", desc: "Sushi dinner — Daniel's birthday", amount: 86.40, category: "dining", type: "expense" },
  { id: "t22", date: "2026-11-22", desc: "Streaming subscriptions — Nov", amount: 32.90, category: "entertainment", type: "expense" },
  { id: "t23", date: "2026-11-23", desc: "After-school club — Leo, robotics", amount: 120.00, category: "kids", type: "expense" },
  { id: "t24", date: "2026-11-24", desc: "Fuel — highway trip to grandma's", amount: 98.00, category: "transport", type: "expense" },
  { id: "t25", date: "2026-11-25", desc: "Groceries — Thanksgiving week", amount: 91.00, category: "groceries", type: "expense" },
  { id: "t26", date: "2026-11-26", desc: "Thanksgiving dinner supplies", amount: 73.85, category: "dining", type: "expense" },
  { id: "t27", date: "2026-11-27", desc: "Bookstore & board game — family night", amount: 53.50, category: "entertainment", type: "expense" },
  { id: "t28", date: "2026-11-28", desc: "Transfer to emergency fund", amount: 900.00, category: "savings", type: "saving" },
  { id: "t29", date: "2026-11-29", desc: "School supplies — Sofia, art class", amount: 90.40, category: "kids", type: "expense" },
  { id: "t30", date: "2026-11-24", desc: "Car insurance — monthly premium", amount: 124.40, category: "transport", type: "expense" },
];

export const SEED_GOALS = [
  { id: "g1", name: "Emergency fund", note: "Six months of essentials, for peace of mind.", target: 12000, saved: 8450 },
  { id: "g2", name: "Family trip to Japan", note: "Two weeks in spring: Tokyo, Kyoto and the coast.", target: 4500, saved: 2180 },
  { id: "g3", name: "New family car", note: "Replace the 2012 wagon before next winter.", target: 18000, saved: 5600 },
  { id: "g4", name: "Kids' college fund", note: "A little every month for Sofia and Leo.", target: 25000, saved: 9750 },
];

// Income vs spending for the last six months (spending excludes savings transfers).
export const SEED_HISTORY = [
  { month: "Jun 2026", income: 6700, spending: 4120 },
  { month: "Jul 2026", income: 6850, spending: 4480 },
  { month: "Aug 2026", income: 6900, spending: 4960 },
  { month: "Sep 2026", income: 6850, spending: 4210 },
  { month: "Oct 2026", income: 6850, spending: 4540 },
  { month: "Nov 2026", income: 6850, spending: 3878 },
];

const KEY = "hearth-budget-v1";

export function seedState() {
  return {
    budgets: { ...SEED_BUDGETS },
    transactions: SEED_TRANSACTIONS.map((t) => ({ ...t })),
    goals: SEED_GOALS.map((g) => ({ ...g })),
  };
}

export function loadState() {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return seedState();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.transactions) || !Array.isArray(parsed.goals)) return seedState();
    return parsed;
  } catch {
    return seedState();
  }
}

export function saveState(state) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage full or unavailable: the page still works for this visit.
  }
}

export function resetState() {
  try { window.localStorage.removeItem(KEY); } catch { /* ignore */ }
  return seedState();
}

export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) || { id, name: id, color: "#5c6b60" };
}

export function money(n) {
  return "$" + Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function moneyShort(n) {
  if (Math.abs(n) >= 1000) return "$" + (n / 1000).toFixed(1) + "k";
  return "$" + Math.round(n);
}

export function totals(state) {
  let income = 0, spending = 0, saved = 0;
  for (const t of state.transactions) {
    if (t.type === "income") income += t.amount;
    else if (t.type === "saving") saved += t.amount;
    else spending += t.amount;
  }
  return { income, spending, saved, left: income - spending - saved };
}

export function spentByCategory(state) {
  const out = {};
  for (const c of CATEGORIES) out[c.id] = 0;
  for (const t of state.transactions) {
    if (t.type === "expense" && out[t.category] !== undefined) out[t.category] += t.amount;
  }
  return out;
}

export function fmtDate(iso) {
  const d = new Date(iso + "T12:00:00");
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}
