# User Flows & Interaction Models: MyDuitGw

Alur perjalanan pengguna (User Journey & Flowcharts) pada aplikasi **MyDuitGw**.

---

## 1. Alur Autentikasi Pengguna

```mermaid
flowchart TD
    Start([Buka Aplikasi]) --> CheckSession{Ada Sesi Aktif?}
    CheckSession -- Ya --> Dashboard[Tampilkan Dashboard Utama]
    CheckSession -- Tidak --> AuthPage[Tampilkan Halaman Login / Register]
    
    AuthPage --> UserAction{Pilih Aksi}
    UserAction -- Register --> InputReg[Isi Email & Password]
    InputReg --> SubmitReg[Klik Daftar]
    SubmitReg --> CheckReg{Berhasil?}
    CheckReg -- Gagal --> ShowErrReg[Tampilkan Pesan Error] --> AuthPage
    CheckReg -- Sukses --> ConfirmEmail[Verifikasi Email / Langsung Masuk] --> Dashboard

    UserAction -- Login --> InputLogin[Isi Email & Password]
    InputLogin --> SubmitLogin[Klik Masuk]
    SubmitLogin --> CheckLogin{Kredensial Valid?}
    CheckLogin -- Tidak --> ShowErrLogin[Tampilkan Pesan Password Salah] --> AuthPage
    CheckLogin -- Ya --> CreateSession[Simpan Sesi Supabase] --> Dashboard
```

---

## 2. Alur Manajemen Transaksi (Pencatatan Keuangan)

```mermaid
flowchart TD
    Dashboard[Dashboard / Tab Transaksi] --> ClickAdd[Klik Tombol '+ Tambah Transaksi']
    ClickAdd --> OpenModal[Buka Modal Form Transaksi]
    OpenModal --> FillForm[Pilih Tipe: Pemasukan / Pengeluaran<br/>Isi Judul, Nominal, Kategori, Tanggal]
    FillForm --> Validate[Validasi: Nominal > 0 & Judul Terisi]
    Validate -- Tidak Valid --> ErrorPrompt[Tampilkan Validasi Form]
    Validate -- Valid --> SaveDB[(Simpan ke Supabase)]
    SaveDB --> UpdateState[Perbarui Saldo & Daftar Transaksi Realtime]
    UpdateState --> CloseModal[Tutup Modal & Tampilkan Notifikasi Sukses]
```

---

## 3. Alur Target Tabungan (Savings Goals)

```mermaid
flowchart TD
    TabSavings[Halaman Tabungan] --> GoalAction{Pilih Aksi}
    
    GoalAction -- Buat Target Baru --> OpenGoalModal[Buka Form Target Tabungan]
    OpenGoalModal --> FillGoal[Isi Judul, Target Nominal, Target Waktu]
    FillGoal --> SaveGoal[(Insert ke Supabase savings_goals)]
    SaveGoal --> RenderGoals[Tampilkan Kartu Target & Progress Bar]

    GoalAction -- Tambah Setoran --> OpenDeposit[Klik '+ Setor Dana']
    OpenDeposit --> InputAmount[Masukkan Jumlah Setoran]
    InputAmount --> UpdateSavings[(Update saved_amount di Supabase)]
    UpdateSavings --> RecalculateProgress[Kalkulasi Persentase Baru %]
    RecalculateProgress --> CheckTargetReached{Mencapai 100%?}
    CheckTargetReached -- Ya --> GoalCelebration[Tandai Target Tercapai / Lengkap]
    CheckTargetReached -- Tidak --> RenderGoals
```

---

## 4. Alur Laporan Bulanan (Monthly Report)

```mermaid
flowchart LR
    SelectMonth[Pilih Bulan & Tahun] --> FetchMonthly[(Query Transaksi Range Tanggal)]
    FetchMonthly --> Aggregate[Hitung Total Pemasukan, Pengeluaran & Selisih]
    Aggregate --> Breakdown[Kelompokkan Berdasarkan Kategori]
    Breakdown --> DisplayReport[Tampilkan Visualisasi Ringkasan & Tabel]
    DisplayReport --> ExportPDF[Unduh Laporan / Cetak]
```
