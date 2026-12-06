import { useState } from 'react'
import { ChevronUp, ChevronDown } from 'lucide-react'
import { TOTAL_LINKS } from '../../utils/constants'
import { formatTanggal } from '../../utils/dataUtils'
import StatusBadge from '../ui/StatusBadge'
import LinkDots from '../ui/LinkDots'

const COLS = [
  { key: 'no',     label: '#',              sortable: false, width: 'w-10' },
  { key: 'up3Raw', label: 'Unit',           sortable: true,  width: 'w-36' },
  { key: 'tipe',   label: 'Tipe Siaran',    sortable: true,  width: 'w-44' },
  { key: 'judul',  label: 'Judul Siaran Pers', sortable: true,  width: '' },
  { key: 'tanggal',label: 'Tanggal',        sortable: true,  width: 'w-28' },
  { key: 'links',  label: `Link (${TOTAL_LINKS})`, sortable: false, width: 'w-40' },
  { key: 'status', label: 'Status',         sortable: true,  width: 'w-28' },
]

export default function EvidenceTable({ data }) {
  const [sortKey, setSortKey] = useState('tanggal')
  const [sortDir, setSortDir] = useState('desc')
  const [page, setPage] = useState(1)
  const PER_PAGE = 10

  const handleSort = (key) => {
    if (!key) return
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
    setPage(1)
  }

  const sorted = [...data].sort((a, b) => {
    let va = a[sortKey]
    let vb = b[sortKey]
    if (sortKey === 'tanggal') {
      va = va ? va.getTime() : 0
      vb = vb ? vb.getTime() : 0
    } else if (sortKey === 'status') {
      const order = { lengkap: 0, sebagian: 1, kosong: 2 }
      va = order[va] ?? 3
      vb = order[vb] ?? 3
    } else {
      va = String(va ?? '').toLowerCase()
      vb = String(vb ?? '').toLowerCase()
    }
    if (va < vb) return sortDir === 'asc' ? -1 : 1
    if (va > vb) return sortDir === 'asc' ? 1 : -1
    return 0
  })

  const totalPages = Math.max(1, Math.ceil(sorted.length / PER_PAGE))
  const currentPage = Math.min(page, totalPages)
  const paginated = sorted.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE)

  const SortIcon = ({ col }) => {
    if (!col.sortable) return null
    if (sortKey !== col.key) return <ChevronUp size={12} className="text-slate-300 ml-1" />
    return sortDir === 'asc'
      ? <ChevronUp size={12} className="text-pln-blue ml-1" />
      : <ChevronDown size={12} className="text-pln-blue ml-1" />
  }

  if (data.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center shadow-sm sm:rounded-3xl sm:p-12">
        <p className="text-slate-400 text-sm">Tidak ada data yang sesuai filter</p>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.04)] sm:rounded-3xl">
      <div className="overflow-x-auto">
        <table className="min-w-190 w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50">
              {COLS.map((col) => (
                <th
                  key={col.key}
                  aria-sort={col.sortable ? sortKey === col.key ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none' : undefined}
                  className={`px-3 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide whitespace-nowrap sm:px-4
                    ${col.width} ${col.key === 'no' ? 'sticky left-0 z-20 bg-slate-50' : col.key === 'up3Raw' ? 'sticky left-10 z-20 bg-slate-50' : ''}`}
                >
                  <button
                    type="button"
                    onClick={() => col.sortable && handleSort(col.key)}
                    disabled={!col.sortable}
                    className={`flex min-h-0 items-center whitespace-nowrap ${col.sortable ? 'hover:text-[#00529C] focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-sky-500' : 'cursor-default'}`}
                  >
                    {col.label}<SortIcon col={col} />
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {paginated.map((row, i) => (
              <tr key={row.id} className="group transition-colors hover:bg-sky-50/40">
                <td className="sticky left-0 z-10 bg-white px-3 py-3 text-xs text-slate-400 transition-colors group-hover:bg-sky-50/40 sm:px-4">
                  {(currentPage - 1) * PER_PAGE + i + 1}
                </td>
                <td className="sticky left-10 z-10 bg-white px-3 py-3 transition-colors group-hover:bg-sky-50/40 sm:px-4">
                  <span className="inline-flex items-center rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700">
                    {row.up3Raw}
                  </span>
                </td>
                <td className="px-3 py-3 sm:px-4">
                  <span className="text-xs text-slate-600">{row.tipe || '-'}</span>
                </td>
                <td className="px-3 py-3 sm:px-4">
                  <p className="text-slate-700 font-medium text-sm leading-snug line-clamp-2">
                    {row.judul || <span className="text-slate-400 italic">Tanpa judul</span>}
                  </p>
                </td>
                <td className="px-3 py-3 text-slate-500 text-xs whitespace-nowrap sm:px-4">
                  {formatTanggal(row.tanggal)}
                </td>
                <td className="px-3 py-3 sm:px-4">
                  <LinkDots links={row.links} showLabel />
                </td>
                <td className="px-3 py-3 sm:px-4">
                  <StatusBadge status={row.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-col items-center gap-3 px-3 py-3 border-t border-slate-100 sm:flex-row sm:justify-between sm:px-4">
          <p className="text-xs text-slate-400 text-center sm:text-left">
            {(currentPage - 1) * PER_PAGE + 1}–{Math.min(currentPage * PER_PAGE, sorted.length)} dari {sorted.length} Siaran Pers
          </p>
          <div className="flex flex-wrap items-center justify-center gap-1">
            <button
              onClick={() => setPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 text-slate-600 disabled:opacity-40 hover:bg-slate-50 sm:px-3"
            >
              ‹ Sebelumnya
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter((p) => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1)
              .reduce((acc, p, idx, arr) => {
                if (idx > 0 && p - arr[idx - 1] > 1) acc.push('...')
                acc.push(p)
                return acc
              }, [])
              .map((p, i) =>
                p === '...' ? (
                  <span key={`ellipsis-${i}`} className="px-1.5 py-1.5 text-xs text-slate-400 sm:px-2">…</span>
                ) : (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`px-2.5 py-1.5 text-xs rounded-lg border sm:px-3 ${
                      currentPage === p
                        ? 'bg-pln-blue text-white border-pln-blue'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {p}
                  </button>
                )
              )}
            <button
              onClick={() => setPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 text-slate-600 disabled:opacity-40 hover:bg-slate-50 sm:px-3"
            >
              Berikutnya ›
            </button>
          </div>
        </div>
      )}
    </div>
  )
}