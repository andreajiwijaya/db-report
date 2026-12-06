import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import * as XLSX from 'xlsx'
import { COL, getStatus, normalizeUP3 } from '../src/utils/constants.js'
import {
  calcGlobalStats,
  calcUP3Stats,
  getMonthKey,
  parseCSV,
  parseWorkbook,
  sanitizeExternalUrl,
} from '../src/utils/dataUtils.js'

describe('sanitizeExternalUrl', () => {
  it('mengizinkan URL http dan https yang valid', () => {
    assert.equal(sanitizeExternalUrl('https://example.com/berita'), 'https://example.com/berita')
    assert.equal(sanitizeExternalUrl('  http://media.local/news?id=1  '), 'http://media.local/news?id=1')
  })

  it('menolak skema berbahaya dan nilai kosong/placeholder', () => {
    assert.equal(sanitizeExternalUrl('javascript:alert(1)'), '')
    assert.equal(sanitizeExternalUrl('data:text/html,<script>alert(1)</script>'), '')
    assert.equal(sanitizeExternalUrl('file:///etc/passwd'), '')
    assert.equal(sanitizeExternalUrl('-'), '')
    assert.equal(sanitizeExternalUrl('bukan-url'), '')
    assert.equal(sanitizeExternalUrl(null), '')
  })
})

describe('normalizeUP3 & getStatus', () => {
  it('menormalisasi nama unit dari Google Form ke id internal', () => {
    assert.equal(normalizeUP3('UP3 Pekanbaru'), 'pekanbaru')
    assert.equal(normalizeUP3('up3 tanjung pinang'), 'tanjungpinang')
    assert.equal(normalizeUP3('UP2D Riau'), 'up2d-riau')
    assert.equal(normalizeUP3('Unit Lain'), 'Unit Lain')
  })

  it('menentukan status berdasarkan jumlah link', () => {
    assert.equal(getStatus(0), 'kosong')
    assert.equal(getStatus(1), 'sebagian')
    assert.equal(getStatus(5), 'sebagian')
    assert.equal(getStatus(6), 'lengkap')
    assert.equal(getStatus(10), 'lengkap')
  })
})

describe('parseCSV & parseWorkbook', () => {
  it('mem-parsing CSV dan membuang tautan tidak aman', () => {
    const csv = [
      `${COL.TIMESTAMP},${COL.UP3},${COL.JUDUL},${COL.TIPE},${COL.TANGGAL},${COL.LINK_PREFIX} (1),${COL.LINK_PREFIX} (2),${COL.LINK_PREFIX} (3)`,
      '2026-05-01 10:00,UP3 Pekanbaru,Rilis Listrik Andal,Press Release,2026-05-01,https://example.com/1,javascript:alert(1),-',
    ].join('\n')

    const rows = parseCSV(csv)
    assert.equal(rows.length, 1)
    assert.equal(rows[0].up3, 'pekanbaru')
    assert.equal(rows[0].linkCount, 1)
    assert.equal(rows[0].status, 'sebagian')
    assert.equal(rows[0].links[0], 'https://example.com/1')
    assert.equal(rows[0].links[1], '')
    assert.equal(rows[0].links[2], '')
  })

  it('mem-parsing workbook XLSX yang valid dan menolak header tidak sesuai', () => {
    const sheet = XLSX.utils.aoa_to_sheet([
      [COL.TIMESTAMP, COL.UP3, COL.JUDUL, COL.TIPE, COL.TANGGAL, `${COL.LINK_PREFIX} (1)`],
      ['5/1/2026 10:00:00', 'UP3 Dumai', 'Siaran Pers Mei', 'Rilis', '01/05/2026', 'https://example.com/a'],
    ])
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, sheet, 'Form Responses 1')

    const rows = parseWorkbook(wb)
    assert.equal(rows.length, 1)
    assert.equal(rows[0].up3, 'dumai')
    assert.equal(getMonthKey(rows[0].tanggal), '2026-05')

    const badSheet = XLSX.utils.aoa_to_sheet([['Kolom Salah'], ['isi']])
    const badWb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(badWb, badSheet, 'Sheet1')
    assert.throws(() => parseWorkbook(badWb), /Struktur kolom spreadsheet tidak sesuai/)
  })
})

describe('calcUP3Stats & calcGlobalStats', () => {
  it('menghitung statistik unit dan global dengan benar', () => {
    const sample = [
      { up3: 'pekanbaru', status: 'lengkap', linkCount: 6, tanggal: new Date(2026, 4, 1) },
      { up3: 'pekanbaru', status: 'sebagian', linkCount: 2, tanggal: new Date(2026, 4, 5) },
      { up3: 'dumai', status: 'kosong', linkCount: 0, tanggal: new Date(2026, 4, 7) },
    ]

    const up3Stats = calcUP3Stats(sample, 'pekanbaru')
    assert.equal(up3Stats.total, 2)
    assert.equal(up3Stats.lengkap, 1)
    assert.equal(up3Stats.sebagian, 1)
    assert.equal(up3Stats.totalLinks, 8)
    assert.equal(up3Stats.publicationTarget, 3)
    assert.equal(up3Stats.publicationCapaian, 67)

    const globalStats = calcGlobalStats(sample)
    assert.equal(globalStats.total, 3)
    assert.equal(globalStats.aktifUP3, 2)
    assert.equal(globalStats.lengkap, 1)
    assert.equal(globalStats.sebagian, 1)
    assert.equal(globalStats.kosong, 1)
  })
})
