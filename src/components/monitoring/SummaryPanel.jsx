import { FileText, Building2, Download, CalendarCheck } from 'lucide-react'
import { REQUIRED_LINKS, TOTAL_LINKS } from '../../utils/constants'
import PageHero from '../layout/PageHero'

export default function SummaryPanel({
  stats = {},
  selectedMonthStats = {},
  totalUnits = 0,
  selectedMonthLabel = 'bulan ini',
  monthOptions = [],
  selectedMonthKey = '',
  onMonthChange,
  onSelectStatus,
}) {
  const totalReports = stats.total ?? 0
  const reportingUnits = selectedMonthStats.aktifUP3 ?? 0
  const selectedMonthReports = selectedMonthStats.total ?? 0
  const selectedMonthComplete = selectedMonthStats.lengkap ?? 0
  const totalLinks = stats.totalLinks ?? 0
  const avgLinks = stats.total > 0 ? (stats.totalLinks / stats.total).toFixed(1) : '0.0'

  const items = [
    { icon: Building2, label: 'Total Unit', value: totalUnits, detail: 'Unit monitoring terdaftar', tone: 'cyan' },
    { icon: CalendarCheck, label: 'Unit Melapor', value: reportingUnits, detail: `Melapor pada ${selectedMonthLabel}`, tone: 'blue' },
    { icon: FileText, label: 'Total Siaran Pers', value: totalReports, detail: 'Jumlah Siaran Pers seluruh periode', tone: 'emerald' },
    { icon: FileText, label: 'Siaran Pers Periode', value: selectedMonthReports, detail: `Siaran Pers pada ${selectedMonthLabel}`, tone: 'amber' },
    { icon: Download, label: 'Tautan Terisi', value: totalLinks, detail: `${avgLinks} link/Siaran Pers`, tone: 'cyan' },
    { icon: FileText, label: 'Siaran Pers Lengkap Periode', value: selectedMonthComplete, detail: `Minimal ${REQUIRED_LINKS} dari ${TOTAL_LINKS} link terisi pada ${selectedMonthLabel}`, tone: 'emerald' },
  ]
  const itemColumns = [
    items.slice(0, 2),
    items.slice(2, 4),
    items.slice(4, 6),
  ]

  return (
    <section className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_12px_40px_rgba(15,23,42,0.06)]">
      <PageHero
        eyebrow="Ikhtisar monitoring"
        title="Ringkasan Global"
        description={`Satu pandangan metrik utama berdasarkan kelengkapan ${TOTAL_LINKS} link per Siaran Pers.`}
      >
        <div className="flex w-full flex-col gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-sm sm:w-auto sm:min-w-64 sm:flex-row sm:items-center sm:justify-between lg:justify-end">
          <div>
            <label htmlFor="global-summary-month" className="text-[10px] font-semibold uppercase tracking-[0.16em] text-blue-100/65">Periode ringkasan</label>
            <select
              id="global-summary-month"
              value={selectedMonthKey}
              onChange={(event) => onMonthChange?.(event.target.value)}
              className="mt-1 block w-full rounded-lg border border-white/20 bg-white/10 px-2.5 py-1.5 text-sm font-bold capitalize text-white outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:min-w-40"
            >
              {monthOptions.map((month) => (
                <option key={month.value} value={month.value} className="bg-white text-slate-900">
                  {month.label}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center justify-between gap-4 border-t border-white/15 pt-2 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0 lg:text-right">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-blue-100/65">Periode dipilih</p>
              <p className="mt-1 text-sm font-bold text-white">{selectedMonthLabel}</p>
            </div>
            <div className="sm:border-l sm:border-white/15 sm:pl-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-blue-100/65">Siaran Pers</p>
              <p className="mt-1 text-sm font-bold tabular-nums text-white">{totalReports}</p>
            </div>
          </div>
        </div>
      </PageHero>

      <div className="p-5 sm:p-7">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {itemColumns.map((column, columnIndex) => (
          <div key={columnIndex} className="flex flex-col gap-3">
          {column.map((it) => {
          const Icon = it.icon
          const tone = {
            blue: 'bg-blue-50 text-blue-700 border-blue-100',
            cyan: 'bg-cyan-50 text-cyan-700 border-cyan-100',
            amber: 'bg-amber-50 text-amber-700 border-amber-100',
            emerald: 'bg-emerald-50 text-emerald-700 border-emerald-100',
          }[it.tone]

          return (
            <div key={it.label} className="group rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300 hover:bg-white hover:shadow-md">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-slate-500">{it.label}</p>
                  <p className="mt-1 text-2xl font-bold tracking-tight tabular-nums text-slate-950">{it.value}</p>
                </div>
                <div className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${tone}`}>
                  <Icon size={18} />
                </div>
              </div>
              <p className="mt-4 text-xs text-slate-500">{it.detail}</p>
            </div>
          )
          })}
          </div>
        ))}
        </div>

        <div className="mt-7">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h4 className="text-sm font-semibold text-slate-800">Kelengkapan Link Siaran Pers</h4>
              <p className="mt-0.5 text-xs text-slate-500">Status lengkap jika minimal {REQUIRED_LINKS} dari {TOTAL_LINKS} link pada Siaran Pers terisi.</p>
            </div>
            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-500">{totalReports} Siaran Pers</span>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {[
              { key: 'lengkap', label: `Minimal ${REQUIRED_LINKS} link terisi`, value: stats.lengkap ?? 0, color: 'bg-emerald-500', tone: 'bg-emerald-50 text-emerald-700 border-emerald-100' },
              { key: 'sebagian', label: `1–${REQUIRED_LINKS - 1} link terisi`, value: stats.sebagian ?? 0, color: 'bg-amber-400', tone: 'bg-amber-50 text-amber-700 border-amber-100' },
              { key: 'kosong', label: '0 link terisi', value: stats.kosong ?? 0, color: 'bg-slate-400', tone: 'bg-slate-100 text-slate-600 border-slate-200' },
            ].map((item) => {
              const percentage = totalReports > 0 ? Math.round((item.value / totalReports) * 100) : 0
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => onSelectStatus(item.key)}
                  aria-label={`Tampilkan ${item.value} Siaran Pers dengan status ${item.label.toLowerCase()}`}
                  className={`group w-full rounded-2xl border p-3.5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 ${item.tone}`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold">{item.label}</span>
                    <span className="text-sm font-bold tabular-nums">{item.value}</span>
                  </div>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/80">
                    <div className={`h-full rounded-full ${item.color} transition-[width] duration-700 ease-in-out motion-reduce:transition-none`} style={{ width: `${percentage}%` }} />
                  </div>
                  <p className="mt-2 text-[11px] opacity-75">{percentage}% dari total Siaran Pers · Lihat data</p>
                </button>
              )
            })}
          </div>
          <p className="mt-3 text-xs text-slate-500">
            Catatan: status lengkap berarti minimal {REQUIRED_LINKS} dari seluruh {TOTAL_LINKS} kolom link terisi. Posisi link tidak menjadi pembeda.
          </p>
        </div>
      </div>
    </section>
  )
}
