# Backend & API Specification: MyDuitGw

Aplikasi **MyDuitGw** menggunakan arsitektur **Backend-as-a-Service (BaaS)** berbasis **Supabase**. Seluruh komunikasi data dilakukan melalui PostgREST dan Supabase Auth SDK.

---

## 1. Layanan Autentikasi (Supabase Auth)

### A. Registrasi Pengguna
* **Metode SDK**: `supabase.auth.signUp({ email, password })`
* **Deskripsi**: Mendaftarkan akun baru ke skema `auth.users`.

### B. Login Pengguna
* **Metode SDK**: `supabase.auth.signInWithPassword({ email, password })`
* **Deskripsi**: Memvalidasi kredensial pengguna dan mengembalikan JWT Access Token serta Refresh Token.

### C. Logout Pengguna
* **Metode SDK**: `supabase.auth.signOut()`
* **Deskripsi**: Menghapus sesi aktif dari browser.

---

## 2. Layanan Transaksi (PostgREST: `/rest/v1/transactions`)

### A. Ambil Riwayat Transaksi (Fetch All)
* **Query SDK**:
  ```ts
  supabase
    .from('transactions')
    .select('*')
    .order('transaction_date', { ascending: false })
    .order('created_at', { ascending: false })
  ```
* **Proteksi**: Dilindungi oleh RLS policy `USING (auth.uid() = user_id)`.

### B. Filter Transaksi Bulanan (Monthly Report)
* **Query SDK**:
  ```ts
  supabase
    .from('transactions')
    .select('id,title,category,amount,type,transaction_date')
    .gte('transaction_date', 'YYYY-MM-01')
    .lte('transaction_date', 'YYYY-MM-DD')
    .order('transaction_date', { ascending: true })
  ```

### C. Tambah Transaksi (Insert)
* **Query SDK**:
  ```ts
  supabase.from('transactions').insert({
    user_id: session.user.id,
    title,
    category,
    amount: Number(amount),
    type,
    transaction_date: txDate
  })
  ```

### D. Edit Transaksi (Update)
* **Query SDK**:
  ```ts
  supabase
    .from('transactions')
    .update(payload)
    .eq('id', transactionId)
    .eq('user_id', session.user.id)
  ```

### E. Hapus Transaksi (Delete)
* **Query SDK**:
  ```ts
  supabase
    .from('transactions')
    .delete()
    .eq('id', transactionId)
    .eq('user_id', session.user.id)
  ```

---

## 3. Layanan Target Tabungan (PostgREST: `/rest/v1/savings_goals`)

### A. Ambil Target Tabungan
* **Query SDK**: `supabase.from('savings_goals').select('*').order('created_at', { ascending: false })`

### B. Tambah & Update Target Tabungan
* **Operasi**: `insert` dan `update` dengan payload `{ user_id, title, target_amount, saved_amount, deadline }`.

### C. Setor Dana Tabungan (Increment)
* **Query SDK**:
  ```ts
  supabase
    .from('savings_goals')
    .update({ saved_amount: currentSaved + addedAmount })
    .eq('id', goalId)
    .eq('user_id', session.user.id)
  ```
