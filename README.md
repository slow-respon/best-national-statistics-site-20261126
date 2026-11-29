# NusaStat — Statistik Indonesia 2024

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/slow-respon/best-national-statistics-site-20261126/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/slow-respon/best-national-statistics-site-20261126/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Situs statistik nasional Indonesia: penduduk, ekonomi, pekerjaan, kemiskinan,
dan pembangunan manusia — setiap angka beserta sumber dan tahunnya.

## Yang ada di dalam

- **Ringkasan** — enam angka kunci 2024 plus tren penduduk 2015–2024.
- **Penduduk** — tren penduduk, angka kunci, dan sebaran per pulau.
- **Ekonomi** — tab indikator (pertumbuhan PDB, inflasi, pengangguran, kemiskinan)
  dengan grafik tren 2019–2024 dan tabel angka kunci.
- **Kesehatan** — IPM, umur harapan hidup, kemiskinan kota–desa, pengguna internet.
- **Provinsi** — tabel 38 provinsi dengan pencarian langsung dan grafik provinsi terbesar.
- **Sumber Data** — semua sumber resmi yang dipakai.

## Data

Semua angka dari publikasi resmi: BPS, Bank Indonesia, Kemenko Perekonomian,
Ditjen Dukcapil, APJII, dan UNDP — tahun data 2024 (angka resmi terakhir saat
situs ini dibuat, 29 November 2026).

## Menjalankan

Situs ini file statis tanpa build step:

```sh
node serve.ts
# buka http://localhost:8080
```

atau layani folder `app/` dengan server statis apa pun. Tidak ada permintaan
jaringan: semua skrip, gaya, dan data adalah file di bawah `app/`.

## Hand-in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` menyalin `app/` dan `screenshots/` ke `/output` dan menulis
`/output/dossier.json` dengan pustaka `vendor/makefun-frontend.ts` dari kit.

## Lisensi

MIT — lihat `LICENSE`.
