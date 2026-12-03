# Design System & UI Specifications: MyDuitGw

Panduan visual, token desain, dan aturan antarmuka untuk aplikasi **MyDuitGw**.

---

## 0. Arah Visual

MyDuitGw memakai bahasa visual **jurnal keuangan editorial**: kertas hangat, tipografi serif yang tenang, garis tipis seperti buku kas, dan satu warna aksen bata. Arah ini mengambil inspirasi dari proyek `koleksi-foto` (masthead, wordmark, garis hairline, dan ritme tipografi), lalu diterjemahkan ke kebutuhan aplikasi keuangan.

Prinsipnya:

* **Kertas, bukan kartu.** Permukaan utama adalah satu lembar kertas `#f4f0e7`. Pemisah memakai garis rambut, bukan bayangan atau sudut membulat.
* **Angka adalah tokoh utama.** Nominal memakai numeral tabular dan ukuran besar agar mudah dibandingkan.
* **Satu aksen.** Bata `#a34832` hanya untuk penekanan, tautan aktif, dan hal yang perlu perhatian. Bukan untuk dekorasi massal.
* **Ruang kosong itu bagian dari desain.** Jarak vertikal lega, kolom terbatas, dan hirarki tipografi yang jelas.
* **Tenang, bukan ramai.** Tidak ada gradien dekoratif, ilustrasi 3D, atau animasi berlebihan. Satu-satunya gradien adalah isi area chart yang memudar ke nol, dan itu berfungsi menunjukkan volume.

* **Dial**: ENERGY 1 / RHYTHM 2 / MOTION 1

---

## 1. Tipografi

* **Sans**: `'DM Sans', Arial, sans-serif` untuk UI, label, tabel, dan navigasi.
* **Serif**: `'Playfair Display', Georgia, serif` untuk judul halaman, judul panel, nominal besar, dan kata penekanan.
* **Italic serif** dipakai untuk kata terakhir judul dan nama bulan, memberi kesan catatan tangan.

### Hierarchy

| Peran | Ukuran | Bobot | Catatan |
| :--- | :--- | :--- | :--- |
| Judul halaman | `clamp(50px, 6.4vw, 88px)` | 500 | Serif, letter-spacing `-3.4px`, line-height `1.02` |
| Nominal utama | `clamp(34px, 4.6vw, 58px)` | 500 | Serif, tabular-nums |
| Judul panel | `24px - 28px` | 500 | Serif, letter-spacing negatif tipis |
| Judul modal | `34px` | 500 | Serif |
| Nama target | `28px` | 500 | Serif |
| Body / dek | `12px - 13px` | 400 | Line-height `1.65 - 1.9` |
| Label mikro | `8px - 9px` | 600 | Uppercase, letter-spacing `1.2px - 1.5px` |
| Navigasi | `12px` | 500 | Sentence case, bukan uppercase |
| Tombol | `10px` | 600 | Uppercase, letter-spacing `1.1px` |

* Nominal uang selalu memakai `font-variant-numeric: tabular-nums`.
* Jangan memakai font weight 800. Bobot maksimal 700, dan judul serif tetap 500.

---

## 2. Palet Warna

### Permukaan dan Teks

| Token | Nilai | Penggunaan |
| :--- | :--- | :--- |
| `--paper` | `#f4f0e7` | Latar utama aplikasi, kartu modal |
| `--paper-2` | `#ebe4d8` | Panel autentikasi, permukaan sekunder |
| `--paper-3` | `#e3dbcd` | Grid chart, hover baris tabel |
| `--ink` | `#292820` | Teks utama, tombol primer, garis modal |
| `--muted` | `#6a6559` | Teks sekunder, label, placeholder |
| `--line` | `#d8d0c3` | Garis pemisah utama |
| `--line-strong` | `#b9af9f` | Garis input, header tabel |
| `--accent` | `#a34832` | Aksen bata: tautan aktif, kata italic, fokus |

### Warna Finansial

| Token | Nilai | Penggunaan |
| :--- | :--- | :--- |
| `--income` | `#4f6b52` | Pemasukan, tren positif, progres aman |
| `--expense` | `#a34832` | Pengeluaran, saldo negatif, tindakan hapus |
| `--warning` | `#8a6a2f` | Peringatan dan tenggat |

### Palet Chart

Urutan tetap untuk kategori dan seri:

`#a34832`, `#5d6b4e`, `#b08a3e`, `#7a7265`, `#8a4b3a`, `#3f5d5a`, `#9a7b5f`, `#6d6659`

Warna chart tidak boleh keluar dari keluarga bumi ini. Tidak ada ungu, cyan, atau pink.

---

## 3. Layout

* **Lebar halaman**: maksimal `1320px`, padding horizontal `5.5%`.
* **Masthead**: tinggi minimal `80px`, garis bawah `1px`. Berisi wordmark, navigasi utama, dan meta akun.
* **Header halaman**: grid dua kolom `minmax(0, 1fr) 220px`, jarak `42px`, padding atas `78px`, garis bawah. Kolom kanan berisi folio, garis aksen, dan aksi utama.
* **Ritme vertikal**: section dipisahkan garis `1px`, padding `32px - 46px`. Tidak memakai jarak antar kartu.
* **Grid statistik**: 4 kolom dengan garis vertikal antar kolom. Di tablet menjadi 2 kolom, di ponsel tetap 2 kolom.
* **Grid chart**: `1.45fr 1fr` dengan garis pemisah vertikal. Menjadi satu kolom di bawah `900px`.
* **Grid target tabungan**: 3 kolom dengan garis vertikal. Menjadi 2 kolom di `1100px`, 1 kolom di `720px`.
* **Tabel**: lebar penuh, header mikro uppercase, baris dipisah garis. Di ponsel berubah menjadi daftar dua kolom tanpa header tabel.
* **Footer**: wordmark, keterangan "Buku kas pribadi · tahun", dan tautan "Kembali ke atas". Di ponsel tersusun vertikal dengan ruang untuk navigasi bawah.

