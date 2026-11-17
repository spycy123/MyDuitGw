# Frontend Architecture Documentation: MyDuitGw

Direktori root project (`src/`, `public/`, `index.html`) berfungsi sebagai basis aplikasi **Frontend Single Page Application (SPA)**.

---

## 1. Tech Stack
* **Framework**: React 19 (`react`, `react-dom`)
* **Build Tool**: Vite 8 (`@vitejs/plugin-react`)
* **Language**: TypeScript (`~6.0`)
* **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`, `tailwindcss`)
* **Icons**: Lucide React (`lucide-react`)
* **Charting**: Recharts (`recharts`)
* **Backend Client**: Supabase JS SDK (`@supabase/supabase-js`)

---

## 2. Struktur Komponen Utama (`src/`)
* **`main.tsx`**: Entry point aplikasi yang memuat React DOM.
* **`App.tsx`**: Komponen utama yang mengatur navigasi tab, state global transaksi & target tabungan, modal form, dan dashboard kalkulasi.
* **`AuthPage.tsx`**: Tampilan autentikasi (Login & Register) dengan branding MyDuitGw.
* **`MonthlyReport.tsx`**: Tampilan pelaporan keuangan bulanan, ringkasan kategori, dan export/print.
* **`components/FinanceChart.tsx`**: Visualisasi grafik keuangan (Area Chart tren saldo & Pie Chart proporsi pengeluaran).
* **`lib/supabase.ts`**: Inisialisasi Supabase Client singleton menggunakan environment variable.

---

## 3. Menjalankan Frontend
```bash
# Menjalankan server development
npm run dev

# Menjalankan typecheck & build production
npm run build

# Menjalankan linter
npm run lint
```
