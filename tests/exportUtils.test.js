import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import XLSX from 'xlsx-js-style'
import { buildRealizationWorkbook } from '../src/utils/exportUtils.js'

describe('buildRealizationWorkbook', () => {
  it('creates a styled report with period and per-unit results', async () => {
    const generatedAt = new Date('2026-06-07T12:00:00')
    const workbook = await buildRealizationWorkbook([
      { up3: 'pekanbaru', status: 'lengkap', tanggal: new Date(2026, 4, 1) },
      { up3: 'pekanbaru', status: 'sebagian', tanggal: new Date(2026, 4, 2) },
    ], '2026-05', generatedAt)
    const sheet = workbook.Sheets.Realisasi
    const file = XLSX.write(workbook, { bookType: 'xlsx', type: 'array', cellStyles: true })

    assert.ok(file.byteLength > 0)
    assert.equal(sheet.A1.v, 'LAPORAN REALISASI SIARAN PERS')
    assert.equal(sheet.A2.v, 'Periode laporan: MEI')
    assert.equal(sheet.A3.v, `Tanggal ekspor: ${generatedAt.toLocaleDateString('id-ID')}`)
    assert.equal(sheet.B6.v, 'MEI')
    assert.equal(sheet.B7.v, 'Lengkap')
    assert.equal(sheet.A8.v, 'UP3 Pekanbaru')
    assert.equal(sheet.B8.v, 1)
    assert.equal(sheet.C8.v, 33)
    assert.match(sheet.A17.v, /^Catatan:/)
    assert.equal(sheet.A8.s.fill.fgColor.rgb, 'FFF6F9FC')
    assert.equal(sheet.C8.s.fill.fgColor.rgb, 'FFFFF2CC')
    assert.equal(sheet.A16.v, '')
    assert.equal(sheet['!merges'].length, 6)
  })
})
