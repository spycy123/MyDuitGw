# Backend Security & Data Isolation Architecture

Dokumentasi keamanan data, otentikasi JWT, dan aturan otorisasi **MyDuitGw**.

---

## 1. Zero Trust Client-Side Architecture
Karena aplikasi frontend berinteraksi langsung dengan database melalui Supabase Client, keamanan tidak bergantung pada proteksi frontend (karena kode browser bisa dimanipulasi), melainkan ditegakkan langsung di level database (*Database-Level Enforcement*).

```
[ Browser / Vite App ]
         │
         │ (Mengirim request HTTP + Header: Bearer <JWT>)
         ▼
[ Supabase PostgREST API Gateway ]
         │
         │ (Mengekstrak claims JWT: auth.uid())
         ▼
[ PostgreSQL Engine (Row Level Security) ]
         │
         ├─── Jika auth.uid() == user_id ───► AKSES DIIJINKAN
         └─── Jika auth.uid() != user_id ───► AKSES DITOLAK (403 Forbidden)
```

---

## 2. Prinsip Keamanan API Keys
* **`VITE_SUPABASE_PUBLISHABLE_KEY` (Anon Key)**:
  * Bersifat publik dan aman diekspos di frontend browser.
  * Hanya memiliki hak akses sesuai aturan RLS yang berlaku.
* **`SUPABASE_SERVICE_ROLE_KEY` (Secret Key)**:
  * **DILARANG KERAS** dimasukkan ke dalam project frontend ini.
  * Key ini melewati (bypass) seluruh aturan RLS dan hanya untuk penggunaan backend admin terisolasi.
