# Database Documentation & Migration Guide

Direktori ini berisi seluruh skema database, aturan keamanan Row Level Security (RLS), dan data dummy pengujian untuk platform **MyDuitGw**.

## Struktur Berkas
* **`schema.sql`**: Definisi DDL PostgreSQL (tabel `transactions`, `savings_goals`, index, dan constraints).
* **`rls_policies.sql`**: Kebijakan keamanan Row Level Security untuk memastikan isolasi data antar-pengguna.
* **`seeds.sql`**: Data sampel transaksi dan target tabungan untuk development.
* **`erd.md`**: Diagram relasi entitas dan kamus data.

## Cara Menjalankan Migrasi ke Supabase
1. Buka [Supabase Dashboard](https://supabase.com/dashboard) dan pilih project kamu (`MyDuitGw`).
2. Masuk ke menu **SQL Editor** pada sidebar kiri.
3. Klik tombol **New Query**.
4. Salin isi berkas `schema.sql` dan klik **Run**.
5. Salin isi berkas `rls_policies.sql` dan klik **Run**.
6. (Opsional) Jalankan `seeds.sql` setelah kamu memiliki minimal satu akun terdaftar untuk memuat data contoh.
