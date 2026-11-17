# Entity Relationship Diagram (ERD) - MyDuitGw

Dokumentasi struktur tabel dan relasi data untuk aplikasi personal finance MyDuitGw.

```mermaid
erDiagram
    auth_users ||--o{ transactions : "memiliki"
    auth_users ||--o{ savings_goals : "memiliki"

    auth_users {
        uuid id PK "Supabase Auth UID"
        string email "Email Pengguna"
        timestamptz created_at "Waktu Registrasi"
    }

    transactions {
        uuid id PK "Default gen_random_uuid()"
        uuid user_id FK "References auth.users(id) ON DELETE CASCADE"
        text title "Keterangan / Nama Transaksi"
        text category "Kategori Transaksi"
        numeric amount "Nominal Rupiah (>= 0)"
        text type "Tipe: income / expense"
        date transaction_date "Tanggal Transaksi"
        timestamptz created_at "Waktu Pembuatan Catatan"
    }

    savings_goals {
        uuid id PK "Default gen_random_uuid()"
        uuid user_id FK "References auth.users(id) ON DELETE CASCADE"
        text title "Nama Target Tabungan"
        numeric target_amount "Target Nominal Akhir (>= 0)"
        numeric saved_amount "Dana Terkumpul Saat Ini (>= 0)"
        date deadline "Tenggat Waktu Tabungan (Opsional)"
        timestamptz created_at "Waktu Pembuatan Target"
    }
```

## Kamus Data (Data Dictionary)

### 1. `transactions`
Menyimpan mutasi keuangan harian baik pemasukan maupun pengeluaran pengguna.
* **id** (UUID, PK): Identifier unik per transaksi.
* **user_id** (UUID, FK): Mengikat transaksi ke pengguna terautentikasi (`auth.users`).
* **title** (TEXT): Deskripsi singkat transaksi (misal: "Beli Makan Siang", "Gaji Pokok").
* **category** (TEXT): Kategori transaksi (Gaji, Bonus, Investasi, Makanan, Transportasi, Belanja, Tagihan, Hiburan, Kesehatan, Pendidikan, Tabungan, Lainnya).
* **amount** (NUMERIC(15,2)): Nilai uang dalam rupiah.
* **type** (TEXT): `income` untuk pemasukan, `expense` untuk pengeluaran.
* **transaction_date** (DATE): Tanggal riil transaksi terjadi.

### 2. `savings_goals`
Menyimpan tujuan finansial jangka pendek maupun jangka panjang pengguna.
* **id** (UUID, PK): Identifier unik per target tabungan.
* **user_id** (UUID, FK): Mengikat target ke pengguna terautentikasi.
* **title** (TEXT): Judul target tabungan (misal: "Liburan Akhir Tahun", "DP Motor").
* **target_amount** (NUMERIC(15,2)): Jumlah uang yang ingin dicapai.
* **saved_amount** (NUMERIC(15,2)): Uang yang sudah berhasil disisihkan saat ini.
* **deadline** (DATE): Batas tanggal pencapaian target.
