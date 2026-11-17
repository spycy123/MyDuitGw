# Backend Architecture Documentation

Direktori ini mendokumentasikan arsitektur backend, spesifikasi API, dan model keamanan untuk aplikasi **MyDuitGw**.

## Arsitektur: Backend-as-a-Service (BaaS)
Berbeda dengan arsitektur monolitik konvensional yang membutuhkan server Node.js/Express tersendiri, **MyDuitGw mengadopsi arsitektur BaaS modern berbasis Supabase**:
* **Authentication**: Dikelola secara aman oleh Supabase GoTrue Auth Service (JWT).
* **Database & API**: Dikelola oleh PostgreSQL dan diekspos melalui PostgREST secara otomatis.
* **Security**: Ditegakkan langsung oleh PostgreSQL Row Level Security (RLS) policies.

## Mengapa Tidak Memerlukan Server Backend Kustom (Express/NestJS)?
1. **Mengurangi Overhead & Maintenance**: Tidak ada server VPS atau container Node.js yang harus di-maintain atau di-patch keamanannya.
2. **Keamanan Lebih Ketat di Database Level**: Proteksi data langsung ditegakkan oleh kernel PostgreSQL, bukan sekadar middleware backend.
3. **Performa Lebih Cepat**: Permintaan dari browser langsung berkomunikasi dengan gateway PostgREST Supabase yang sudah dioptimasi dan ter-cache di CDN.

## Struktur Berkas
* **`api-spec.md`**: Spesifikasi operasi data (CRUD) dan alur autentikasi.
* **`security-rules.md`**: Prinsip keamanan zero-trust dan mekanisme isolasi data antar pengguna.
