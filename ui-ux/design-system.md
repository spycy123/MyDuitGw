# Design System & UI Specifications: MyDuitGw

Panduan visual, token desain, dan aturan antarmuka pengguna untuk aplikasi **MyDuitGw**.

---

## 0. Arah Visual

MyDuitGw memakai bahasa visual "buku kas": rail navigasi gelap seperti sampul buku, permukaan konten terang seperti kertas, dan angka finansial memakai numeral tabular agar mudah dibandingkan. Fokus utama setiap layar adalah ringkasan arus kas, bukan dekorasi.

* **Dial**: ENERGY 2 / RHYTHM 2 / MOTION 1
* **Rail gelap** memisahkan navigasi dari konten finansial dan membuat status aktif lebih jelas.
* **Garis ledger** yang samar hanya muncul di area ringkasan dan panel autentikasi untuk menguatkan identitas buku kas.

---

## 1. Tipografi
* **Font Family**: `'Plus Jakarta Sans', sans-serif` (typeface karya desainer Indonesia, dipilih karena karakternya ramah dan tetap tegas untuk angka finansial)
* **Hierarchy**:
  * Heading 1 (App Title / Total Balance): `26px - 28px`, font-weight: `800` (Extra Bold)
  * Heading 2 (Section Title / Stat Numbers): `20px - 24px`, font-weight: `700` (Bold)
  * Heading 3 (Card Title / Modal Header): `15px - 18px`, font-weight: `600` / `700`
  * Body Text (Descriptions, Labels): `12px - 14px`, font-weight: `400` / `500`
  * Small Text (Timestamps, Metadata): `10px - 12px`, font-weight: `400` / `600`
* **Numeral**: nominal uang memakai `font-variant-numeric: tabular-nums` agar digit sejajar.

---

## 2. Palet Warna (Color Palette)

### Brand & Interface Colors
| Nama Token | Nilai Hex | Penggunaan |
| :--- | :--- | :--- |
| `--purple` | `#7C3AED` | Warna aksen utama (Primary CTA, Active Navigation) |
| `--purple-dark` | `#6D28D9` | State Hover tombol utama |
| `--background` | `#F4F2F8` | Latar belakang kanvas aplikasi |
| `--card` | `#FFFFFF` | Latar belakang kartu komponen dan modal |
| `--text-main` | `#221F33` | Warna teks utama dan judul |
| `--muted` | `#6B687C` | Teks sekunder, label pembantu, placeholder |
| `--border` | `#E7E4EF` | Garis tepi komponen input dan pembatas kartu |
| `--ink` | `#171321` | Latar rail navigasi dan ringkasan arus kas |
| `--ink-2` | `#211B33` | Permukaan sekunder di dalam rail |
| `--ink-line` | `#332B4A` | Garis pemisah di dalam rail |
| `--sidebar-text` | `#A9A2BD` | Teks navigasi yang tidak aktif |

### Semantic / Financial Indicators
| Kategori | Nilai Hex | Penggunaan |
| :--- | :--- | :--- |
| **Income (Pemasukan)** | `#10B981` (Emerald) | Indikator nominal pemasukan, tren positif, badge |
| **Expense (Pengeluaran)** | `#F43F5E` (Rose) | Indikator nominal pengeluaran, peringatan, tombol hapus |
| **Warning / Notice** | `#F59E0B` (Amber) | Alert pemberitahuan, deadline tabungan mendekati tempo |

### Category & Chart Palette (Recharts)
Digunakan pada visualisasi Pie Chart dan Area Chart:
* Ungu (`#8B5CF6`) - Gaji
* Cyan (`#06B6D4`) - Bonus
* Kuning Emas (`#F59E0B`) - Investasi
* Merah Mawar (`#F43F5E`) - Makanan & Minuman
* Hijau Zamrud (`#10B981`) - Transportasi
* Indigo (`#6366F1`) - Tagihan
* Pink (`#EC4899`) - Hiburan
* Slate Gray (`#64748B`) - Lainnya

---

## 3. Komponen Antarmuka (UI Components)

### Tombol (Buttons)
* **Primary Button**: Background `#7C3AED`, teks putih, sudut rounded `10px`, efek hover transisi halus `0.2s ease`.
* **Secondary / Outline Button**: Border `1px solid #E7E4EF`, background putih, teks `#221F33`.
* **Danger Button**: Background transparan/merah muda lembut, teks `#F43F5E`, border halus untuk tindakan destruktif.

### Form Inputs
* Border `1px solid #E7E4EF`, padding `10px 14px`, border-radius `9px`.
* Focus Ring: `outline-color: #7C3AED` pada permukaan terang, `#C4B5FD` pada rail gelap.

### Modals & Dialogs
* Overlay gelap transparan `#17132B80` tanpa blur.
* Kontainer modal berada di tengah layar, dapat ditutup dengan tombol Tutup, klik overlay, atau tombol `Escape`.
* Fokus keyboard terperangkap di dalam dialog selama modal terbuka.
