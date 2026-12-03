import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import type { Session } from '@supabase/supabase-js'
import {
  ArrowDownCircle, ArrowLeftRight, ArrowUpCircle, CalendarDays,
  Download, FileText, LayoutDashboard, LoaderCircle, LogOut, Pencil,
  PiggyBank, Plus, Search, Target, Trash2, Wallet, X
} from 'lucide-react'
import {
  Area, AreaChart, CartesianGrid, Cell, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis
} from 'recharts'
import { supabase } from './lib/supabase'
import { downloadCsv } from './lib/csv'
import MonthlyReport from './MonthlyReport'

type Tab = 'dashboard' | 'transactions' | 'savings' | 'reports'
type TxType = 'income' | 'expense'

type Transaction = {
  id: string
  user_id: string
  title: string
  category: string
  amount: number
  type: TxType
  transaction_date: string
  created_at?: string
}

type Goal = {
  id: string
  user_id: string
  title: string
  target_amount: number
  saved_amount: number
  deadline: string | null
  created_at?: string
}

const CATEGORIES = [
  'Gaji', 'Bonus', 'Investasi', 'Makanan', 'Transportasi',
  'Belanja', 'Tagihan', 'Hiburan', 'Kesehatan', 'Pendidikan',
  'Tabungan', 'Lainnya'
]

const COLORS = [
  '#8b5cf6', '#06b6d4', '#f59e0b', '#f43f5e',
  '#10b981', '#6366f1', '#ec4899', '#64748b'
]

const money = (n: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(n)

const today = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

const dateLabel = (s: string) =>
  new Date(`${s}T00:00:00`).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })

const message = (e: unknown) =>
  e instanceof Error ? e.message : 'Terjadi kesalahan.'

