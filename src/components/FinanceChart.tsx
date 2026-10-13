
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts'

type Transaction = {
  amount: number
  type: 'income' | 'expense'
  transaction_date: string
}

type Props = {
  transactions: Transaction[]
}

const monthNames = [
  'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
  'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des',
]

const currency = (value: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value)

export default function FinanceChart({ transactions }: Props) {
  const now = new Date()

  const chartData = Array.from({ length: 6 }, (_, index) => {
    const monthDate = new Date(
      now.getFullYear(),
      now.getMonth() - 5 + index,
      1,
    )

    const year = monthDate.getFullYear()
    const month = monthDate.getMonth()

    const monthlyTransactions = transactions.filter((item) => {
      const [transactionYear, transactionMonth] =
        item.transaction_date.split('-').map(Number)

      return (
        transactionYear === year &&
        transactionMonth === month + 1
      )
    })

    return {
      month: `${monthNames[month]} ${String(year).slice(-2)}`,
      income: monthlyTransactions
        .filter((item) => item.type === 'income')
        .reduce((sum, item) => sum + Number(item.amount), 0),
      expense: monthlyTransactions
        .filter((item) => item.type === 'expense')
        .reduce((sum, item) => sum + Number(item.amount), 0),
    }
  })

  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-5 sm:p-6">
      <div className="mb-6">
        <h3 className="text-lg font-bold">Arus Kas Bulanan</h3>
        <p className="mt-1 text-sm text-gray-500">
          Perbandingan pemasukan dan pengeluaran selama 6 bulan terakhir.
        </p>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 8, right: 8, left: 8, bottom: 4 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#E5E7EB"
            />

            <XAxis
              dataKey="month"
              tick={{ fill: '#6B7280', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              tickFormatter={(value: number) =>
                value >= 1000000
                  ? `${(value / 1000000).toLocaleString('id-ID')} jt`
                  : value >= 1000
                    ? `${value / 1000} rb`
                    : String(value)
              }
              tick={{ fill: '#6B7280', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              width={60}
            />

            <Tooltip
              formatter={(value) => currency(Number(value))}
              contentStyle={{
                borderRadius: 12,
                border: '1px solid #E5E7EB',
              }}
            />

            <Legend />

            <Bar
              dataKey="income"
              name="Pemasukan"
              fill="#059669"
              radius={[5, 5, 0, 0]}
              maxBarSize={32}
            />

            <Bar
              dataKey="expense"
              name="Pengeluaran"
              fill="#F59E0B"
              radius={[5, 5, 0, 0]}
              maxBarSize={32}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}
