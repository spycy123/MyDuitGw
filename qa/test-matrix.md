# QA Test Matrix: MyDuitGw

Matriks cakupan pengujian fungsional dan non-fungsional aplikasi **MyDuitGw**.

| ID Modul | Fitur | Skenario Uji | Tipe Uji | Prioritas | Hasil yang Diharapkan |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **AUTH-01** | Registrasi | Input email baru & password >= 6 karakter | Positif | High | Akun berhasil terbuat & login otomatis |
| **AUTH-02** | Registrasi | Input format email salah (contoh: `user@`) | Negatif | Medium | Validasi form browser / error message |
| **AUTH-03** | Login | Input email & password valid | Positif | Critical | Berhasil masuk ke Dashboard & session tersimpan |
| **AUTH-04** | Login | Input password salah | Negatif | High | Muncul pesan error kredensial tidak valid |
| **AUTH-05** | Logout | Klik tombol keluar | Positif | High | Sesi Supabase dihapus, kembali ke halaman login |
| **DASH-01** | Total Saldo | Kalkulasi `Total Pemasukan - Total Pengeluaran` | Kalkulasi | Critical | Nilai saldo sesuai dengan mutasi transaksi |
| **DASH-02** | Grafik Tren | Menampilkan riwayat transaksi 6 bulan terakhir | Visual | Medium | Grafik Recharts ter-render dengan data akurat |
| **TX-01** | Tambah Transaksi | Menambahkan pemasukan dengan nominal valid | Positif | Critical | Data tersimpan di Supabase, saldo bertambah |
| **TX-02** | Tambah Transaksi | Menambahkan pengeluaran | Positif | Critical | Data tersimpan di Supabase, saldo berkurang |
| **TX-03** | Tambah Transaksi | Nominal input 0 atau bernilai minus | Boundary | High | Sistem menolak atau memblokir submit form |
| **TX-04** | Filter Transaksi | Filter berdasarkan kategori (contoh: Makanan) | Positif | Medium | Hanya transaksi berkategori Makanan yang tampil |
| **TX-05** | Search Transaksi | Cari kata kunci pada kolom judul | Positif | Medium | Hasil pencarian realtime memfilter list |
| **TX-06** | Edit Transaksi | Mengubah nominal atau judul transaksi lama | Positif | High | Transaksi terupdate & saldo menghitung ulang |
| **TX-07** | Hapus Transaksi | Konfirmasi dan hapus transaksi | Positif | High | Data terhapus dari tabel & saldo terupdate |
| **GOAL-01** | Buat Target | Input judul, target nominal, dan tenggat waktu | Positif | High | Kartu target muncul dengan progress 0% |
| **GOAL-02** | Setor Dana | Menambahkan tabungan ke target tertentu | Positif | High | `saved_amount` bertambah dan progress bar naik |
| **GOAL-03** | Hapus Target | Menghapus target tabungan | Positif | Medium | Target hilang dari daftar tabungan |
| **REP-01** | Laporan Bulanan | Pilih bulan berjalan | Positif | High | Menampilkan rekap total dan persentase kategori |
| **REP-02** | Unduh Laporan | Klik tombol cetak/unduh | Positif | Medium | Tampilan print preview rapi tanpa glitch UI |
