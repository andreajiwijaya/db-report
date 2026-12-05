import { MONTHLY_PUBLICATION_TARGET, UP3_LIST } from './constants'
import { getMonthKey, getMonthlyCompletionStats, getPeriodDate } from './dataUtils'
import Papa from 'papaparse'

const COLORS = {
  blue: '00529C',
  cyan: '00AEEF',
  yellow: 'FFD100',
  navy: '102A43',
  slate: '64748B',
  border: 'D8E4EE',
  paleBlue: 'EDF6FC',
  white: 'FFFFFF',
  redFill: 'FFF1F2',
  redText: 'B42318',
  yellowFill: 'FFF8E1',
  yellowText: '9A5B00',
  greenFill: 'E9F8F1',
  greenText: '047857',
}

const thinBorder = {
  top: { style: 'thin', color: { rgb: COLORS.border } },
  bottom: { style: 'thin', color: { rgb: COLORS.border } },
  left: { style: 'thin', color: { rgb: COLORS.border } },
  right: { style: 'thin', color: { rgb: COLORS.border } },
}

function setCellStyle(sheet, row, column, style, XLSX) {
  const address = XLSX.utils.encode_cell({ r: row, c: column })
  if (!sheet[address]) sheet[address] = { t: 's', v: '' }
  sheet[address].s = style
}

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

function createRealizationWorkbook(data, XLSX, currentMonthKey) {
  const months = getRealizationMonths(data, currentMonthKey)
  const monthLabels = getRealizationMonthLabels(months)

  const rows = [
    ['Realisasi Siaran Pers per Unit'],
    [`Capaian dihitung dari jumlah Siaran Pers lengkap dibanding target ${MONTHLY_PUBLICATION_TARGET} per bulan.`],
    [],
    ['Unit', ...monthLabels],
    ...UP3_LIST.map((unit) => {
      const stats = getMonthlyCompletionStats(data, unit.id)
      return [
        unit.label,
        ...months.map((month) => {
          const count = stats.get(month) || 0
          const capaian = Math.round((count / MONTHLY_PUBLICATION_TARGET) * 100)
          return `${count}\n${capaian}%`
        }),
      ]
    }),
  ]

  const worksheet = XLSX.utils.aoa_to_sheet(rows)
  const lastColumn = months.length
  const lastExcelColumn = XLSX.utils.encode_col(lastColumn)
  const lastExcelRow = UP3_LIST.length + 4
  const tableRange = `A4:${lastExcelColumn}${lastExcelRow}`
  const titleStyle = {
    fill: { fgColor: { rgb: COLORS.blue } },
    font: { name: 'Aptos Display', sz: 16, bold: true, color: { rgb: COLORS.white } },
    alignment: { vertical: 'center' },
    border: { bottom: { style: 'medium', color: { rgb: COLORS.yellow } } },
  }
  const subtitleStyle = {
    fill: { fgColor: { rgb: COLORS.paleBlue } },
    font: { name: 'Aptos', sz: 10, color: { rgb: COLORS.slate }, italic: true },
    alignment: { vertical: 'center' },
    border: { bottom: { style: 'thin', color: { rgb: COLORS.cyan } } },
  }
  const headerStyle = {
    fill: { fgColor: { rgb: COLORS.blue } },
    font: { name: 'Aptos', sz: 10, bold: true, color: { rgb: COLORS.white } },
    alignment: { horizontal: 'center', vertical: 'center', wrapText: true },
    border: thinBorder,
  }

  for (let column = 0; column <= lastColumn; column += 1) {
    setCellStyle(worksheet, 0, column, titleStyle, XLSX)
    setCellStyle(worksheet, 1, column, subtitleStyle, XLSX)
    setCellStyle(worksheet, 3, column, headerStyle, XLSX)
  }

  for (let row = 4; row < UP3_LIST.length + 4; row += 1) {
    setCellStyle(worksheet, row, 0, {
      fill: { fgColor: { rgb: COLORS.paleBlue } },
      font: { name: 'Aptos', sz: 10, bold: true, color: { rgb: COLORS.navy } },
      alignment: { vertical: 'center', wrapText: true },
      border: thinBorder,
    }, XLSX)

    for (let column = 1; column <= lastColumn; column += 1) {
      const count = Number(String(rows[row][column]).split('\n')[0])
      const fill = count === 0 ? COLORS.redFill : count >= MONTHLY_PUBLICATION_TARGET ? COLORS.greenFill : COLORS.yellowFill
      const color = count === 0 ? COLORS.redText : count >= MONTHLY_PUBLICATION_TARGET ? COLORS.greenText : COLORS.yellowText
      setCellStyle(worksheet, row, column, {
        fill: { fgColor: { rgb: fill } },
        font: { name: 'Aptos', sz: 11, bold: true, color: { rgb: color } },
        alignment: { horizontal: 'center', vertical: 'center', wrapText: true },
        border: thinBorder,
      }, XLSX)
    }
  }

  worksheet['!merges'] = [
    { s: { r: 0, c: 0 }, e: { r: 0, c: lastColumn } },
    { s: { r: 1, c: 0 }, e: { r: 1, c: lastColumn } },
  ]
  worksheet['!cols'] = [{ wch: 28 }, ...months.map(() => ({ wch: 14 }))]
  worksheet['!rows'] = [
    { hpt: 34 },
    { hpt: 25 },
    { hpt: 8 },
    { hpt: 26 },
    ...UP3_LIST.map(() => ({ hpt: 36 })),
  ]
  worksheet['!autofilter'] = { ref: tableRange }

  const workbook = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Realisasi Unit')
  workbook.Props = {
    Title: 'Realisasi Siaran Pers per Unit',
    Subject: 'Realisasi dan capaian Siaran Pers per unit dan bulan',
    Author: 'PLN UID Riau & Kepri',
  }

  return workbook
}

export async function downloadRealizationWorkbook(data, filename, currentMonthKey) {
  const module = await import('xlsx-js-style')
  const XLSX = module.default?.utils ? module.default : module
  XLSX.writeFile(createRealizationWorkbook(data, XLSX, currentMonthKey), filename, { bookType: 'xlsx' })
}

export function downloadRealizationCsv(data, filename, currentMonthKey) {
  const months = getRealizationMonths(data, currentMonthKey)
  const monthLabels = getRealizationMonthLabels(months)
  const rows = [
    ['Unit', ...monthLabels.flatMap((label) => [`${label} - Lengkap`, `${label} - Capaian (%)`])],
    ...UP3_LIST.map((unit) => {
      const stats = getMonthlyCompletionStats(data, unit.id)
      return [
        unit.label,
        ...months.flatMap((month) => {
          const count = stats.get(month) || 0
          return [count, Math.round((count / MONTHLY_PUBLICATION_TARGET) * 100)]
        }),
      ]
    }),
  ]
  const csv = `\uFEFF${Papa.unparse(rows)}`
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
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