---

## 4. Komponen

### Wordmark

`myduitgw®` dengan `myduit` sans bold, `gw` serif italic, dan `®` kecil berwarna aksen. Berfungsi sebagai tombol kembali ke dashboard. Di halaman autentikasi dipakai sebagai penanda merek.

### Navigasi

* Desktop: tautan teks `12px` dengan garis bawah aksen pada state aktif.
* Mobile (`<= 720px`): bar bawah tetap, 4 kolom, tinggi `54px`, label uppercase `9px`, garis atas aksen pada item aktif.
* Jumlah target aktif ditampilkan sebagai superscript kecil di desktop.

### Tombol

* **Primary**: latar `--ink`, teks `--paper`, sudut `0`, tinggi minimal `44px`, uppercase `10px`. Hover menjadi `--accent`.
* **Secondary**: transparan, border `1px solid --line-strong`, teks `--ink`. Hover border dan teks menjadi `--accent`.
* **Text action**: tautan bawah, garis bawah muncul saat hover.
* **Row action**: `Edit` dan `Hapus` berupa teks mikro uppercase, bukan ikon tanpa label.
* Semua tombol memiliki area klik minimal `44px` di ponsel.

### Input dan Filter

* Input form: tinggi `44px`, border `1px solid --line-strong`, sudut `0`, latar transparan.
* Input pencarian dan bulan: tanpa kotak, hanya garis bawah. Fokus mengubah garis menjadi `--accent`.
* Label selalu terlihat di atas input, uppercase `8px`.
* Select memakai chevron bawaan, tanpa kustomisasi berlebihan.

### Panel dan Section

* Tidak ada kartu mengambang. Panel adalah bagian dari lembar kertas, dipisahkan garis.
* Judul panel memakai serif, subjudul memakai sans muted.
* Empty state memakai teks tenang dan satu aksi jelas, tanpa ilustrasi besar.

### Modal

* Overlay `rgba(41, 40, 32, 0.52)`, tanpa blur.
* Kartu `min(560px, 100%)`, latar `--paper`, border `1px solid --ink`, sudut `0`.
* Fokus terperangkap di dalam modal, `Escape` menutup, fokus kembali ke pemicu setelah tutup.
* Aksi ditempatkan di kanan bawah dengan urutan: batal, lalu aksi utama.

### Grafik

* Garis grid horizontal putus-putus `#e3dbcd`, tanpa garis vertikal.
* Sumbu tanpa garis dan tanpa tick line, label `10px` muted.
* Tooltip berlatar `--paper`, border `--line-strong`, sudut `0`.
* Area chart memakai isi transparan dari warna seri menuju nol untuk menunjukkan volume, bukan gradien warna ramai.

---

## 5. State dan Feedback

* **Loading**: baris teks uppercase dengan spinner, bukan skeleton kartu.
* **Error**: teks `--expense` dengan garis bawah, dapat ditutup.
* **Sukses**: teks `--income` dengan garis bawah, dapat ditutup.
* **Saldo negatif**: nominal berubah ke `--expense`, tanpa latar merah.
* **Progres target**: track `2px` berlatar `--line`, isi `--accent`, persentase tabular.
* **Tombol nonaktif**: opasitas `0.42`, kursor `not-allowed`.
* **Pengumuman**: pesan sukses memakai `role="status"`, pesan error memakai `role="alert"`, dan status memuat memakai `role="status"`.

---

## 6. Responsif

| Breakpoint | Perubahan utama |
| :--- | :--- |
| `<= 1100px` | Grid target menjadi 2 kolom, chart sedikit menyempit |
| `<= 900px` | Meta masthead disederhanakan, statistik 2 kolom, chart satu kolom, header halaman mengecil |
| `<= 720px` | Navigasi menjadi bar bawah, header satu kolom, tabel menjadi daftar, modal penuh dengan padding kecil, panel autentikasi kiri disembunyikan |
| `<= 390px` | Judul dan nominal mengecil satu tingkat, label navigasi `8px` |

Tidak boleh ada overflow horizontal di `390px`. Tabel lebar harus berubah menjadi daftar, bukan di-scroll tanpa petunjuk.

---

## 7. Aksesibilitas

* Fokus keyboard: `outline: 2px solid var(--accent)`, offset `3px`, terlihat di semua permukaan.
* Kontras teks utama terhadap kertas minimal `4.5:1`. Teks muted hanya untuk informasi sekunder, bukan isi penting.
* Setiap tombol ikon memiliki `aria-label`; ikon dekoratif memakai `aria-hidden="true"`.
* Navigasi memakai `aria-current="page"` pada tab aktif.
* Modal memakai `role="dialog"`, `aria-modal="true"`, dan `aria-labelledby`.
* Preferensi `prefers-reduced-motion` mematikan transisi dan smooth scroll.

---

## 8. Gerak

* Transisi warna dan border `0.18s ease`.
* Progres target `0.35s ease`.
* Tidak ada animasi masuk, parallax, atau auto-play.
* Spinner hanya berputar saat memuat data.

---

## 9. Yang Harus Dihindari

* Sudut membulat besar, bayangan lembut, dan kartu bertumpuk.
* Gradien ungu, biru, atau pelangi.
* Ikon tanpa label untuk aksi utama.
* Teks abu-abu muda di atas kertas tanpa cukup kontras.
* Em dash dalam salinan antarmuka.
* Menambah dekorasi yang tidak membantu membaca angka.
