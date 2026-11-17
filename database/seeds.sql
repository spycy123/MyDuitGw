-- ==============================================================================
-- SEEDS DATA: MyDuitGw (Sample Data for Development & Testing)
-- Catatan: Ganti '<USER_UUID_DARI_AUTH_USERS>' dengan UUID user terdaftar.
-- ==============================================================================

DO $$
DECLARE
    target_user_id UUID;
BEGIN
    -- Ambil salah satu user ID yang sudah register di auth.users jika ada
    SELECT id INTO target_user_id FROM auth.users LIMIT 1;

    IF target_user_id IS NOT NULL THEN
        -- Dummy Data Transaksi
        INSERT INTO public.transactions (user_id, title, category, amount, type, transaction_date)
        VALUES
            (target_user_id, 'Gaji Bulanan', 'Gaji', 8500000, 'income', CURRENT_DATE - INTERVAL '10 days'),
            (target_user_id, 'Freelance Web Design', 'Bonus', 2500000, 'income', CURRENT_DATE - INTERVAL '5 days'),
            (target_user_id, 'Belanja Mingguan Supermarket', 'Makanan', 650000, 'expense', CURRENT_DATE - INTERVAL '8 days'),
            (target_user_id, 'Token Listrik & Air', 'Tagihan', 350000, 'expense', CURRENT_DATE - INTERVAL '7 days'),
            (target_user_id, 'Bensin Motor', 'Transportasi', 100000, 'expense', CURRENT_DATE - INTERVAL '3 days'),
            (target_user_id, 'Nongkrong & Kopi', 'Hiburan', 85000, 'expense', CURRENT_DATE - INTERVAL '1 days');

        -- Dummy Data Target Tabungan
        INSERT INTO public.savings_goals (user_id, title, target_amount, saved_amount, deadline)
        VALUES
            (target_user_id, 'Dana Darurat 3 Bulan', 15000000, 5000000, CURRENT_DATE + INTERVAL '180 days'),
            (target_user_id, 'Beli Laptop Baru', 12000000, 3000000, CURRENT_DATE + INTERVAL '120 days');

        RAISE NOTICE 'Sample seeds inserted successfully for user %', target_user_id;
    ELSE
        RAISE NOTICE 'Belum ada user di auth.users. Daftarkan akun terlebih dahulu di aplikasi sebelum menjalankan seeds ini.';
    END IF;
END $$;
