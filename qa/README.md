# Quality Assurance (QA) Documentation

Direktori ini berisi seluruh dokumen strategi pengujian, matriks uji coba, dan kasus pengujian manual untuk aplikasi **MyDuitGw**.

## Struktur Berkas
* **`test-matrix.md`**: Matriks fitur vs skenario pengujian (Positif, Negatif, Boundary).
* **`manual-test-cases.md`**: Prosedur detail pengujian manual per fitur.

## Standar Kualitas (Quality Gates)
Sebelum merilis ke production, aplikasi harus memenuhi syarat:
1. **Zero Critical Bugs**: Tidak ada kegagalan autentikasi atau salah hitung saldo.
2. **TypeScript Clean**: `npm run build` berhasil tanpa type error.
3. **Data Integrity**: Row Level Security (RLS) menjamin tidak terjadi kebocoran data antar pengguna.
