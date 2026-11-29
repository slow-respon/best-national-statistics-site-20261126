// main.js — router hash dan tampilan halaman NusaStat.
// Semua halaman dirender dari data.js; tidak ada permintaan jaringan.

import { HEADLINE, SERIES, PROVINCES, ISLANDS, FACTS, SOURCES, META } from './data.js';
import { drawLineChart, drawBarChart, drawHBar } from './charts.js';

const view = document.getElementById('view');

function card(item) {
  return `<article class="stat-card"><p class="stat-label">${item.label}</p>
    <p class="stat-value">${item.value}</p>
    <p class="stat-sub">${item.sub}</p>
    <p class="stat-src">Sumber: ${item.source}, ${META.year}</p></article>`;
}

function factRows(rows) {
  return rows.map((r) => `<tr><th scope="row">${r.k}</th><td>${r.v}</td><td class="src">${r.s}</td></tr>`).join('');
}

function chartBox(id, title, source) {
  return `<section class="chart-box"><h3>${title}</h3>
    <canvas id="${id}" role="img" aria-label="${title}"></canvas>
    <p class="src">Sumber: ${source}</p></section>`;
}

function pageOverview() {
  return `<h1>Indonesia dalam angka</h1>
  <p class="lede">Ringkasan statistik nasional Indonesia ${META.year}: penduduk, ekonomi,
  pekerjaan, kemiskinan, dan pembangunan manusia — setiap angka beserta sumber dan tahunnya.</p>
  <section class="stat-grid">${HEADLINE.map(card).join('')}</section>
  ${chartBox('c-penduduk', SERIES.penduduk.title, SERIES.penduduk.source)}
  <section class="two-col">
    <div><h2>Yang perlu diketahui</h2>
      <ul class="bullets">
        <li>Indonesia adalah negara berpenduduk terbesar ke-4 di dunia (281,6 juta jiwa, BPS 2024).</li>
        <li>Ekonomi tumbuh 5,03% pada 2024; PDB per kapita Rp78,62 juta (≈ US$4.960).</li>
        <li>Inflasi Desember 2024 hanya 1,57% — terendah dalam enam tahun terakhir.</li>
        <li>Kemiskinan turun ke 8,57% (September 2024), terendah sejak krisis 1998.</li>
        <li>IPM 2024 mencapai 75,02 — kategori tinggi menurut BPS.</li>
      </ul></div>
    <div><h2>Sebaran penduduk</h2>
      <table class="facts"><tbody>${ISLANDS.map((i) => `<tr><th scope="row">${i.name}</th><td>${i.share}%</td><td>±${i.pop} jt jiwa</td></tr>`).join('')}</tbody></table>
      <p class="src">Sumber: BPS, 2024 (angka dibulatkan).</p></div>
  </section>`;
}

function pagePenduduk() {
  return `<h1>Penduduk</h1>
  <p class="lede">281,6 juta jiwa pada pertengahan 2024 (BPS). Jawa menampung 55% penduduk
  di atas 7% luas daratan; 38 provinsi tersebar dari Aceh sampai Papua.</p>
  ${chartBox('c-penduduk', SERIES.penduduk.title, SERIES.penduduk.source)}
  <section><h2>Angka kunci</h2>
    <table class="facts"><tbody>${factRows(FACTS.penduduk)}</tbody></table></section>
  <section><h2>Penduduk per pulau</h2>
    <canvas id="c-pulau" role="img" aria-label="Penduduk per pulau"></canvas>
    <p class="src">Sumber: BPS, 2024 (angka dibulatkan).</p></section>`;
}

let econMetric = 'pdbTumbuh';
function pageEkonomi() {
  const tabs = [
    ['pdbTumbuh', 'Pertumbuhan PDB'],
    ['inflasi', 'Inflasi'],
    ['pengangguran', 'Pengangguran'],
    ['kemiskinan', 'Kemiskinan'],
  ];
  return `<h1>Ekonomi</h1>
  <p class="lede">PDB 2024 mencapai Rp22.139 triliun dengan pertumbuhan 5,03%.
  Pilih indikator di bawah untuk melihat tren enam tahun terakhir.</p>
  <div class="tabs" role="tablist">${tabs.map(([k, label]) => `<button role="tab" data-metric="${k}" class="${k === econMetric ? 'active' : ''}">${label}</button>`).join('')}</div>
  <div id="econ-chart"></div>
  <section><h2>Angka kunci</h2>
    <table class="facts"><tbody>${factRows(FACTS.ekonomi)}</tbody></table></section>`;
}

