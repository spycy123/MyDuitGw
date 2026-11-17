# Design System & UI Specifications: MyDuitGw

Panduan visual, token desain, dan aturan antarmuka pengguna untuk aplikasi **MyDuitGw**.

---

## 1. Tipografi
* **Font Family**: `'Inter', sans-serif`
* **Hierarchy**:
  * Heading 1 (App Title / Total Balance): `28px - 32px`, font-weight: `800` (Extra Bold)
  * Heading 2 (Section Title / Stat Numbers): `20px - 24px`, font-weight: `700` (Bold)
  * Heading 3 (Card Title / Modal Header): `16px - 18px`, font-weight: `600` (Semi Bold)
  * Body Text (Descriptions, Labels): `14px`, font-weight: `400` / `500`
  * Small Text (Timestamps, Metadata): `12px`, font-weight: `400`

---

## 2. Palet Warna (Color Palette)

### Brand & Interface Colors
| Nama Token | Nilai Hex | Penggunaan |
| :--- | :--- | :--- |
| `--purple` | `#7C3AED` | Warna aksen utama (Primary CTA, Active Navigation) |
| `--purple-dark` | `#6D28D9` | State Hover tombol utama |
| `--background` | `#F7F7FB` | Latar belakang kanvas aplikasi |
| `--card` | `#FFFFFF` | Latar belakang kartu komponen dan modal |
| `--text-main` | `#242238` | Warna teks utama dan judul |
| `--muted` | `#85849A` | Teks sekunder, label pembantu, placeholder |
| `--border` | `#E9E7F1` | Garis tepi komponen input dan pembatas kartu |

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
* **Secondary / Outline Button**: Border `1px solid #E9E7F1`, background putih, teks `#242238`.
* **Danger Button**: Background transparan/merah muda lembut, teks `#F43F5E`, border halus untuk tindakan destruktif.

### Form Inputs
* Border `1px solid #E9E7F1`, padding `10px 14px`, border-radius `8px`.
* Focus Ring: `outline-color: #C4B5FD` (soft purple ring).

### Modals & Dialogs
* Latar belakang overlay redup (`rgba(0, 0, 0, 0.4)` dengan efek backdrop blur lembut).
* Kontainer modal mengapung di tengah layar dengan animasi fade-in & scale lembut.
