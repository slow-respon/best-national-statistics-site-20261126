// charts.js — grafik kanvas kecil tanpa pustaka luar.
// drawLineChart(canvas, series) dan drawBarChart(canvas, series) menggambar
// sumbu, grid, label tahun dan nilai. Semua angka berasal dari data.js.

const INK = '#123332';
const GRID = '#d9e2df';
const TEAL = '#0e6b62';
const AMBER = '#d98a1f';
const RED = '#b3402e';

function setup(canvas, height) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || canvas.parentElement.clientWidth || 640;
  const h = height || 260;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  canvas.style.height = `${h}px`;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.font = '12px system-ui, -apple-system, sans-serif';
  ctx.fillStyle = INK;
  ctx.strokeStyle = GRID;
  ctx.lineWidth = 1;
  return { ctx, w, h };
}

function axes(ctx, w, h, pad, min, max) {
  const plotW = w - pad.l - pad.r;
  const plotH = h - pad.t - pad.b;
  ctx.strokeStyle = GRID;
  ctx.beginPath();
  ctx.moveTo(pad.l, pad.t);
  ctx.lineTo(pad.l, pad.t + plotH);
  ctx.lineTo(pad.l + plotW, pad.t + plotH);
  ctx.stroke();
  const ticks = 4;
  ctx.fillStyle = '#5c6b68';
  ctx.textAlign = 'right';
  for (let i = 0; i <= ticks; i++) {
    const v = min + ((max - min) * i) / ticks;
    const y = pad.t + plotH - (plotH * i) / ticks;
    ctx.fillText(formatTick(v), pad.l - 8, y + 4);
    if (i > 0) {
      ctx.strokeStyle = '#eef2f0';
      ctx.beginPath();
      ctx.moveTo(pad.l, y);
      ctx.lineTo(pad.l + plotW, y);
      ctx.stroke();
    }
  }
  return { plotW, plotH };
}

function formatTick(v) {
  if (Math.abs(v) >= 100) return String(Math.round(v));
  if (Number.isInteger(v)) return String(v);
  return v.toFixed(1).replace('.', ',');
}

export function drawLineChart(canvas, series, color) {
  const { ctx, w, h } = setup(canvas, 260);
  const pad = { t: 14, r: 16, b: 26, l: 52 };
  const vals = series.values;
  let min = Math.min(...vals);
  let max = Math.max(...vals);
  if (min > 0) min = Math.max(0, min - (max - min) * 0.25);
  if (max <= 0) max = 0;
  const span = max - min || 1;
  const { plotW, plotH } = axes(ctx, w, h, pad, min, max);
  const x = (i) => pad.l + (plotW * i) / (vals.length - 1);
  const y = (v) => pad.t + plotH - ((v - min) / span) * plotH;
  ctx.strokeStyle = color || TEAL;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  vals.forEach((v, i) => (i === 0 ? ctx.moveTo(x(i), y(v)) : ctx.lineTo(x(i), y(v))));
  ctx.stroke();
  ctx.fillStyle = color || TEAL;
  vals.forEach((v, i) => {
    ctx.beginPath();
    ctx.arc(x(i), y(v), 3.5, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = INK;
  ctx.textAlign = 'center';
  series.labels.forEach((lb, i) => ctx.fillText(lb, x(i), h - 8));
  const last = vals.length - 1;
  ctx.textAlign = 'left';
  ctx.fillStyle = '#5c6b68';
  ctx.fillText(`${String(vals[last]).replace('.', ',')} ${series.unit}`, pad.l + 4, pad.t + 12);
}

export function drawBarChart(canvas, series, color) {
  const { ctx, w, h } = setup(canvas, 260);
  const pad = { t: 14, r: 16, b: 26, l: 52 };
  const vals = series.values;
  let min = Math.min(0, ...vals);
  let max = Math.max(...vals);
  const span = max - min || 1;
  const { plotW, plotH } = axes(ctx, w, h, pad, min, max);
  const slot = plotW / vals.length;
  const barW = Math.min(44, slot * 0.62);
  const zeroY = pad.t + plotH - ((0 - min) / span) * plotH;
  vals.forEach((v, i) => {
    const bx = pad.l + slot * i + (slot - barW) / 2;
    const by = v >= 0 ? pad.t + plotH - ((v - min) / span) * plotH : zeroY;
    const bh = Math.abs(((v - 0) / span) * plotH);
    ctx.fillStyle = v < 0 ? RED : color || TEAL;
    ctx.fillRect(bx, by, barW, Math.max(2, bh));
    ctx.fillStyle = INK;
    ctx.textAlign = 'center';
    ctx.fillText(String(v).replace('.', ','), bx + barW / 2, by - 6);
  });
  ctx.fillStyle = INK;
  series.labels.forEach((lb, i) => {
    ctx.textAlign = 'center';
    ctx.fillText(lb, pad.l + slot * i + slot / 2, h - 8);
  });
}

export function drawHBar(canvas, rows, color) {
  const { ctx, w, h } = setup(canvas, 300);
  const pad = { t: 10, r: 46, b: 10, l: 128 };
  const max = Math.max(...rows.map((r) => r.value));
  const rowH = (h - pad.t - pad.b) / rows.length;
  rows.forEach((r, i) => {
    const y = pad.t + rowH * i + rowH * 0.18;
    const bh = rowH * 0.58;
    const bw = ((w - pad.l - pad.r) * r.value) / max;
    ctx.fillStyle = '#5c6b68';
    ctx.textAlign = 'right';
    ctx.fillText(r.label, pad.l - 8, y + bh / 2 + 4);
    ctx.fillStyle = color || AMBER;
    ctx.fillRect(pad.l, y, bw, bh);
    ctx.fillStyle = INK;
    ctx.textAlign = 'left';
    ctx.fillText(`${String(r.value).replace('.', ',')} ${r.unit || ''}`, pad.l + bw + 6, y + bh / 2 + 4);
  });
}
