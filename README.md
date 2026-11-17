# MyDuitGw 💰
> **Aplikasi Web Manajemen Keuangan Pribadi & Target Tabungan Modern**

[![React](https://img.shields.io/badge/React-19-blue?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.0-purple?logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-BaaS-green?logo=supabase)](https://supabase.com/)
[![CI Status](https://img.shields.io/badge/CI-GitHub_Actions-brightgreen?logo=github-actions)](./.github/workflows/ci.yml)

**MyDuitGw** adalah aplikasi pelacak finansial berbasis web (*Personal Finance Tracker*) yang dirancang untuk membantu pengguna memantau arus kas pemasukan dan pengeluaran harian, merencanakan target tabungan masa depan, serta menganalisis laporan keuangan bulanan secara visual, interaktif, dan aman.

---

## ✨ Fitur Unggulan

* 📊 **Dashboard Finansial Realtime**: Ringkasan total saldo, pemasukan, pengeluaran, serta visualisasi tren 6 bulan terakhir menggunakan grafik area dan diagram proporsi pengeluaran per kategori.
* 💸 **Manajemen Mutasi Transaksi**: Tambah, ubah, dan hapus transaksi dengan pengelompokan kategori (Gaji, Makanan, Tagihan, Hiburan, dll.) serta fitur pencarian dan filter cepat.
* 🎯 **Target Tabungan (Savings Goals)**: Buat target finansial dengan target nominal dan tenggat waktu, serta fitur setor dana langsung yang otomatis mengalkulasi persentase progres.
* 📑 **Laporan Rekap Bulanan**: Filter transaksi per bulan dengan kalkulasi selisih kas bersih (*net cash flow*) dan ringkasan siap cetak / ekspor.
* 🔒 **Autentikasi Aman & Isolasi Data**: Sistem registrasi & login menggunakan Supabase Auth (JWT) dengan penegakan keamanan *Row Level Security (RLS)* di level database PostgreSQL.

---

## 🏗️ Struktur Organisasi Folder

Repositori ini telah distrukturisasi secara rapi dan modular sesuai standar rekayasa perangkat lunak:

```
MyDuitGw/
├── .github/
│   └── workflows/
│       └── ci.yml                 # Otomatisasi CI/CD (Lint & Build Test di GitHub)
├── backend/                       # [Peran Backend]
│   ├── api-spec.md                # Spesifikasi endpoint & operasi data PostgREST
│   ├── security-rules.md          # Model keamanan Zero-Trust & proteksi JWT
│   └── README.md                  # Dokumentasi arsitektur BaaS Supabase
├── database/                      # [Peran Database]
│   ├── schema.sql                 # DDL tabel PostgreSQL (transactions & savings_goals)
│   ├── rls_policies.sql           # Aturan Row Level Security untuk isolasi data pengguna
│   ├── seeds.sql                  # Data dummy sampel untuk kebutuhan development/testing
│   ├── erd.md                     # Entity Relationship Diagram & Kamus Data
│   └── README.md                  # Panduan eksekusi migrasi di Supabase SQL Editor
├── devops/                        # [Peran DevOps]
│   ├── deployment-guide.md        # Panduan deployment produksi (Vercel, Netlify, dll.)
│   ├── ci-cd.md                   # Spesifikasi alur pipeline continuous integration
│   └── README.md                  # Ringkasan infrastruktur & cloud setup
├── frontend/                      # [Peran Frontend]
│   └── README.md                  # Arsitektur SPA, panduan styling, dan state flow
├── qa/                            # [Peran QA / Tester]
│   ├── test-matrix.md             # Matriks cakupan pengujian fungsional & non-fungsional
│   ├── manual-test-cases.md       # Prosedur detail eksekusi pengujian bertahap
│   └── README.md                  # Standar mutu & kriteria kelayakan rilis (Quality Gate)
├── ui-ux/                         # [Peran UI/UX]
│   ├── design-system.md           # Sistem desain (palet warna ungu/emerald/rose, tipografi)
│   ├── user-flows.md              # Diagram alur interaksi pengguna (Auth, Transaksi, Goals)
│   └── README.md                  # Prinsip visual & pedoman pengalaman pengguna
├── public/                        # Aset statis web
├── src/                           # Source code aplikasi React + Vite
│   ├── assets/                    # Gambar logo dan ilustrasi
│   ├── components/                # Komponen antarmuka modular (Charts, modal, dll.)
│   ├── lib/                       # Inisialisasi Supabase Client singleton
│   ├── App.tsx                    # Controller utama aplikasi & state transaksi
│   ├── AuthPage.tsx               # Antarmuka login & registrasi
│   ├── MonthlyReport.tsx          # Modul rekapitulasi laporan bulanan
│   └── index.css                  # Konfigurasi Tailwind CSS & tema global
├── .env.example                   # Template variabel lingkungan
├── eslint.config.js               # Konfigurasi ESLint flat config
├── package.json                   # Konfigurasi paket & dependensi
├── tsconfig.json                  # Konfigurasi compiler TypeScript
└── vite.config.ts                 # Konfigurasi bundler Vite
```

---

## ⚡ Tumpukan Teknologi (Tech Stack)

| Kategori | Teknologi | Kegunaan |
| :--- | :--- | :--- |
| **Frontend Framework** | React 19 + TypeScript | Komponen antarmuka yang reaktif dan type-safe |
| **Bundler & Tooling** | Vite 8 | Development server instan dengan Fast HMR |
| **Styling** | Tailwind CSS v4 | Utilitas styling modern berbasis CSS-first |
| **Icons & Charts** | Lucide React + Recharts | Visualisasi data interaktif & ikon antarmuka |
| **Backend & Auth** | Supabase BaaS | Layanan autentikasi JWT dan PostgREST gateway |
| **Database** | PostgreSQL 15 (Supabase) | Database relasional dengan Row Level Security |
| **CI / Automation** | GitHub Actions | Pengujian otomatis linting dan validasi build |

---

## 🚀 Panduan Memulai Cepat (Getting Started)

### 1. Prasyarat Sistem
* [Node.js](https://nodejs.org/) versi 18 atau 20+
* Akun [Supabase](https://supabase.com/) aktif

### 2. Kloning Repositori & Masuk Folder
```bash
git clone https://github.com/spycy123/MyDuitGw.git
cd MyDuitGw
```

### 3. Instalasi Dependensi
```bash
npm install
```

### 4. Konfigurasi Variabel Lingkungan
Salin berkas template `.env.example` menjadi `.env.local`:
```bash
cp .env.example .env.local
```
Lalu lengkapi nilainya:
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-supabase-publishable-key
```

### 5. Setup Database Supabase
Jalankan skrip berikut di **Supabase SQL Editor**:
1. Eksekusi [database/schema.sql](./database/schema.sql) untuk membuat tabel `transactions` dan `savings_goals`.
2. Eksekusi [database/rls_policies.sql](./database/rls_policies.sql) untuk mengaktifkan kebijakan proteksi isolasi data pengguna.

### 6. Menjalankan Aplikasi
```bash
npm run dev
```
Buka browser pada alamat `http://localhost:5173`.

---

## 🛠️ Perintah Pengembangan (Scripts)

| Perintah | Deskripsi |
| :--- | :--- |
| `npm run dev` | Menjalankan server development lokal |
| `npm run build` | Menjalankan validasi TypeScript (`tsc -b`) dan kompilasi produksi Vite |
| `npm run lint` | Menjalankan analisis kualitas kode menggunakan ESLint |
| `npm run preview` | Menjalankan server lokal untuk meninjau hasil build produksi |

---

## 👥 Dokumentasi Peran & Modul Teknis

Setiap peran dalam siklus pengembangan perangkat lunak memiliki dokumentasi detail di foldernya:

* 🎨 **UI / UX Designer**: [ui-ux/README.md](./ui-ux/README.md) & [ui-ux/design-system.md](./ui-ux/design-system.md)
* 🗄️ **Database Administrator**: [database/README.md](./database/README.md) & [database/erd.md](./database/erd.md)
* ⚙️ **Backend Engineer**: [backend/README.md](./backend/README.md) & [backend/api-spec.md](./backend/api-spec.md)
* 🧪 **QA Engineer**: [qa/README.md](./qa/README.md) & [qa/test-matrix.md](./qa/test-matrix.md)
* 🚀 **DevOps Engineer**: [devops/README.md](./devops/README.md) & [devops/deployment-guide.md](./devops/deployment-guide.md)
* 💻 **Frontend Engineer**: [frontend/README.md](./frontend/README.md)

---

## 📄 Lisensi

Proyek ini dikembangkan untuk kebutuhan manajemen finansial personal dan pembelajaran rekayasa perangkat lunak.
