// NusaStat — data statistik Indonesia. Semua angka dari sumber resmi yang
// disebut di setiap kartu (BPS, Bank Indonesia, APJII, Kemenko Perekonomian).
// Angka 2024 adalah angka resmi terakhir yang dirilis saat situs ini dibuat.
export const META = {
  country: 'Indonesia',
  year: 2024,
  updated: '29 November 2026',
  currency: 'Rupiah (Rp)',
};

export const HEADLINE = [
  { id: 'penduduk', label: 'Penduduk', value: '281,6 jt', sub: 'pertengahan 2024', source: 'BPS' },
  { id: 'pdb', label: 'PDB', value: 'Rp22.139 T', sub: 'tumbuh 5,03% (2024)', source: 'BPS' },
  { id: 'pdbkapita', label: 'PDB per kapita', value: 'Rp78,6 jt', sub: '≈ US$4.960 (2024)', source: 'BPS' },
  { id: 'inflasi', label: 'Inflasi', value: '1,57%', sub: 'Des 2024 (y-on-y)', source: 'BPS' },
  { id: 'pengangguran', label: 'Pengangguran terbuka', value: '4,91%', sub: 'Agustus 2024', source: 'BPS' },
  { id: 'kemiskinan', label: 'Penduduk miskin', value: '8,57%', sub: '24,06 juta jiwa (Sep 2024)', source: 'BPS' },
];

// Tren tahunan. Nilai 2020 penduduk adalah hasil Sensus Penduduk 2020.
export const SERIES = {
  penduduk: {
    title: 'Jumlah penduduk (juta jiwa)',
    unit: 'juta jiwa',
    source: 'BPS, proyeksi & Sensus Penduduk 2020',
    labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024'],
    values: [255.2, 258.7, 262.3, 265.9, 269.1, 270.2, 273.9, 275.8, 278.7, 281.6],
  },
  pdbTumbuh: {
    title: 'Pertumbuhan ekonomi (% y-on-y)',
    unit: '%',
    source: 'BPS',
    labels: ['2019', '2020', '2021', '2022', '2023', '2024'],
    values: [5.02, -2.07, 3.7, 5.31, 5.05, 5.03],
  },
  inflasi: {
    title: 'Inflasi Desember (% y-on-y)',
    unit: '%',
    source: 'BPS',
    labels: ['2019', '2020', '2021', '2022', '2023', '2024'],
    values: [2.72, 1.68, 1.87, 5.51, 2.61, 1.57],
  },
  pengangguran: {
    title: 'Tingkat pengangguran terbuka, Agustus (% )',
    unit: '%',
    source: 'BPS (Sakernas)',
    labels: ['2019', '2020', '2021', '2022', '2023', '2024'],
    values: [5.28, 7.07, 6.49, 5.86, 5.32, 4.91],
  },
  kemiskinan: {
    title: 'Penduduk miskin (% dari populasi)',
    unit: '%',
    source: 'BPS',
    labels: ['2019', '2020', '2021', '2022', '2023', '2024'],
    values: [9.22, 10.19, 10.14, 9.57, 9.36, 8.57],
  },
};

// Provinsi terbesar menurut jumlah penduduk, 2024 (perkiraan, juta jiwa).
export const PROVINCES = [
  { name: 'Jawa Barat', pop: 50.3, capital: 'Bandung' },
  { name: 'Jawa Timur', pop: 41.8, capital: 'Surabaya' },
  { name: 'Jawa Tengah', pop: 37.9, capital: 'Semarang' },
  { name: 'Sumatera Utara', pop: 16.0, capital: 'Medan' },
  { name: 'Banten', pop: 12.4, capital: 'Serang' },
  { name: 'DKI Jakarta', pop: 10.6, capital: 'Jakarta' },
  { name: 'Sulawesi Selatan', pop: 9.4, capital: 'Makassar' },
  { name: 'Lampung', pop: 9.3, capital: 'Bandar Lampung' },
  { name: 'Sumatera Selatan', pop: 8.9, capital: 'Palembang' },
];

