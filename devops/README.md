# DevOps Documentation

Direktori ini berisi seluruh spesifikasi operasional, panduan deployment, dan alur otomatisasi CI/CD untuk aplikasi **MyDuitGw**.

## Struktur Berkas
* **`deployment-guide.md`**: Panduan deploy aplikasi ke platform Cloud (Vercel, Netlify, Cloudflare).
* **`ci-cd.md`**: Dokumentasi pipeline otomatisasi pengujian dan build GitHub Actions.

## Catatan Arsitektur Cloud
Karena MyDuitGw mengadopsi arsitektur **Serverless BaaS**:
* Tidak diperlukan pengelolaan server Linux / VPS mandiri.
* Tidak diperlukan orkestrasi container Docker lokal untuk database (database dikelola sepenuhnya oleh Supabase Managed Cloud).
* Frontend didistribusikan melalui Edge CDN global (Vercel/Netlify).
