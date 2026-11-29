// Hearth charts: small canvas charts drawn with plain 2D canvas, no libraries.
// Donut for spending by category, grouped bars for income vs spending by month.

function setupCanvas(canvas, width, height) {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  canvas.style.aspectRatio = width + " / " + height;
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, width, height);
  return ctx;
}

export function drawDonut(canvas, slices) {
  // slices: [{ label, value, color }] — slices with value 0 are skipped.
  const W = 460, H = 300;
  const ctx = setupCanvas(canvas, W, H);
  const shown = slices.filter((s) => s.value > 0);
  const total = shown.reduce((sum, s) => sum + s.value, 0);
  const cx = 150, cy = 150, rOuter = 118, rInner = 68;
  if (total <= 0) {
    ctx.fillStyle = "#5c6b60";
    ctx.font = "15px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("No spending yet", cx, cy);
    return;
  }
  let angle = -Math.PI / 2;
  for (const s of shown) {
    const sweep = (s.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, rOuter, angle, angle + sweep);
    ctx.closePath();
    ctx.fillStyle = s.color;
    ctx.fill();
    angle += sweep;
  }
  ctx.globalCompositeOperation = "destination-out";
  ctx.beginPath();
  ctx.arc(cx, cy, rInner, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = "#24312a";
  ctx.font = "bold 21px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("$" + Math.round(total).toLocaleString("en-US"), cx, cy - 4);
  ctx.fillStyle = "#5c6b60";
  ctx.font = "13px sans-serif";
  ctx.fillText("spent in Nov", cx, cy + 18);
  // Legend on the right.
  ctx.textAlign = "left";
  let y = 42;
  for (const s of shown) {
    ctx.fillStyle = s.color;
    ctx.fillRect(292, y - 10, 12, 12);
    ctx.fillStyle = "#24312a";
    ctx.font = "13px sans-serif";
    const pct = Math.round((s.value / total) * 100);
    ctx.fillText(s.label + "  " + pct + "%", 310, y + 1);
    y += 26;
  }
}

export function drawMonthBars(canvas, months) {
  // months: [{ month, income, spending }]
  const W = 640, H = 320;
  const ctx = setupCanvas(canvas, W, H);
  const maxV = Math.max.apply(null, months.map((m) => Math.max(m.income, m.spending))) * 1.08;
  const padL = 58, padB = 34, padT = 18;
  const plotW = W - padL - 14;
  const plotH = H - padT - padB;
  const n = months.length;
  const groupW = plotW / n;
  const barW = Math.min(30, (groupW - 26) / 2);
  ctx.strokeStyle = "#e6ddcb";
  ctx.fillStyle = "#5c6b60";
  ctx.font = "12px sans-serif";
  ctx.textAlign = "right";
  for (let g = 0; g <= 4; g++) {
    const v = (maxV / 4) * g;
    const y = padT + plotH - (v / maxV) * plotH;
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(W - 14, y);
    ctx.stroke();
    ctx.fillText("$" + Math.round(v / 1000) + "k", padL - 8, y + 4);
  }
  ctx.textAlign = "center";
  months.forEach((m, i) => {
    const gx = padL + i * groupW + groupW / 2;
    const hI = (m.income / maxV) * plotH;
    const hS = (m.spending / maxV) * plotH;
    ctx.fillStyle = "#1f4d3a";
    ctx.fillRect(gx - barW - 3, padT + plotH - hI, barW, hI);
    ctx.fillStyle = "#c96f3f";
    ctx.fillRect(gx + 3, padT + plotH - hS, barW, hS);
    ctx.fillStyle = "#24312a";
    ctx.font = "12px sans-serif";
    ctx.fillText(m.month, gx, H - 12);
  });
  // Legend.
  ctx.textAlign = "left";
  ctx.fillStyle = "#1f4d3a";
  ctx.fillRect(padL, 2, 12, 12);
  ctx.fillStyle = "#24312a";
  ctx.fillText("Income", padL + 18, 12);
  ctx.fillStyle = "#c96f3f";
  ctx.fillRect(padL + 86, 2, 12, 12);
  ctx.fillStyle = "#24312a";
  ctx.fillText("Spending", padL + 104, 12);
}