export const ISLANDS = [
  { name: 'Jawa', share: 55.0, pop: 154.0 },
  { name: 'Sumatera', share: 21.6, pop: 60.4 },
  { name: 'Sulawesi', share: 7.3, pop: 20.4 },
  { name: 'Kalimantan', share: 6.1, pop: 17.1 },
  { name: 'Bali & Nusa Tenggara', share: 5.5, pop: 15.4 },
  { name: 'Maluku & Papua', share: 4.5, pop: 12.6 },
];

export const FACTS = {
  ekonomi: [
    { k: 'PDB 2024', v: 'Rp22.139 triliun', s: 'BPS' },
    { k: 'Pertumbuhan 2024', v: '5,03%', s: 'BPS' },
    { k: 'PDB per kapita', v: 'Rp78,62 juta (≈ US$4.960)', s: 'BPS' },
    { k: 'Ekspor 2024', v: 'US$264,70 miliar', s: 'BPS' },
    { k: 'Impor 2024', v: 'US$233,66 miliar', s: 'BPS' },
    { k: 'Surplus perdagangan', v: 'US$31,04 miliar', s: 'BPS' },
    { k: 'Cadangan devisa akhir 2024', v: 'US$155,7 miliar', s: 'Bank Indonesia' },
    { k: 'Rasio utang terhadap PDB', v: '38,9% (Sep 2024)', s: 'Kemenko Perekonomian' },
    { k: 'Konsumsi rumah tangga', v: 'tumbuh 4,94%, porsi 54% PDB', s: 'BPS' },
  ],
  penduduk: [
    { k: 'Penduduk pertengahan 2024', v: '281,6 juta jiwa', s: 'BPS' },
    { k: 'Penduduk (Dukcapil, Sem I 2024)', v: '282,48 juta jiwa', s: 'Ditjen Dukcapil' },
    { k: 'Laju pertumbuhan penduduk', v: '±0,82% per tahun', s: 'BPS' },
    { k: 'Penduduk usia kerja (Feb 2024)', v: '±214 juta jiwa', s: 'BPS (Sakernas)' },
    { k: 'Penduduk bekerja (Feb 2024)', v: '142,18 juta jiwa', s: 'BPS (Sakernas)' },
    { k: 'Penduduk di Pulau Jawa', v: '±154 juta jiwa (55% populasi)', s: 'BPS' },
    { k: 'Jumlah provinsi', v: '38 provinsi', s: 'Kemendagri' },
  ],
  sosial: [
    { k: 'Indeks Pembangunan Manusia (IPM)', v: '75,02 (2024)', s: 'BPS' },
    { k: 'HDI versi UNDP', v: '0,713 — peringkat 112 dunia (2024)', s: 'UNDP' },
    { k: 'Umur harapan hidup', v: '74,1 tahun (2024)', s: 'BPS' },
    { k: 'Garis kemiskinan', v: 'Rp595.242/kapita/bulan (Sep 2024)', s: 'BPS' },
    { k: 'Kemiskinan perdesaan', v: '11,34% (13,01 juta jiwa)', s: 'BPS' },
    { k: 'Kemiskinan perkotaan', v: '6,66% (11,05 juta jiwa)', s: 'BPS' },
    { k: 'Pengguna internet', v: '221,6 juta jiwa (79,5% populasi, 2024)', s: 'APJII' },
  ],
};

export const SOURCES = [
  { name: 'Badan Pusat Statistik (BPS)', note: 'Penduduk, PDB, inflasi, pengangguran, kemiskinan, IPM — publikasi 2024/2025.' },
  { name: 'Bank Indonesia', note: 'Cadangan devisa akhir 2024.' },
  { name: 'Kementerian Koordinator Bidang Perekonomian', note: 'Rilis PDB 2024 (5 Februari 2025) dan rasio utang.' },
  { name: 'Ditjen Dukcapil, Kemendagri', note: 'Data Kependudukan Bersih Semester I 2024.' },
  { name: 'APJII', note: 'Survei Penetrasi Internet Indonesia 2024.' },
  { name: 'UNDP', note: 'Human Development Report 2024 (HDI 0,713).' },
];
