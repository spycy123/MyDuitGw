# Panduan Deployment: MyDuitGw

Panduan lengkap men-deploy aplikasi **MyDuitGw** ke platform hosting modern seperti **Vercel**, **Netlify**, atau **Cloudflare Pages**.

---

## 1. Persiapan Environment Variables
Sebelum melakukan deploy, siapkan kredensial berikut:
* `VITE_SUPABASE_URL`
* `VITE_SUPABASE_PUBLISHABLE_KEY`

---

## 2. Deploy ke Vercel (Direkomendasikan)
1. Buka [Vercel Dashboard](https://vercel.com/dashboard) dan klik **Add New > Project**.
2. Hubungkan repository GitHub: `spycy123/MyDuitGw`.
3. Di bagian **Build and Output Settings**:
   * **Framework Preset**: `Vite`
   * **Root Directory**: `./` (Default root)
   * **Build Command**: `npm run build`
   * **Output Directory**: `dist`
4. Di bagian **Environment Variables**, tambahkan:
   * `VITE_SUPABASE_URL`: (Isi dengan URL Supabase kamu)
   * `VITE_SUPABASE_PUBLISHABLE_KEY`: (Isi dengan Anon/Publishable Key)
5. Klik **Deploy**. Vercel akan otomatis melakukan build dan memberikan domain publik HTTPS (contoh: `myduitgw.vercel.app`).

---

## 3. Deploy ke Netlify
1. Buka [Netlify Dashboard](https://app.netlify.com) dan pilih **Add new site > Import an existing project**.
2. Pilih repositori `MyDuitGw`.
3. Konfigurasi build:
   * **Build command**: `npm run build`
   * **Publish directory**: `dist`
4. Tambahkan environment variables di menu **Site Configuration > Environment Variables**.
5. Klik **Deploy site**.

---

## 4. Konfigurasi Single Page Application (SPA) Redirects
Agar routing SPA tidak menghasilkan pesan 404 saat pengguna me-refresh halaman di rute non-root, pastikan konfigurasi rewrite aktif (untuk Vercel biasanya otomatis terdeteksi dari framework preset Vite).
