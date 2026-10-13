import { useEffect, useMemo, useState } from 'react'
import {
  CalendarDays,
  Download,
  LoaderCircle,
  TrendingUp
} from 'lucide-react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts'
import { supabase } from './lib/supabase'

type Transaction = {
  id: string
  title: string
  category: string
  amount: number
  type: 'income' | 'expense'
  transaction_date: string
}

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

const dateLabel = (s: string) =>
  new Date(`${s}T00:00:00`).toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  })

export default function MonthlyReport() {
  const now = new Date()
  const [month, setMonth] = useState(
    `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
  )
  const [items, setItems] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function load() {
      setLoading(true)
      setError('')

      const [y, m] = month.split('-').map(Number)
      const end = new Date(y, m, 0).getDate()

      const { data, error: e } = await supabase
        .from('transactions')
        .select('id,title,category,amount,type,transaction_date')
        .gte('transaction_date', `${month}-01`)
        .lte('transaction_date', `${month}-${String(end).padStart(2, '0')}`)
        .order('transaction_date', { ascending: true })

      if (!active) return

      if (e) {
        setError(e.message)
        setItems([])
      } else {
        setItems((data ?? []) as Transaction[])
      }

      setLoading(false)
    }

    void load()

    return () => {
      active = false
    }
  }, [month])

  const summary = useMemo(() => {
    const income = items
      .filter(t => t.type === 'income')
      .reduce((s, t) => s + Number(t.amount), 0)

    const expense = items
      .filter(t => t.type === 'expense')
      .reduce((s, t) => s + Number(t.amount), 0)

    return { income, expense, balance: income - expense }
  }, [items])

  const daily = useMemo(() => {
    const [y, m] = month.split('-').map(Number)
    const count = new Date(y, m, 0).getDate()

    return Array.from({ length: count }, (_, i) => {
      const day = i + 1
      const key = `${month}-${String(day).padStart(2, '0')}`
      const tx = items.filter(t => t.transaction_date === key)

      return {
        day: String(day),
        Pemasukan: tx
          .filter(t => t.type === 'income')
          .reduce((s, t) => s + Number(t.amount), 0),
        Pengeluaran: tx
          .filter(t => t.type === 'expense')
          .reduce((s, t) => s + Number(t.amount), 0)
      }
    })
  }, [items, month])

  const categories = useMemo(() => {
    const map = new Map<string, number>()

    items
      .filter(t => t.type === 'expense')
      .forEach(t => {
        const name = t.category || 'Lainnya'
        map.set(name, (map.get(name) || 0) + Number(t.amount))
      })

    return Array.from(map, ([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
  }, [items])

  const label = new Date(`${month}-01T00:00:00`).toLocaleDateString(
    'id-ID',
    { month: 'long', year: 'numeric' }
  )

  function exportReport() {
    const rows = [
      ['Laporan Keuangan Bulanan', label],
      [],
      ['Ringkasan', 'Jumlah'],
      ['Total Pemasukan', summary.income],
      ['Total Pengeluaran', summary.expense],
      ['Selisih', summary.balance],
      ['Jumlah Transaksi', items.length],
      [],
      ['Tanggal', 'Nama Transaksi', 'Kategori', 'Jenis', 'Nominal'],
      ...items.map(t => [
        t.transaction_date,
        t.title,
        t.category,
        t.type === 'income' ? 'Pemasukan' : 'Pengeluaran',
        t.amount
      ])
    ]

    const csv = rows
      .map(r =>
        r.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')
      )
      .join('\r\n')

    const url = URL.createObjectURL(
      new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' })
    )

    const a = document.createElement('a')
    a.href = url
    a.download = `laporan-keuangan-${month}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="report-page">
      <div className="report-heading">
        <div>
          <span className="eyebrow">ANALISIS KEUANGAN</span>
          <h2>Laporan Bulanan</h2>
          <p>Ringkasan pemasukan dan pengeluaran keuanganmu.</p>
        </div>

        <button
          className="primary"
          onClick={exportReport}
          disabled={loading || !items.length}
        >
          <Download size={17} /> Export CSV
        </button>
      </div>

      <div className="report-filter">
        <CalendarDays size={18} />
        <label htmlFor="report-month">Pilih bulan</label>
        <input
          id="report-month"
          type="month"
          value={month}
          onChange={e => setMonth(e.target.value)}
        />
        <span>{label}</span>
      </div>

      {error && <div className="alert error-alert">{error}</div>}

      {loading ? (
        <div className="empty-state">
          <LoaderCircle className="spinner" />
          Memuat laporan...
        </div>
      ) : (
        <>
          <section className="report-stats">
            <ReportStat label="Total Pemasukan" value={money(summary.income)} tone="green" />
            <ReportStat label="Total Pengeluaran" value={money(summary.expense)} tone="red" />
            <ReportStat label="Selisih Bulanan" value={money(summary.balance)} tone={summary.balance < 0 ? 'red' : 'purple'} />
            <ReportStat label="Total Transaksi" value={String(items.length)} tone="blue" />
          </section>

          <section className="report-grid">
            <article className="panel">
              <div className="panel-heading">
                <div>
                  <h3>Arus Kas Harian</h3>
                  <p>Pemasukan dan pengeluaran per hari</p>
                </div>
                <TrendingUp size={20} />
              </div>

              {items.length === 0 ? (
                <div className="empty-state">Belum ada transaksi pada bulan ini.</div>
              ) : (
                <div className="report-bar-chart">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={daily}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="day" interval={2} />
                      <YAxis
                        width={60}
                        tickFormatter={(v: number) =>
                          v >= 1000000
                            ? `${(v / 1000000).toFixed(1)}jt`
                            : v >= 1000
                              ? `${Math.round(v / 1000)}rb`
                              : String(v)
                        }
                      />
                      <Tooltip formatter={v => money(Number(v))} />
                      <Legend />
                      <Bar dataKey="Pemasukan" fill="#10b981" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="Pengeluaran" fill="#f43f5e" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </article>

            <article className="panel">
              <div className="panel-heading">
                <div>
                  <h3>Pengeluaran per Kategori</h3>
                  <p>Distribusi pengeluaran bulan ini</p>
                </div>
              </div>

              {categories.length === 0 ? (
                <div className="empty-state">Belum ada pengeluaran.</div>
              ) : (
                <>
                  <div className="report-pie-chart">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={categories}
                          dataKey="value"
                          nameKey="name"
                          innerRadius="55%"
                          outerRadius="78%"
                          paddingAngle={3}
                        >
                          {categories.map((c, i) => (
                            <Cell key={c.name} fill={COLORS[i % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip formatter={v => money(Number(v))} />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="report-category-list">
                    {categories.map((c, i) => (
                      <div key={c.name}>
                        <span>
                          <i style={{ background: COLORS[i % COLORS.length] }} />
                          {c.name}
                        </span>
                        <b>{money(c.value)}</b>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </article>
          </section>

          <section className="panel">
            <div className="panel-heading">
              <div>
                <h3>Detail Transaksi</h3>
                <p>{items.length} transaksi · {label}</p>
              </div>
            </div>

            {items.length === 0 ? (
              <div className="empty-state">Belum ada transaksi pada bulan yang dipilih.</div>
            ) : (
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Tanggal</th>
                      <th>Transaksi</th>
                      <th>Kategori</th>
                      <th>Jenis</th>
                      <th className="right">Nominal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...items]
                      .sort((a, b) => b.transaction_date.localeCompare(a.transaction_date))
                      .map(t => (
                        <tr key={t.id}>
                          <td>{dateLabel(t.transaction_date)}</td>
                          <td className="strong-cell">{t.title}</td>
                          <td>{t.category}</td>
                          <td>
                            <span className={`type-badge ${t.type}`}>
                              {t.type === 'income' ? 'Pemasukan' : 'Pengeluaran'}
                            </span>
                          </td>
                          <td className={`right amount ${t.type}`}>
                            {t.type === 'income' ? '+' : '−'}{money(Number(t.amount))}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}
    </div>
  )
}

function ReportStat({
  label,
  value,
  tone
}: {
  label: string
  value: string
  tone: string
}) {
  return (
    <article className="stat-card">
      <span>{label}</span>
      <strong className={tone}>{value}</strong>
      <small>Untuk bulan terpilih</small>
    </article>
  )
}