import { jsPDF } from 'jspdf'

export type ReportPdfItem = {
  title: string
  category: string
  amount: number
  type: 'income' | 'expense'
  transaction_date: string
}

export type ReportPdfInput = {
  monthLabel: string
  generatedAt: Date
  items: ReportPdfItem[]
  income: number
  expense: number
  filename: string
}

const PAGE_WIDTH = 210
const PAGE_HEIGHT = 297

// Kolom struk sempit di tengah halaman A4 agar nyaman dicetak.
const COLUMN_WIDTH = 88
const LEFT = (PAGE_WIDTH - COLUMN_WIDTH) / 2 + 5
const RIGHT = LEFT + COLUMN_WIDTH - 10
const CONTENT_WIDTH = RIGHT - LEFT

const TOP = 20
const BOTTOM = 276

const INK: [number, number, number] = [41, 40, 32]
const MUTED: [number, number, number] = [106, 101, 89]
const LINE: [number, number, number] = [185, 175, 159]

const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
  'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'
]

const numberFormat = new Intl.NumberFormat('id-ID', {
  maximumFractionDigits: 0
})

const formatMoney = (value: number) =>
  `${value < 0 ? '-' : ''}Rp ${numberFormat.format(Math.abs(value))}`

const shortDate = (iso: string) => {
  const [year, month, day] = iso.split('-')

  return day && month && year ? `${day}/${month}/${year}` : iso
}

const formatDateTime = (date: Date) => {
  const day = date.getDate()
  const month = MONTHS[date.getMonth()]
  const year = date.getFullYear()
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')

  return `${day} ${month} ${year} ${hours}:${minutes}`
}

export function buildReportPdf({
  monthLabel,
  generatedAt,
  items,
  income,
  expense
}: Omit<ReportPdfInput, 'filename'>): jsPDF {
  const doc = new jsPDF({
    unit: 'mm',
    format: 'a4',
    orientation: 'portrait'
  })

  let y = TOP

  const lineHeight = (size: number) => size * 0.3528 * 1.4

  function setText(size: number, style: 'normal' | 'bold', color: [number, number, number]) {
    doc.setFont('courier', style)
    doc.setFontSize(size)
    doc.setTextColor(color[0], color[1], color[2])
  }

  function write(
    value: string,
    options: {
      size?: number
      style?: 'normal' | 'bold'
      align?: 'left' | 'center' | 'right'
      color?: [number, number, number]
    } = {}
  ) {
    const size = options.size ?? 7.5
    const align = options.align ?? 'left'

    setText(size, options.style ?? 'normal', options.color ?? INK)

    const x = align === 'center' ? PAGE_WIDTH / 2 : align === 'right' ? RIGHT : LEFT

    doc.text(value, x, y, { align })
    y += lineHeight(size)
  }

  function row(
    label: string,
    value: string,
    options: { bold?: boolean; color?: [number, number, number] } = {}
  ) {
    const size = 7

    setText(size, options.bold ? 'bold' : 'normal', options.color ?? INK)
    doc.text(label, LEFT, y)
    doc.text(value, RIGHT, y, { align: 'right' })
    y += lineHeight(size)
  }

  function split(value: string, size: number) {
    setText(size, 'normal', INK)

    return doc.splitTextToSize(value, CONTENT_WIDTH) as string[]
  }

  function divider(char = '-', size = 6.5) {
    setText(size, 'normal', LINE)

    const charWidth = doc.getTextWidth(char)
    const count = Math.max(1, Math.floor(CONTENT_WIDTH / charWidth))

    write(char.repeat(count), { size, color: LINE })
  }

  function drawFullHeader() {
    write('MYDUITGW', { size: 14, style: 'bold', align: 'center' })
    write('BUKU KAS PRIBADI', { size: 6.5, align: 'center', color: MUTED })
    divider('=')

    write('LAPORAN BULANAN', { size: 9, style: 'bold', align: 'center' })
    write(monthLabel.toUpperCase(), { size: 8, align: 'center', color: MUTED })
    divider()

    row('Dicetak', formatDateTime(generatedAt))
    row('Jumlah transaksi', `${items.length} catatan`)
    divider('=')
  }

  function drawCompactHeader() {
    write('MYDUITGW', { size: 9, style: 'bold', align: 'center' })
    write(`${monthLabel.toUpperCase()} - LAPORAN BULANAN`, {
      size: 6.5,
      align: 'center',
      color: MUTED
    })
    divider('=')
  }

  function newPage() {
    doc.addPage('a4', 'portrait')
    y = TOP
    drawCompactHeader()
  }

  function ensureSpace(height: number) {
    if (y + height > BOTTOM) newPage()
  }

  doc.setProperties({
    title: `Struk Laporan ${monthLabel}`,
    subject: 'Laporan keuangan bulanan MyDuitGw',
    author: 'MyDuitGw',
    creator: 'MyDuitGw'
  })

  drawFullHeader()

  // Ringkasan
  ensureSpace(32)
  write('RINGKASAN', { size: 7, style: 'bold' })
  row('Pemasukan', formatMoney(income))
  row('Pengeluaran', formatMoney(expense))
  divider()
  row('Selisih bersih', formatMoney(income - expense), { bold: true })
  divider('=')

  // Daftar transaksi
  write('DAFTAR TRANSAKSI', { size: 7, style: 'bold' })
  y += 0.6

  if (items.length === 0) {
    write('Belum ada transaksi pada bulan ini.', {
      size: 7.5,
      align: 'center',
      color: MUTED
    })
  } else {
    items.forEach((item, index) => {
      const title = `${String(index + 1).padStart(2, '0')}. ${item.title}`
      const meta = `${shortDate(item.transaction_date)}  ${item.category}`

      const titleLines = split(title, 7.5)
      const metaLines = split(meta, 6.5)

      const titleHeight = titleLines.length * lineHeight(7.5)
      const metaHeight = metaLines.length * lineHeight(6.5)
      const amountHeight = lineHeight(7.5)
      const blockHeight = titleHeight + metaHeight + amountHeight + 1.4

      ensureSpace(blockHeight)

      titleLines.forEach(line => write(line, { size: 7.5, style: 'bold' }))
      metaLines.forEach(line => write(line, { size: 6.5, color: MUTED }))

      write(
        `${item.type === 'income' ? '+' : '-'} ${formatMoney(item.amount)}`,
        { size: 7.5, style: 'bold', align: 'right' }
      )

      y += 1
    })
  }

  // Penutup
  ensureSpace(24)
  divider('=')
  write('Terima kasih telah mencatat', { size: 7.5, align: 'center' })
  write('keuangan dengan rapi.', { size: 7.5, align: 'center' })
  divider()
  write('Dokumen dibuat otomatis oleh MyDuitGw.', {
    size: 6,
    align: 'center',
    color: MUTED
  })

  // Footer setiap halaman
  const totalPages = doc.getNumberOfPages()

  for (let page = 1; page <= totalPages; page += 1) {
    doc.setPage(page)
    setText(6.5, 'normal', MUTED)
    doc.text('MyDuitGw - struk laporan', LEFT, PAGE_HEIGHT - 9)
    doc.text(`Hal. ${page}/${totalPages}`, RIGHT, PAGE_HEIGHT - 9, {
      align: 'right'
    })
  }

  return doc
}

export function downloadReportPdf(input: ReportPdfInput): void {
  buildReportPdf(input).save(input.filename)
}
