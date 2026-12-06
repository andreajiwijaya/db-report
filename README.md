# Monitoring Siaran Pers PLN UID Riau & Kepri

Dashboard web berbasis React + Vite untuk memantau realisasi dan kelengkapan tautan bukti (evidence) Siaran Pers per unit (UP3/UP2D/UP2K) dari data Google Sheets / Google Form.

## Fitur Utama

- **Dashboard Ringkasan Global:** Ikhtisar jumlah Siaran Pers, unit aktif melapor, kelengkapan tautan, tabel capaian per unit, dan ringkasan bulanan.
- **Performa Unit & Detail UP3:** Perbandingan capaian terhadap target bulanan (`MONTHLY_PUBLICATION_TARGET = 3`) beserta grafik distribusi status dan riwayat bulanan.
- **Arsip Siaran Pers:** Pencarian, filter unit/status/tipe/rentang tanggal, pengurutan kolom, paginasi, dan indikator tautan (`TOTAL_LINKS = 10`, lengkap minimal `REQUIRED_LINKS = 6`).
- **Log Aktivitas & Kalender:** Pemantauan kiriman terbaru dan arsip berdasarkan tanggal pengisian Google Form.
- **Ekspor CSV:** Unduh rekap realisasi per unit per bulan dalam format `.csv`.

## Struktur Direktori

```text
src/
├── assets/                 # Aset gambar (logo)
├── components/
│   ├── layout/             # Sidebar, PageHero, LoadingSkeleton
│   ├── monitoring/         # Komponen fitur monitoring (Dashboard, UP3, Filter, Tabel, Kalender, Ekspor)
│   └── ui/                 # Komponen UI umum (StatCard, StatusBadge, ProgressBar, LinkDots, LiveClock)
├── hooks/                  # Custom hooks (useMonevData, useFilteredData)
├── pages/                  # Halaman utama (Dashboard)
└── utils/                  # Konstanta, parser & utilitas data, ekspor CSV
```

## Konfigurasi Environment

1. Salin `.env.example` menjadi `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
2. Isi `VITE_SHEET_XLSX_URL` dengan URL export `.xlsx` Google Sheets:
   ```env
   VITE_SHEET_XLSX_URL=https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/export?format=xlsx
   ```

> **Catatan:** Jangan menyimpan ID spreadsheet produksi di `.env.example` yang ter-commit ke Git.

## Struktur Kolom Google Sheets

Header kolom pada sheet pertama diharapkan sesuai konfigurasi `COL` di `src/utils/constants.js`:

- `Timestamp`
- `NAMA UNIT`
- `Judul Siaran Pers`
- `Tipe Siaran Pers`
- `Periode Siaran Pers (di isi sesuai periode bulan siaran pers)`
- `Link eviden Pemuatan Media Lokal (1)` sampai `(10)`

## Perintah Development

```bash
npm install      # Instal dependensi
npm run dev      # Jalankan dev server Vite
npm run lint     # Jalankan ESLint
npm test         # Jalankan unit test (node --test)
npm run build    # Build produksi ke folder dist/
npm run preview  # Preview hasil build produksi secara lokal
```
