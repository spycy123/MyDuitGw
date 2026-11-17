# Manual Test Cases: MyDuitGw

Panduan eksekusi pengujian manual langkah demi langkah (*Step-by-step Test Execution*).

---

### TC-TX-001: Verifikasi Penambahan Transaksi Pengeluaran
* **Pre-condition**: Pengguna sudah login dan berada di halaman Transaksi.
* **Langkah Pengujian**:
  1. Klik tombol **`+ Tambah Transaksi`**.
  2. Pilih tab **Pengeluaran**.
  3. Masukkan Judul: `Makan Siang Nasi Padang`.
  4. Masukkan Nominal: `25000`.
  5. Pilih Kategori: `Makanan`.
  6. Pilih Tanggal: Hari ini.
  7. Klik tombol **Simpan Transaksi**.
* **Ekspektasi Hasil**:
  - Modal tertutup.
  - Notifikasi sukses *"Transaksi ditambahkan"* muncul.
  - Transaksi langsung muncul di daftar transaksi teratas.
  - Kartu Total Pengeluaran bertambah Rp 25.000 dan Saldo Berkurang Rp 25.000.

---

### TC-TX-002: Validasi Keamanan Akses Data Lintas Pengguna (RLS Check)
* **Pre-condition**: Terdapat Akun A dan Akun B.
* **Langkah Pengujian**:
  1. Login sebagai Akun A, buat 2 transaksi.
  2. Logout dari Akun A.
  3. Login sebagai Akun B.
* **Ekspektasi Hasil**:
  - Akun B tidak boleh melihat transaksi milik Akun A sama sekali.
  - Saldo awal Akun B tetap Rp 0 (atau sesuai transaksi milik Akun B sendiri).

---

### TC-GOAL-001: Verifikasi Penambahan Dana Tabungan (Savings Progress)
* **Pre-condition**: Pengguna memiliki target tabungan dengan target Rp 1.000.000 (saldo terkumpul Rp 0).
* **Langkah Pengujian**:
  1. Buka tab **Tabungan**.
  2. Temukan kartu target tabungan.
  3. Klik tombol **Setor**.
  4. Masukkan nominal: `500000`.
  5. Klik **Konfirmasi Setor**.
* **Ekspektasi Hasil**:
  - Modal tertutup.
  - Progress bar otomatis berubah menjadi **50%**.
  - Nilai terkumpul menampilkan `Rp 500.000 dari Rp 1.000.000`.