export default function App() {
  const [session, setSession] = useState<Session | null>(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [tab, setTab] = useState<Tab>('dashboard')
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [goals, setGoals] = useState<Goal[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const [authMode, setAuthMode] = useState<'login' | 'register'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [authBusy, setAuthBusy] = useState(false)

  const [txModal, setTxModal] = useState(false)
  const [editTx, setEditTx] = useState<Transaction | null>(null)
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [type, setType] = useState<TxType>('expense')
  const [category, setCategory] = useState('Lainnya')
  const [txDate, setTxDate] = useState(today())
  const [txBusy, setTxBusy] = useState(false)

  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [monthFilter, setMonthFilter] = useState('')

  const [goalModal, setGoalModal] = useState(false)
  const [editGoal, setEditGoal] = useState<Goal | null>(null)
  const [goalTitle, setGoalTitle] = useState('')
  const [goalTarget, setGoalTarget] = useState('')
  const [goalSaved, setGoalSaved] = useState('0')
  const [goalDeadline, setGoalDeadline] = useState('')
  const [goalBusy, setGoalBusy] = useState(false)
  const [contributeGoal, setContributeGoal] = useState<Goal | null>(null)
  const [contributeAmount, setContributeAmount] = useState('')

  const dataRequestId = useRef(0)

  const clearData = useCallback(() => {
    dataRequestId.current += 1
    setTransactions([])
    setGoals([])
    setLoading(false)
  }, [])

  const loadData = useCallback(async (userId: string) => {
    const requestId = ++dataRequestId.current

    setLoading(true)
    setError('')

    try {
      const [tx, g] = await Promise.all([
        supabase
          .from('transactions')
          .select('*')
          .eq('user_id', userId)
          .order('transaction_date', { ascending: false })
          .order('created_at', { ascending: false }),
        supabase
          .from('savings_goals')
          .select('*')
          .eq('user_id', userId)
          .order('created_at', { ascending: false })
      ])

      if (tx.error) throw tx.error
      if (g.error) throw g.error

      // Abaikan respons lama jika user sudah berganti atau logout.
      if (requestId !== dataRequestId.current) return

      setTransactions((tx.data ?? []) as Transaction[])
      setGoals((g.data ?? []) as Goal[])
    } catch (e) {
      if (requestId === dataRequestId.current) setError(message(e))
    } finally {
      if (requestId === dataRequestId.current) setLoading(false)
    }
  }, [])

  useEffect(() => {
    let active = true

    supabase.auth.getSession().then(({ data, error: e }) => {
      if (!active) return

      if (e) setError(e.message)
      setSession(data.session)
      setAuthLoading(false)

      if (data.session) void loadData(data.session.user.id)
      else clearData()
    })

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((event, s) => {
      if (!active) return

      setSession(s)
      setAuthLoading(false)

      // Sesi awal sudah ditangani getSession di atas.
      if (event === 'INITIAL_SESSION') return

      if (!s) {
        clearData()
      } else if (event === 'SIGNED_IN') {
        clearData()
        void loadData(s.user.id)
      }
    })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [clearData, loadData])

  const summary = useMemo(() => {
    const income = transactions
      .filter(t => t.type === 'income')
      .reduce((s, t) => s + Number(t.amount), 0)

    const expense = transactions
      .filter(t => t.type === 'expense')
      .reduce((s, t) => s + Number(t.amount), 0)

    return { income, expense, balance: income - expense }
  }, [transactions])

  const filtered = useMemo(
    () =>
      transactions.filter(t =>
        (t.title.toLowerCase().includes(search.toLowerCase()) ||
          t.category.toLowerCase().includes(search.toLowerCase())) &&
        (typeFilter === 'all' || t.type === typeFilter) &&
        (categoryFilter === 'all' || t.category === categoryFilter) &&
        (!monthFilter || t.transaction_date.startsWith(monthFilter))
      ),
    [transactions, search, typeFilter, categoryFilter, monthFilter]
  )

  const monthly = useMemo(
    () =>
      Array.from({ length: 6 }, (_, i) => {
        const d = new Date()
        const date = new Date(d.getFullYear(), d.getMonth() - 5 + i, 1)
        const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
        const tx = transactions.filter(t => t.transaction_date.startsWith(key))

        return {
          month: date.toLocaleDateString('id-ID', { month: 'short' }),
          Pemasukan: tx
            .filter(t => t.type === 'income')
            .reduce((s, t) => s + Number(t.amount), 0),
          Pengeluaran: tx
            .filter(t => t.type === 'expense')
            .reduce((s, t) => s + Number(t.amount), 0)
        }
      }),
    [transactions]
  )

  const currentMonth = monthly[monthly.length - 1] ?? {
    month: '',
    Pemasukan: 0,
    Pengeluaran: 0
  }
  const monthNet = currentMonth.Pemasukan - currentMonth.Pengeluaran
  const monthLabel = new Date().toLocaleDateString('id-ID', {
    month: 'long',
    year: 'numeric'
  })

  const goalTotals = goals.reduce(
    (totals, goal) => ({
      saved: totals.saved + Number(goal.saved_amount),
      target: totals.target + Number(goal.target_amount)
    }),
    { saved: 0, target: 0 }
  )
  const goalProgress =
    goalTotals.target > 0
      ? Math.min(100, (goalTotals.saved / goalTotals.target) * 100)
      : 0

  const expensesByCategory = useMemo(() => {
    const map = new Map<string, number>()

    transactions
      .filter(t => t.type === 'expense')
      .forEach(t =>
        map.set(
          t.category || 'Lainnya',
          (map.get(t.category || 'Lainnya') || 0) + Number(t.amount)
        )
      )

    return Array.from(map, ([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
  }, [transactions])

  async function authSubmit(e: FormEvent) {
    e.preventDefault()
    setAuthBusy(true)
    setError('')
    setNotice('')

    try {
      if (authMode === 'register') {
        const { data, error: e2 } = await supabase.auth.signUp({
          email: email.trim(),
          password
        })

        if (e2) throw e2

        setNotice(
          data.session
            ? 'Akun berhasil dibuat.'
            : 'Pendaftaran berhasil. Periksa email jika perlu konfirmasi.'
        )
      } else {
        const { error: e2 } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password
        })

        if (e2) throw e2
        setNotice('Berhasil login.')
      }
    } catch (e2) {
      setError(message(e2))
    } finally {
      setAuthBusy(false)
    }
  }

  async function logout() {
    const { error: e } = await supabase.auth.signOut()

    if (e) {
      setError(e.message)
    } else {
      setTab('dashboard')
      setNotice('Berhasil logout.')
    }
  }

  function newTx() {
    setEditTx(null)
    setTitle('')
    setAmount('')
    setType('expense')
    setCategory('Lainnya')
    setTxDate(today())
    setTxModal(true)
  }

  function editTransaction(t: Transaction) {
    setEditTx(t)
    setTitle(t.title)
    setAmount(String(t.amount))
    setType(t.type)
    setCategory(t.category)
    setTxDate(t.transaction_date)
    setTxModal(true)
  }

  async function saveTx(e: FormEvent) {
    e.preventDefault()
    if (!session?.user.id) return

    const n = Number(amount)

    if (!title.trim() || !Number.isFinite(n) || n <= 0) {
      setError('Nama dan nominal transaksi harus valid.')
      return
    }

    setTxBusy(true)
    setError('')

    try {
      const payload = {
        user_id: session.user.id,
        title: title.trim(),
        amount: n,
        type,
        category,
        transaction_date: txDate
      }

      const result = editTx
        ? await supabase
            .from('transactions')
            .update(payload)
            .eq('id', editTx.id)
            .eq('user_id', session.user.id)
        : await supabase.from('transactions').insert(payload)

      if (result.error) throw result.error

      setTxModal(false)
      setNotice(editTx ? 'Transaksi diperbarui.' : 'Transaksi ditambahkan.')
      await loadData(session.user.id)
    } catch (e2) {
      setError(message(e2))
    } finally {
      setTxBusy(false)
    }
  }

  async function deleteTx(t: Transaction) {
    if (
      !session?.user.id ||
      !confirm(`Hapus transaksi "${t.title}"?`)
    ) return

    const { error: e } = await supabase
      .from('transactions')
      .delete()
      .eq('id', t.id)
      .eq('user_id', session.user.id)

    if (e) {
      setError(e.message)
    } else {
      setNotice('Transaksi dihapus.')
      await loadData(session.user.id)
    }
  }

  function exportCsv(items: Transaction[], filename: string) {
    downloadCsv(filename, [
      ['Tanggal', 'Nama Transaksi', 'Kategori', 'Jenis', 'Nominal'],
      ...items.map(t => [
        t.transaction_date,
        t.title,
        t.category,
        t.type === 'income' ? 'Pemasukan' : 'Pengeluaran',
        t.amount
      ])
    ])
  }

  function newGoal() {
    setEditGoal(null)
    setGoalTitle('')
    setGoalTarget('')
    setGoalSaved('0')
    setGoalDeadline('')
    setGoalModal(true)
  }

  function editGoalForm(g: Goal) {
    setEditGoal(g)
    setGoalTitle(g.title)
    setGoalTarget(String(g.target_amount))
    setGoalSaved(String(g.saved_amount))
    setGoalDeadline(g.deadline || '')
    setGoalModal(true)
  }

  async function saveGoal(e: FormEvent) {
    e.preventDefault()
    if (!session?.user.id) return

    const target = Number(goalTarget)
    const saved = Number(goalSaved)

    if (
      !goalTitle.trim() ||
      target <= 0 ||
      saved < 0 ||
      !Number.isFinite(target) ||
      !Number.isFinite(saved)
    ) {
      setError('Data target tabungan tidak valid.')
      return
    }

    setGoalBusy(true)
    setError('')

    try {
      const payload = {
        user_id: session.user.id,
        title: goalTitle.trim(),
        target_amount: target,
        saved_amount: saved,
        deadline: goalDeadline || null
      }

      const result = editGoal
        ? await supabase
            .from('savings_goals')
            .update(payload)
            .eq('id', editGoal.id)
            .eq('user_id', session.user.id)
        : await supabase.from('savings_goals').insert(payload)

      if (result.error) throw result.error

      setGoalModal(false)
      setNotice(editGoal ? 'Target diperbarui.' : 'Target tabungan dibuat.')
      await loadData(session.user.id)
    } catch (e) {
      setError(message(e))
    } finally {
      setGoalBusy(false)
    }
  }

  async function deleteGoal(g: Goal) {
    if (
      !session?.user.id ||
      !confirm(`Hapus target tabungan "${g.title}"?`)
    ) return

    const { error: e } = await supabase
      .from('savings_goals')
      .delete()
      .eq('id', g.id)
      .eq('user_id', session.user.id)

    if (e) {
      setError(e.message)
    } else {
      setNotice('Target tabungan dihapus.')
      await loadData(session.user.id)
    }
  }

  async function addContribution(e: FormEvent) {
    e.preventDefault()
    if (!session?.user.id || !contributeGoal) return

    const added = Number(contributeAmount)

    if (!Number.isFinite(added) || added <= 0) {
      setError('Nominal tabungan harus lebih dari nol.')
      return
    }

    setGoalBusy(true)
    setError('')

    try {
      const { error: e2 } = await supabase
        .from('savings_goals')
        .update({
          saved_amount: Number(contributeGoal.saved_amount) + added
        })
        .eq('id', contributeGoal.id)
        .eq('user_id', session.user.id)

      if (e2) throw e2

      setContributeGoal(null)
      setContributeAmount('')
      setNotice('Tabungan berhasil ditambahkan.')
      await loadData(session.user.id)
    } catch (e2) {
      setError(message(e2))
    } finally {
      setGoalBusy(false)
    }
  }

  if (authLoading) {
    return (
      <div className="screen-center">
        <LoaderCircle className="spinner" size={32} aria-hidden="true" />
        <p>Memuat MyDuitGw...</p>
      </div>
    )
  }

  if (!session) {
    return (
      <div className="auth-layout">
        <div className="auth-decoration">
          <div className="brand-mark"><Wallet size={27} aria-hidden="true" /></div>
          <span className="eyebrow">ATUR UANG, ATUR MASA DEPAN</span>
          <h1>Keuangan lebih rapi, hidup lebih tenang.</h1>
          <p>
            Catat pemasukan, kendalikan pengeluaran, dan wujudkan target
            tabunganmu dalam satu tempat.
          </p>
          <div className="auth-mini-stats">
            <div><span>Catat</span><b>Transaksi</b></div>
            <div><span>Pantau</span><b>Keuangan</b></div>
            <div><span>Raih</span><b>Target</b></div>
          </div>
        </div>

        <div className="auth-form-wrap">
          <form className="auth-card" onSubmit={authSubmit}>
            <div className="brand-mark small"><Wallet size={22} aria-hidden="true" /></div>
            <h2>{authMode === 'login' ? 'Selamat datang!' : 'Buat akun baru'}</h2>
            <p className="muted">
              {authMode === 'login'
                ? 'Masuk untuk mengelola keuanganmu.'
                : 'Daftar untuk mulai mengatur keuangan.'}
            </p>

            {error && <div className="alert error-alert">{error}</div>}
            {notice && <div className="alert success-alert">{notice}</div>}

            <label htmlFor="auth-email">Email</label>
            <input
              id="auth-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="nama@email.com"
              required
            />

            <label htmlFor="auth-password">Password</label>
            <input
              id="auth-password"
              type="password"
              autoComplete={authMode === 'login' ? 'current-password' : 'new-password'}
              value={password}
              onChange={e => setPassword(e.target.value)}
              minLength={6}
              placeholder="Minimal 6 karakter"
              required
            />

            <button className="primary full auth-submit" disabled={authBusy}>
              {authBusy
                ? 'Mohon tunggu...'
                : authMode === 'login'
                  ? 'Masuk'
                  : 'Daftar'}
            </button>

            <p className="auth-switch">
              {authMode === 'login' ? 'Belum punya akun?' : 'Sudah punya akun?'}{' '}
              <button
                type="button"
                className="text-action"
                onClick={() => {
                  setAuthMode(authMode === 'login' ? 'register' : 'login')
                  setError('')
                  setNotice('')
                }}
              >
                {authMode === 'login' ? 'Daftar sekarang' : 'Masuk'}
              </button>
            </p>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-mark"><Wallet size={22} aria-hidden="true" /></div>
          <div>
            <b>MyDuit<span className="brand-highlight">Gw</span></b>
            <span className="brand-tagline">Buku kas pribadi</span>
          </div>
        </div>

        <div className="sidebar-balance">
          <div className="balance-head">
            <span>Arus kas {monthLabel}</span>
            <span className={`balance-state ${monthNet < 0 ? 'negative' : ''}`}>
              {monthNet < 0 ? 'Defisit' : monthNet > 0 ? 'Surplus' : 'Seimbang'}
            </span>
          </div>
          <strong title={money(monthNet)}>{money(monthNet)}</strong>
          <div className="balance-split">
            <div>
              <small><i /> Masuk</small>
              <b title={money(currentMonth.Pemasukan)}>{money(currentMonth.Pemasukan)}</b>
            </div>
            <div className="out">
              <small><i /> Keluar</small>
              <b title={money(currentMonth.Pengeluaran)}>{money(currentMonth.Pengeluaran)}</b>
            </div>
          </div>
        </div>

        <p className="nav-label">Menu</p>
        <nav className="side-nav" aria-label="Navigasi utama">
          <button
            type="button"
            className={tab === 'dashboard' ? 'active' : ''}
            aria-current={tab === 'dashboard' ? 'page' : undefined}
            onClick={() => setTab('dashboard')}
          >
            <LayoutDashboard size={19} aria-hidden="true" />
            <span>Dashboard</span>
          </button>
          <button
            type="button"
            className={tab === 'transactions' ? 'active' : ''}
            aria-current={tab === 'transactions' ? 'page' : undefined}
            onClick={() => setTab('transactions')}
          >
            <ArrowLeftRight size={19} aria-hidden="true" />
            <span>Transaksi</span>
          </button>
          <button
            type="button"
            className={tab === 'savings' ? 'active' : ''}
            aria-current={tab === 'savings' ? 'page' : undefined}
            onClick={() => setTab('savings')}
          >
            <PiggyBank size={19} aria-hidden="true" />
            <span>Target Tabungan</span>
            {goals.length > 0 && <span className="nav-count" aria-hidden="true">{goals.length}</span>}
          </button>
          <button
            type="button"
            className={tab === 'reports' ? 'active' : ''}
            aria-current={tab === 'reports' ? 'page' : undefined}
            onClick={() => setTab('reports')}
          >
            <FileText size={19} aria-hidden="true" />
            <span>Laporan Bulanan</span>
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <div className="user-avatar">{session.user.email?.charAt(0).toUpperCase() || 'U'}</div>
            <div className="user-info">
              <b>Akun Saya</b>
              <span title={session.user.email}>{session.user.email}</span>
            </div>
          </div>
          <button
            className="logout-button"
            type="button"
            onClick={() => void logout()}
            aria-label="Keluar dari akun"
          >
            <LogOut size={17} aria-hidden="true" />
            <span>Keluar</span>
          </button>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div>
            <span className="eyebrow">Buku kas pribadi</span>
            <h1>
              {tab === 'dashboard'
                ? 'Dashboard'
                : tab === 'transactions'
                  ? 'Transaksi'
                  : tab === 'savings'
                    ? 'Target Tabungan'
                    : 'Laporan Bulanan'}
            </h1>
          </div>
          <div className="topbar-actions">
            <span className="today-label"><CalendarDays size={16} aria-hidden="true" /> {dateLabel(today())}</span>
            {tab === 'savings' ? (
              <button className="primary" type="button" onClick={newGoal}><Plus size={17} aria-hidden="true" /> Tambah Target</button>
            ) : (
              <button className="primary" type="button" onClick={newTx}><Plus size={17} aria-hidden="true" /> Tambah Transaksi</button>
            )}
          </div>
        </header>

        {error && (
          <div className="alert error-alert page-alert">
            <span>{error}</span>
            <button className="icon-btn" type="button" onClick={() => setError('')} aria-label="Tutup pesan kesalahan"><X size={17} aria-hidden="true" /></button>
          </div>
        )}

        {notice && (
          <div className="alert success-alert page-alert">
            <span>{notice}</span>
            <button className="icon-btn" type="button" onClick={() => setNotice('')} aria-label="Tutup pesan"><X size={17} aria-hidden="true" /></button>
          </div>
        )}

        {loading && (
          <div className="loading-line"><LoaderCircle size={16} className="spinner" aria-hidden="true" /> Memuat data...</div>
        )}

        {tab === 'dashboard' && (
          <div className="content-stack">
            <section className="month-band">
              <div className="month-band-copy">
                <span className="month-band-label">Bulan ini</span>
                <h2>Arus kas {monthLabel}</h2>
                <p>Selisih pemasukan dan pengeluaran bulan berjalan, dihitung dari transaksi yang sudah dicatat.</p>
              </div>
              <div className="month-band-figure">
                <small>Selisih bersih</small>
                <strong className={monthNet < 0 ? 'negative' : ''}>{money(monthNet)}</strong>
                <div className="month-band-split">
                  <span><i /> Masuk {money(currentMonth.Pemasukan)}</span>
                  <span className="out"><i /> Keluar {money(currentMonth.Pengeluaran)}</span>
                </div>
              </div>
            </section>

            <section className="stats-grid">
              <Stat label="Saldo Bersih" value={money(summary.balance)} icon={<Wallet size={20} />} tone="purple" />
              <Stat label="Total Pemasukan" value={money(summary.income)} icon={<ArrowDownCircle size={20} />} tone="green" />
              <Stat label="Total Pengeluaran" value={money(summary.expense)} icon={<ArrowUpCircle size={20} />} tone="red" />
              <Stat label="Target Tabungan" value={String(goals.length)} icon={<Target size={20} />} tone="neutral" />
            </section>

            <section className="charts-grid">
              <article className="panel">
                <PanelHeading title="Arus Kas" subtitle="Pemasukan dan pengeluaran selama 6 bulan terakhir" />
                <div className="chart-area">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={monthly} margin={{ top: 10, right: 8, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="incomeFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#10b981" stopOpacity={0.25} />
                          <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="expenseFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#f43f5e" stopOpacity={0.2} />
                          <stop offset="100%" stopColor="#f43f5e" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="month" axisLine={false} tickLine={false} />
                      <YAxis
                        axisLine={false}
                        tickLine={false}
                        width={55}
                        tickFormatter={v => v >= 1000000 ? `${Math.round(v / 1000000)}jt` : v >= 1000 ? `${Math.round(v / 1000)}rb` : String(v)}
                      />
                      <Tooltip formatter={v => money(Number(v))} />
                      <Area dataKey="Pemasukan" stroke="#10b981" fill="url(#incomeFill)" strokeWidth={2} />
                      <Area dataKey="Pengeluaran" stroke="#f43f5e" fill="url(#expenseFill)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </article>

              <article className="panel">
                <PanelHeading title="Pengeluaran per Kategori" subtitle="Seluruh transaksi pengeluaran" />
                {expensesByCategory.length === 0 ? (
                  <Empty text="Belum ada data pengeluaran." />
                ) : (
                  <>
                    <div className="chart-pie">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={expensesByCategory}
                            dataKey="value"
                            nameKey="name"
                            innerRadius="55%"
                            outerRadius="80%"
                            paddingAngle={3}
                          >
                            {expensesByCategory.map((v, i) => (
                              <Cell key={v.name} fill={COLORS[i % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip formatter={v => money(Number(v))} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="legend-list">
                      {expensesByCategory.slice(0, 6).map((v, i) => (
                        <div key={v.name}>
                          <span><i style={{ background: COLORS[i % COLORS.length] }} />{v.name}</span>
                          <b>{money(v.value)}</b>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </article>
            </section>

            <section className="panel">
              <PanelHeading
                title="Transaksi Terbaru"
                subtitle="Aktivitas keuangan terakhir"
                action={<button className="text-action" onClick={() => setTab('transactions')}>Lihat semua</button>}
              />
              <TransactionTable items={transactions.slice(0, 5)} onEdit={editTransaction} onDelete={deleteTx} />
            </section>
          </div>
        )}

        {tab === 'transactions' && (
          <div className="content-stack">
            <section className="stats-grid">
              <Stat label="Total Pemasukan" value={money(summary.income)} tone="green" />
              <Stat label="Total Pengeluaran" value={money(summary.expense)} tone="red" />
              <Stat label="Transaksi Ditampilkan" value={String(filtered.length)} tone="purple" />
            </section>

            <section className="panel">
              <PanelHeading
                title="Daftar Transaksi"
                subtitle="Kelola pemasukan dan pengeluaran"
                action={
                  <button className="secondary" onClick={() => exportCsv(filtered, `transaksi-${today()}.csv`)} disabled={!filtered.length}>
                    <Download size={16} aria-hidden="true" /> Export CSV
                  </button>
                }
              />

              <div className="filters">
                <div className="filter-field search-field">
                  <label htmlFor="tx-search">Cari</label>
                  <div className="search-box">
                    <Search size={16} aria-hidden="true" />
                    <input id="tx-search" placeholder="Nama atau kategori..." value={search} onChange={e => setSearch(e.target.value)} />
                  </div>
                </div>

                <div className="filter-field">
                  <label htmlFor="tx-type">Jenis</label>
                  <select id="tx-type" value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
                    <option value="all">Semua jenis</option>
                    <option value="income">Pemasukan</option>
                    <option value="expense">Pengeluaran</option>
                  </select>
                </div>

                <div className="filter-field">
                  <label htmlFor="tx-category">Kategori</label>
                  <select id="tx-category" value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}>
                    <option value="all">Semua kategori</option>
                    {Array.from(new Set(transactions.map(t => t.category))).sort().map(c => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div className="filter-field">
                  <label htmlFor="tx-month">Bulan</label>
                  <div className="month-input">
                    <CalendarDays size={16} aria-hidden="true" />
                    <input id="tx-month" type="month" value={monthFilter} onChange={e => setMonthFilter(e.target.value)} />
                  </div>
                </div>

                <button type="button" className="text-action" onClick={() => {
                  setSearch('')
                  setTypeFilter('all')
                  setCategoryFilter('all')
                  setMonthFilter('')
                }}>Reset</button>
              </div>

              <TransactionTable items={filtered} onEdit={editTransaction} onDelete={deleteTx} />
            </section>
          </div>
        )}

        {tab === 'savings' && (
          <div className="content-stack">
            {goals.length > 0 && (
              <section className="savings-banner">
                <div className="savings-banner-icon">
                  <Target size={26} aria-hidden="true" />
                </div>
                <div className="savings-banner-copy">
                  <span>Tabungan terkumpul</span>
                  <h2>{money(goalTotals.saved)}</h2>
                  <p>dari {money(goalTotals.target)} di {goals.length} target aktif</p>
                </div>
                <div className="savings-banner-progress">
                  <div className="savings-banner-label">
                    <span>Total progres</span>
                    <b>{goalProgress.toFixed(1)}%</b>
                  </div>
                  <div className="progress-track">
                    <div style={{ width: `${goalProgress}%` }} />
                  </div>
                </div>
              </section>
            )}

            {goals.length === 0 ? (
              <section className="panel empty-goals">
                <PiggyBank size={42} aria-hidden="true" />
                <h2>Belum ada target tabungan</h2>
                <p>Buat target pertamamu dan pantau perkembangannya.</p>
                <button className="primary" type="button" onClick={newGoal}><Plus size={17} aria-hidden="true" /> Buat Target</button>
              </section>
            ) : (
              <section className="goals-grid">
                {goals.map(g => {
                  const target = Number(g.target_amount)
                  const saved = Number(g.saved_amount)
                  const progress = target > 0 ? Math.min(100, saved / target * 100) : 0

                  return (
                    <article className="panel goal-card" key={g.id}>
                      <div className="goal-top">
                        <div className="goal-icon"><PiggyBank aria-hidden="true" /></div>
                        <div className="row-actions">
                          <button className="icon-btn" onClick={() => editGoalForm(g)} aria-label="Edit target"><Pencil size={16} aria-hidden="true" /></button>
                          <button className="icon-btn danger" onClick={() => void deleteGoal(g)} aria-label="Hapus target"><Trash2 size={16} aria-hidden="true" /></button>
                        </div>
                      </div>

                      <h3>{g.title}</h3>
                      {g.deadline && <p className="muted"><CalendarDays size={14} aria-hidden="true" /> Target: {dateLabel(g.deadline)}</p>}

                      <div className="progress-label"><span>Progress</span><b>{progress.toFixed(1)}%</b></div>
                      <div className="progress-track"><div style={{ width: `${progress}%` }} /></div>

                      <div className="goal-numbers">
                        <div><small>Sudah terkumpul</small><b>{money(saved)}</b></div>
                        <div><small>Target</small><b>{money(target)}</b></div>
                      </div>

                      <p className="goal-left">{saved >= target ? 'Target tercapai!' : `Kurang ${money(target - saved)} lagi`}</p>

                      <button
                        className="primary full"
                        disabled={saved >= target}
                        onClick={() => {
                          setContributeGoal(g)
                          setContributeAmount('')
                        }}
                      >
                        <Plus size={16} aria-hidden="true" /> Tambah Tabungan
                      </button>
                    </article>
                  )
                })}
              </section>
            )}
          </div>
        )}

        {tab === 'reports' && <MonthlyReport />}
      </main>

      {txModal && (
        <Modal
          title={editTx ? 'Edit Transaksi' : 'Tambah Transaksi'}
          subtitle="Isi informasi transaksi keuanganmu."
          onClose={() => setTxModal(false)}
        >
          <form className="form-stack" onSubmit={saveTx}>
            <label htmlFor="tx-title">Nama transaksi</label>
            <input id="tx-title" value={title} onChange={e => setTitle(e.target.value)} maxLength={120} required placeholder="Contoh: Gaji bulanan" />

            <label>Jenis transaksi</label>
            <div className="type-switch" role="group" aria-label="Jenis transaksi">
              <button type="button" className={type === 'income' ? 'selected income' : ''} aria-pressed={type === 'income'} onClick={() => { setType('income'); setCategory('Gaji') }}>Pemasukan</button>
              <button type="button" className={type === 'expense' ? 'selected expense' : ''} aria-pressed={type === 'expense'} onClick={() => { setType('expense'); setCategory('Lainnya') }}>Pengeluaran</button>
            </div>

            <label htmlFor="tx-amount">Nominal (Rp)</label>
            <input id="tx-amount" type="number" min="1" step="1" value={amount} onChange={e => setAmount(e.target.value)} required placeholder="150000" />

            <label htmlFor="tx-category">Kategori</label>
            <select id="tx-category" value={category} onChange={e => setCategory(e.target.value)}>
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>

            <label htmlFor="tx-date">Tanggal</label>
            <input id="tx-date" type="date" value={txDate} onChange={e => setTxDate(e.target.value)} required />

            <div className="modal-actions">
              <button type="button" className="secondary" onClick={() => setTxModal(false)}>Batal</button>
              <button className="primary" disabled={txBusy}>{txBusy ? 'Menyimpan...' : 'Simpan'}</button>
            </div>
          </form>
        </Modal>
      )}

      {goalModal && (
        <Modal
          title={editGoal ? 'Edit Target Tabungan' : 'Buat Target Tabungan'}
          subtitle="Tentukan tujuan tabunganmu."
          onClose={() => setGoalModal(false)}
        >
          <form className="form-stack" onSubmit={saveGoal}>
            <label htmlFor="goal-title">Nama target</label>
            <input id="goal-title" value={goalTitle} onChange={e => setGoalTitle(e.target.value)} maxLength={120} required placeholder="Contoh: Beli laptop" />

            <label htmlFor="goal-target">Nominal target (Rp)</label>
            <input id="goal-target" type="number" min="1" value={goalTarget} onChange={e => setGoalTarget(e.target.value)} required />

            <label htmlFor="goal-saved">Tabungan saat ini (Rp)</label>
            <input id="goal-saved" type="number" min="0" value={goalSaved} onChange={e => setGoalSaved(e.target.value)} required />

            <label htmlFor="goal-deadline">Tenggat (opsional)</label>
            <input id="goal-deadline" type="date" value={goalDeadline} onChange={e => setGoalDeadline(e.target.value)} />

            <div className="modal-actions">
              <button type="button" className="secondary" onClick={() => setGoalModal(false)}>Batal</button>
              <button className="primary" disabled={goalBusy}>{goalBusy ? 'Menyimpan...' : 'Simpan Target'}</button>
            </div>
          </form>
        </Modal>
      )}

      {contributeGoal && (
        <Modal
          title="Tambah Tabungan"
          subtitle={contributeGoal.title}
          onClose={() => setContributeGoal(null)}
        >
          <form className="form-stack" onSubmit={addContribution}>
            <label htmlFor="contribution-amount">Nominal tambahan (Rp)</label>
            <input id="contribution-amount" type="number" min="1" value={contributeAmount} onChange={e => setContributeAmount(e.target.value)} required placeholder="250000" />
            <p className="muted">Tabungan saat ini: {money(Number(contributeGoal.saved_amount))}</p>

            <div className="modal-actions">
              <button type="button" className="secondary" onClick={() => setContributeGoal(null)}>Batal</button>
              <button className="primary" disabled={goalBusy}>{goalBusy ? 'Menyimpan...' : 'Simpan Tabungan'}</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  )
}

function Stat({ label, value, icon, tone }: { label: string; value: string; icon?: ReactNode; tone: string }) {
  return (
    <article className="stat-card">
      <div className="stat-top">
        <span>{label}</span>
        {icon && <div className={`stat-icon ${tone}`} aria-hidden="true">{icon}</div>}
      </div>
      <strong>{value}</strong>
    </article>
  )
}

function PanelHeading({ title, subtitle, action }: { title: string; subtitle: string; action?: ReactNode }) {
  return (
    <div className="panel-heading">
      <div><h2>{title}</h2><p>{subtitle}</p></div>
      {action}
    </div>
  )
}

function Empty({ text }: { text: string }) {
  return <div className="empty-state">{text}</div>
}

function TransactionTable({
  items, onEdit, onDelete
}: {
  items: Transaction[]
  onEdit: (t: Transaction) => void
  onDelete: (t: Transaction) => void
}) {
  if (!items.length) return <Empty text="Belum ada transaksi untuk ditampilkan." />

  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            <th>Tanggal</th><th>Transaksi</th><th>Kategori</th>
            <th>Jenis</th><th className="right">Nominal</th><th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {items.map(t => (
            <tr key={t.id}>
              <td className="cell-date">{dateLabel(t.transaction_date)}</td>
              <td className="strong-cell cell-title">
                <span className="tx-title">{t.title}</span>
                <span className="tx-meta">
                  {dateLabel(t.transaction_date)} · {t.category} · {t.type === 'income' ? 'Pemasukan' : 'Pengeluaran'}
                </span>
              </td>
              <td className="cell-category">{t.category}</td>
              <td className="cell-type"><span className={`type-badge ${t.type}`}>{t.type === 'income' ? 'Pemasukan' : 'Pengeluaran'}</span></td>
              <td className={`right amount cell-amount ${t.type}`}>{t.type === 'income' ? '+' : '−'}{money(Number(t.amount))}</td>
              <td className="cell-actions">
                <div className="row-actions">
                  <button className="icon-btn" onClick={() => onEdit(t)} aria-label={`Edit ${t.title}`}><Pencil size={15} aria-hidden="true" /></button>
                  <button className="icon-btn danger" onClick={() => onDelete(t)} aria-label={`Hapus ${t.title}`}><Trash2 size={15} aria-hidden="true" /></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Modal({
  title, subtitle, onClose, children
}: {
  title: string
  subtitle: string
  onClose: () => void
  children: ReactNode
}) {
  const cardRef = useRef<HTMLElement>(null)
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  })

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    const card = cardRef.current
    const focusables = () =>
      Array.from(
        card?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href]'
        ) ?? []
      )

    focusables()[0]?.focus()

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault()
        onCloseRef.current()
        return
      }

      if (e.key !== 'Tab') return

      const list = focusables()
      if (!list.length) return

      const first = list[0]
      const last = list[list.length - 1]

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      previous?.focus()
    }
  }, [])

  return (
    <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}>
      <section
        className="modal-card"
        ref={cardRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className="modal-heading">
          <div><h3 id="modal-title">{title}</h3><p>{subtitle}</p></div>
          <button className="icon-btn" type="button" onClick={onClose} aria-label="Tutup"><X size={19} aria-hidden="true" /></button>
        </div>
        {children}
      </section>
    </div>
  )
}