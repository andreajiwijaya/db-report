import { MONTHLY_PUBLICATION_TARGET, UP3_LIST } from './constants.js'
import { getMonthKey, getMonthlyCompletionStats, getPeriodDate } from './dataUtils.js'

function getRealizationMonths(data, currentMonthKey) {
  return [...new Set([
    currentMonthKey,
    ...data
      .map(getPeriodDate)
      .filter(Boolean)
      .map(getMonthKey)
      .filter(Boolean),
  ].filter(Boolean))].sort()
}

function getRealizationMonthLabels(months) {
  const hasMultipleYears = new Set(months.map((month) => month.slice(0, 4))).size > 1
  return months.map((month) => {
    const [year, monthNumber] = month.split('-').map(Number)
    const label = new Date(year, monthNumber - 1, 1)
      .toLocaleDateString('id-ID', { month: 'short' })
      .toLocaleUpperCase('id-ID')
    return hasMultipleYears ? `${label} ${year}` : label
  })
}

export async function buildRealizationWorkbook(data, currentMonthKey, generatedAt = new Date()) {
  const { default: XLSX } = await import('xlsx-js-style')

  function setCellStyle(sheet, row, column, style) {
    const address = XLSX.utils.encode_cell({ r: row, c: column })
    sheet[address] = sheet[address] || { t: 's', v: '' }
    sheet[address].s = style
  }

  const months = getRealizationMonths(data, currentMonthKey)
  const monthLabels = getRealizationMonthLabels(months)
  const statsByUnit = UP3_LIST.map((unit) => ({
    unit,
    stats: getMonthlyCompletionStats(data, unit.id),
  }))

  const rows = [
    ['LAPORAN REALISASI SIARAN PERS'],
    [`Periode laporan: ${monthLabels.join(', ')}`],
    [`Tanggal ekspor: ${generatedAt.toLocaleDateString('id-ID')}`],
    [`Target publikasi: ${MONTHLY_PUBLICATION_TARGET} siaran pers per UP3 per bulan`],
    [],
    ['Unit', ...monthLabels.flatMap((label) => [label, ''])],
    ['', ...months.flatMap(() => ['Lengkap', 'Capaian (%)'])],
    ...statsByUnit.map(({ unit, stats }) => [
      unit.label,
      ...months.flatMap((month) => {
        const count = stats.get(month) || 0
        return [count, Math.round((count / MONTHLY_PUBLICATION_TARGET) * 100)]
      }),
    ]),
    [],
    [`Catatan: Capaian (%) = jumlah lengkap ÷ target ${MONTHLY_PUBLICATION_TARGET} siaran pers per UP3.`],
  ]

  const worksheet = XLSX.utils.aoa_to_sheet(rows)
  const columnCount = Math.max(1, 1 + months.length * 2)
  const firstGroupHeaderRow = 5
  const subheaderRow = 6
  const firstDataRow = 7
  const lastDataRow = firstDataRow + statsByUnit.length - 1
  const noteRow = lastDataRow + 2
  const navy = '17365D'
  const blue = '1F4E78'
  const paleBlue = 'D9EAF7'
  const border = { style: 'thin', color: { rgb: 'D9E2F3' } }
  const bodyBorder = { top: border, bottom: border, left: border, right: border }

  worksheet['!merges'] = [
    ...[0, 1, 2, 3].map((row) => ({
      s: { r: row, c: 0 },
      e: { r: row, c: columnCount - 1 },
    })),
    { s: { r: firstGroupHeaderRow, c: 0 }, e: { r: subheaderRow, c: 0 } },
    ...months.map((_, index) => ({
      s: { r: firstGroupHeaderRow, c: 1 + index * 2 },
      e: { r: firstGroupHeaderRow, c: 2 + index * 2 },
    })),
  ]

  for (let row = 0; row <= noteRow; row += 1) {
    for (let column = 0; column < columnCount; column += 1) {
      setCellStyle(worksheet, row, column, {
        font: { name: 'Aptos', sz: 10, color: { rgb: '334155' } },
        alignment: { vertical: 'center' },
      })
    }
  }

  for (let row = 0; row < 4; row += 1) {
    setCellStyle(worksheet, row, 0, {
      fill: { fgColor: { rgb: row === 0 ? navy : 'EEF4FA' } },
      font: {
        name: 'Aptos',
        sz: row === 0 ? 16 : 10,
        bold: row === 0 || row === 1,
        color: { rgb: row === 0 ? 'FFFFFF' : '334155' },
      },
      alignment: { vertical: 'center' },
    })
  }

  for (let column = 0; column < columnCount; column += 1) {
    setCellStyle(worksheet, firstGroupHeaderRow, column, {
      fill: { fgColor: { rgb: blue } },
      font: { name: 'Aptos', sz: 10, bold: true, color: { rgb: 'FFFFFF' } },
      alignment: { horizontal: 'center', vertical: 'center' },
      border: bodyBorder,
    })
    setCellStyle(worksheet, subheaderRow, column, {
      fill: { fgColor: { rgb: paleBlue } },
      font: { name: 'Aptos', sz: 10, bold: true, color: { rgb: navy } },
      alignment: { horizontal: column === 0 ? 'left' : 'center', vertical: 'center' },
      border: bodyBorder,
    })
  }

  for (let row = firstDataRow; row <= lastDataRow; row += 1) {
    const fill = (row - firstDataRow) % 2 === 0 ? 'F6F9FC' : 'FFFFFF'
    for (let column = 0; column < columnCount; column += 1) {
      setCellStyle(worksheet, row, column, {
        fill: { fgColor: { rgb: fill } },
        font: { name: 'Aptos', sz: 10, color: { rgb: '334155' } },
        alignment: { horizontal: column === 0 ? 'left' : 'center', vertical: 'center' },
        border: bodyBorder,
      })
    }
    for (let column = 2; column < columnCount; column += 2) {
      const capaian = worksheet[XLSX.utils.encode_cell({ r: row, c: column })].v
      const color = capaian >= 100
        ? ['E2F0D9', '385723']
        : capaian === 0
          ? ['FCE4D6', '9C0006']
          : ['FFF2CC', '7F6000']
      setCellStyle(worksheet, row, column, {
        fill: { fgColor: { rgb: color[0] } },
        font: { name: 'Aptos', sz: 10, bold: true, color: { rgb: color[1] } },
        alignment: { horizontal: 'center', vertical: 'center' },
        border: bodyBorder,
      })
    }
  }

  for (let column = 0; column < columnCount; column += 1) {
    setCellStyle(worksheet, noteRow, column, {
      font: { name: 'Aptos', sz: 9, italic: true, color: { rgb: '64748B' } },
      alignment: { vertical: 'center' },
    })
  }

  worksheet['!cols'] = [
    { wch: 28 },
    ...months.flatMap(() => [{ wch: 14 }, { wch: 17 }]),
  ]
  worksheet['!rows'] = [
    { hpt: 30 },
    { hpt: 21 },
    { hpt: 21 },
    { hpt: 21 },
    { hpt: 10 },
    { hpt: 23 },
    { hpt: 23 },
  ]
  worksheet['!autofilter'] = {
    ref: XLSX.utils.encode_range({
      s: { r: subheaderRow, c: 0 },
      e: { r: lastDataRow, c: columnCount - 1 },
    }),
  }
  worksheet['!pageSetup'] = { orientation: 'landscape', fitToWidth: 1, fitToHeight: 0 }

  const workbook = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Realisasi')
  workbook.Props = {
    Title: 'Laporan Realisasi Siaran Pers',
    Subject: 'Realisasi siaran pers per unit dan periode',
    CreatedDate: generatedAt,
  }
  return workbook
}

export async function downloadRealizationExcel(data, filename, currentMonthKey) {
  const { default: XLSX } = await import('xlsx-js-style')
  const workbook = await buildRealizationWorkbook(data, currentMonthKey)
  const file = XLSX.write(workbook, { bookType: 'xlsx', type: 'array', cellStyles: true })
  const blob = new Blob([file], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.style.display = 'none'
  document.body.appendChild(link)

  try {
    link.click()
  } finally {
    link.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
}
