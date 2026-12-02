export type CsvCell = string | number | null | undefined

// Excel/Sheets mengeksekusi sel yang diawali karakter ini sebagai formula.
const FORMULA_PREFIX = /^[=+\-@\t\r]/

function escapeCell(value: CsvCell): string {
  let text = String(value ?? '')

  // Hanya teks yang bisa menjadi formula; angka negatif tetap ditulis sebagai angka.
  if (typeof value === 'string' && FORMULA_PREFIX.test(text)) {
    text = `'${text}`
  }

  return `"${text.replace(/"/g, '""')}"`
}

export function downloadCsv(filename: string, rows: CsvCell[][]): void {
  const csv = rows.map(row => row.map(escapeCell).join(',')).join('\r\n')

  const url = URL.createObjectURL(
    new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' })
  )

  const link = document.createElement('a')

  link.href = url
  link.download = filename
  link.style.display = 'none'
  document.body.appendChild(link)
  link.click()
  link.remove()

  // Beri waktu browser memulai unduhan sebelum URL dibersihkan.
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