function pageSosial() {
  return `<h1>Kesehatan &amp; pembangunan manusia</h1>
  <p class="lede">IPM 2024 sebesar 75,02 (BPS) dan umur harapan hidup 74,1 tahun.
  Kemiskinan menurun, tetapi kesenjangan kota–desa masih lebar.</p>
  ${chartBox('c-miskin', SERIES.kemiskinan.title, SERIES.kemiskinan.source)}
  <section><h2>Angka kunci</h2>
    <table class="facts"><tbody>${factRows(FACTS.sosial)}</tbody></table></section>`;
}

function pageProvinsi() {
  return `<h1>Provinsi</h1>
  <p class="lede">Indonesia punya 38 provinsi. Enam provinsi terbesar menampung lebih dari
  separuh penduduk. Ketik nama provinsi untuk menyaring tabel.</p>
  <label class="search">Cari provinsi
    <input id="prov-search" type="search" placeholder="mis. Jawa Barat" autocomplete="off"></label>
  <table class="facts" id="prov-table"><thead><tr><th>Provinsi</th><th>Ibu kota</th><th>Penduduk 2024</th></tr></thead>
  <tbody></tbody></table>
  <p class="src">Sumber: BPS, 2024 (perkiraan, dibulatkan ke 0,1 juta).</p>
  <section><h2>Provinsi terbesar</h2>
    <canvas id="c-prov" role="img" aria-label="Provinsi terbesar"></canvas></section>`;
}

function renderProvinces(filter) {
  const q = (filter || '').trim().toLowerCase();
  const rows = PROVINCES.filter((p) => p.name.toLowerCase().includes(q));
  const tbody = document.querySelector('#prov-table tbody');
  if (!tbody) return;
  tbody.innerHTML = rows.length
    ? rows.map((p) => `<tr><td>${p.name}</td><td>${p.capital}</td><td>±${p.pop} jt jiwa</td></tr>`).join('')
    : `<tr><td colspan="3">Tidak ada provinsi yang cocok dengan “${filter}”.</td></tr>`;
}

function pageSumber() {
  return `<h1>Sumber data</h1>
  <p class="lede">Setiap angka di situs ini berasal dari publikasi resmi. Tahun yang tertulis
  adalah tahun data, bukan tahun akses.</p>
  <table class="facts"><tbody>${SOURCES.map((s) => `<tr><th scope="row">${s.name}</th><td>${s.note}</td></tr>`).join('')}</tbody></table>
  <p>Diperbarui ${META.updated}. NusaStat bukan situs resmi pemerintah dan tidak
  berafiliasi dengan BPS atau instansi mana pun.</p>`;
}

const ROUTES = {
  '/': pageOverview,
  '/penduduk': pagePenduduk,
  '/ekonomi': pageEkonomi,
  '/kesehatan': pageSosial,
  '/provinsi': pageProvinsi,
  '/sumber': pageSumber,
};

function drawCharts(route) {
  if (route === '/') {
    const c = document.getElementById('c-penduduk');
    if (c) drawLineChart(c, SERIES.penduduk);
  } else if (route === '/penduduk') {
    const c = document.getElementById('c-penduduk');
    if (c) drawLineChart(c, SERIES.penduduk);
    const p = document.getElementById('c-pulau');
    if (p) drawHBar(p, ISLANDS.map((i) => ({ label: i.name, value: i.pop, unit: 'jt' })));
  } else if (route === '/ekonomi') {
    const host = document.getElementById('econ-chart');
    if (host) {
      const s = SERIES[econMetric];
      host.innerHTML = chartBox('c-econ', s.title, s.source);
      const c = document.getElementById('c-econ');
      if (c) (econMetric === 'pdbTumbuh' ? drawBarChart : drawLineChart)(c, s);
    }
  } else if (route === '/kesehatan') {
    const c = document.getElementById('c-miskin');
    if (c) drawLineChart(c, SERIES.kemiskinan);
  } else if (route === '/provinsi') {
    const c = document.getElementById('c-prov');
    if (c) drawHBar(c, PROVINCES.slice(0, 6).map((p) => ({ label: p.name, value: p.pop, unit: 'jt' })));
  }
}

function render() {
  const route = (location.hash || '#/').slice(1) || '/';
  const fn = ROUTES[route] || ROUTES['/'];
  view.innerHTML = fn();
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === `#${route}`);
  });
  if (route === '/provinsi') {
    renderProvinces('');
    const input = document.getElementById('prov-search');
    input.addEventListener('input', () => renderProvinces(input.value));
  }
  if (route === '/ekonomi') {
    document.querySelectorAll('.tabs button').forEach((b) => {
      b.addEventListener('click', () => {
        econMetric = b.dataset.metric;
        render();
      });
    });
  }
  requestAnimationFrame(() => drawCharts(route));
}

window.addEventListener('hashchange', render);
render();
