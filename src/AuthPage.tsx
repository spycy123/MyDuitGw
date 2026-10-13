
import { useState, type FormEvent } from 'react'
import {
  Wallet,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  CircleCheck
} from 'lucide-react'
import { supabase } from './lib/supabase'
import './index.css'

export default function AuthPage() {
  const [isRegister, setIsRegister] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      if (isRegister) {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password
        })

        if (error) throw error

        if (data.session) {
          setSuccess('Akun berhasil dibuat. Mengalihkan ke dashboard...')
        } else {
          setSuccess(
            'Pendaftaran berhasil. Periksa email untuk konfirmasi akun sebelum login.'
          )
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password
        })

        if (error) throw error
      }
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : 'Terjadi kesalahan. Silakan coba lagi.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-showcase">
        <div className="auth-orb auth-orb-one" />
        <div className="auth-orb auth-orb-two" />

        <a href="/" className="auth-brand">
          <span className="auth-brand-icon">
            <Wallet size={23} />
          </span>
          <span>
            MyDuit<span className="brand-highlight">Gw</span>
          </span>
        </a>

        <div className="showcase-content">
          <div className="showcase-label">
            <span className="status-dot" />
            SMART FINANCIAL TRACKER
          </div>

          <h1>
            Uang lebih teratur,
            <br />
            hidup lebih <span>tenang.</span>
          </h1>

          <p className="showcase-description">
            Kelola pemasukan, pantau pengeluaran, dan wujudkan target
            tabunganmu dalam satu tempat.
          </p>

          <div className="finance-card">
            <div className="finance-card-header">
              <div>
                <span className="finance-caption">Ringkasan keuangan</span>
                <h3>Kelola dengan bijak</h3>
              </div>
              <span className="finance-icon">
                <TrendingUp size={22} />
              </span>
            </div>

            <div className="finance-chart">
              {[35, 48, 39, 61, 48, 73, 57, 85, 65, 100, 75, 90].map(
                (height, index) => (
                  <div
                    key={index}
                    className={`finance-bar ${index === 9 ? 'active' : ''}`}
                    style={{ height: `${height}%` }}
                  />
                )
              )}
            </div>

            <div className="finance-card-footer">
              <span>
                <span className="status-dot" />
                Kebiasaan finansial yang lebih baik
              </span>
              <ShieldCheck size={18} />
            </div>
          </div>

          <div className="showcase-benefits">
            <div>
              <CircleCheck size={17} />
              Catat transaksi dengan mudah
            </div>
            <div>
              <CircleCheck size={17} />
              Pantau target tabungan
            </div>
            <div>
              <CircleCheck size={17} />
              Data pribadi terlindungi
            </div>
          </div>
        </div>

        <footer className="showcase-footer">
          <span>Mulai langkah finansialmu hari ini.</span>
          <span>MyDuitGw © 2026</span>
        </footer>
      </section>

      <section className="auth-form-side">
        <div className="auth-form-container">
          <a href="/" className="auth-brand mobile-brand">
            <span className="auth-brand-icon">
              <Wallet size={22} />
            </span>
            <span>
              MyDuit<span className="brand-highlight">Gw</span>
            </span>
          </a>

          <div className="form-heading">
            <span className="form-eyebrow">
              {isRegister ? 'MULAI PERJALANANMU' : 'SELAMAT DATANG KEMBALI'}
            </span>

            <h2>
              {isRegister
                ? 'Buat akun baru.'
                : 'Senang melihatmu lagi.'}
            </h2>

            <p>
              {isRegister
                ? 'Daftar dan mulai kelola keuanganmu dengan lebih baik.'
                : 'Masuk untuk melanjutkan perjalanan finansialmu.'}
            </p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="auth-field">
              <label htmlFor="auth-email">Alamat email</label>

              <div className="auth-input-wrap">
                <Mail size={19} />

                <input
                  id="auth-email"
                  type="email"
                  placeholder="nama@email.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="auth-field">
              <div className="auth-label-row">
                <label htmlFor="auth-password">Password</label>

                <span className="auth-helper">
                  {isRegister
                    ? 'Minimal 6 karakter'
                    : 'Jaga kerahasiaan password'}
                </span>
              </div>

              <div className="auth-input-wrap">
                <LockKeyhole size={19} />

                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Masukkan password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  autoComplete={
                    isRegister ? 'new-password' : 'current-password'
                  }
                  minLength={6}
                  required
                />

                <button
                  className="password-toggle"
                  type="button"
                  onClick={() => setShowPassword(v => !v)}
                  aria-label={
                    showPassword
                      ? 'Sembunyikan password'
                      : 'Tampilkan password'
                  }
                >
                  {showPassword
                    ? <EyeOff size={19} />
                    : <Eye size={19} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="auth-alert error" role="alert">
                {error}
              </div>
            )}

            {success && (
              <div className="auth-alert success" role="status">
                {success}
              </div>
            )}

            <button
              className="auth-submit"
              type="submit"
              disabled={loading}
            >
              <span>
                {loading
                  ? 'Mohon tunggu...'
                  : isRegister
                    ? 'Buat akun'
                    : 'Masuk ke akun'}
              </span>

              {!loading && <ArrowRight size={19} />}
            </button>
          </form>

          <div className="auth-switch">
            {isRegister
              ? 'Sudah punya akun?'
              : 'Belum punya akun?'}
            {' '}

            <button
              type="button"
              onClick={() => {
                setIsRegister(v => !v)
                setError('')
                setSuccess('')
              }}
            >
              {isRegister ? 'Masuk sekarang' : 'Daftar gratis'}
            </button>
          </div>

          <div className="auth-security">
            <ShieldCheck size={17} />
            Data keuanganmu bersifat pribadi.
          </div>

          <p className="auth-legal">
            Gunakan akunmu untuk mengelola keuangan secara lebih terarah.
          </p>
        </div>
      </section>
    </main>
  )
}
