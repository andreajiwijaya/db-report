import { AlertTriangle, ArrowUpRight, CalendarRange, CheckCircle2, Clock3, Link2, ListChecks } from 'lucide-react'
import { useEffect, useState } from 'react'
import { formatTanggal, formatTimestamp, getMonthKey, getPeriodDate, getPublicationDate, sanitizeExternalUrl } from '../../utils/dataUtils'
import { getStatusLabel, MONTHLY_PUBLICATION_TARGET, REQUIRED_LINKS, TOTAL_LINKS, UP3_LIST } from '../../utils/constants'
import LiveClock from '../ui/LiveClock'

export default function ActivityFeed({ data = [] }) {
  const [currentMonthKey, setCurrentMonthKey] = useState(() => getMonthKey(new Date()))

  useEffect(() => {
    const timer = setInterval(() => {
      const nextMonthKey = getMonthKey(new Date())
      setCurrentMonthKey((prev) => (prev === nextMonthKey ? prev : nextMonthKey))
    }, 60 * 1000)
    return () => clearInterval(timer)
  }, [])

  const recentItems = [...data]
    .filter((item) => item.timestampDate || item.tanggal)
    .sort((a, b) => {
      const dateA = getPublicationDate(a)
      const dateB = getPublicationDate(b)
      return dateB.getTime() - dateA.getTime()
    })
    .slice(0, 8)

  const incompleteCount = data.filter((item) => item.status !== 'lengkap').length
  const completeCount = data.filter((item) => item.status === 'lengkap').length
  const publicationMonthKeys = new Set(
    data
      .map(getPeriodDate)
      .filter(Boolean)
      .map(getMonthKey)
  )
  publicationMonthKeys.add(currentMonthKey)
  const publicationMonths = publicationMonthKeys.size
  const publicationTarget = UP3_LIST.length * MONTHLY_PUBLICATION_TARGET * publicationMonths
  const publicationCapaian = publicationTarget > 0 ? Math.round((completeCount / publicationTarget) * 100) : 0
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_12px_40px_rgba(15,23,42,0.06)] sm:rounded-3xl">
      <div className="relative overflow-hidden border-b border-slate-200/80 bg-linear-to-br from-slate-950 via-blue-950 to-blue-800 px-4 py-5 sm:px-7 sm:py-6">
        <div aria-hidden="true" className="absolute inset-0 opacity-[0.12]" style={{ backgroundImage: 'linear-gradient(rgba(147,197,253,.28) 1px, transparent 1px), linear-gradient(90deg, rgba(147,197,253,.28) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-cyan-300/80 to-[#FFD100]/70" />
        <div aria-hidden="true" className="absolute -right-16 -top-24 h-64 w-64 rounded-full bg-blue-400/25 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-28 left-1/3 h-52 w-52 rounded-full bg-cyan-300/15 blur-3xl" />
        <div className="relative flex flex-col gap-4 sm:gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-blue-100 backdrop-blur-sm sm:px-3 sm:py-1.5 sm:text-[11px] sm:tracking-[0.16em]">
              <ListChecks size={12} />
              Monitoring aktivitas
            </div>
            <h3 className="mt-3 text-lg font-bold tracking-tight text-white sm:text-2xl">Siaran Pers terbaru</h3>
            <p className="mt-1 max-w-xl text-[13px] leading-relaxed text-blue-100/75 sm:text-sm">Pantau Siaran Pers yang baru masuk berdasarkan waktu pengisian GForm dan prioritaskan item yang masih perlu dilengkapi.</p>
          </div>

          <div className="flex w-full items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-3 py-2.5 backdrop-blur-sm sm:px-4 sm:py-3 lg:w-auto">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-blue-100 sm:h-10 sm:w-10">
              <CalendarRange size={18} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-blue-100/60">Waktu monitoring</p>
              <p
                className="mt-1 wrap-break-word text-[13px] font-semibold leading-snug text-white sm:text-sm"
                title="Tanggal dan waktu perangkat saat ini"
                aria-live="polite"
              >
                <LiveClock />
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-b border-slate-200/80 bg-slate-50/55 p-3 sm:p-5">
        <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
          {[
            { label: 'Total aktivitas', value: data.length, detail: 'Siaran Pers tercatat', tone: 'blue' },
            { label: 'Perlu tindak lanjut', value: incompleteCount, detail: 'belum lengkap', tone: 'amber' },
            { label: 'Sudah lengkap', value: completeCount, detail: 'siap direkap', tone: 'emerald' },
            { label: 'Capaian Siaran Pers', value: `${publicationCapaian}%`, detail: `${completeCount}/${publicationTarget} Siaran Pers lengkap`, tone: 'blue' },
            ].map((item) => {
            const tone = {
              blue: 'border-blue-100 bg-blue-50/70 text-blue-700',
              amber: 'border-amber-100 bg-amber-50/70 text-amber-700',
              emerald: 'border-emerald-100 bg-emerald-50/70 text-emerald-700',
            }[item.tone]

            return (
              <div key={item.label} className={`min-w-0 rounded-2xl border px-3 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm sm:px-3.5 sm:py-3 ${tone}`}>
                <p className="text-[11px] font-semibold leading-tight">{item.label}</p>
                <p className="mt-1 truncate text-lg font-bold tracking-tight tabular-nums text-slate-900 sm:text-xl">{item.value}</p>
                <p className="mt-0.5 wrap-break-word text-[11px] leading-tight text-slate-500">{item.detail}</p>
              </div>
            )
          })}
        </div>
      </div>

      <div className="p-3.5 sm:p-6">
        <div className="mb-3 flex items-start justify-between gap-3 sm:mb-4 sm:items-center">
          <div className="min-w-0">
            <h4 className="text-base font-bold text-slate-900">Aktivitas terbaru</h4>
            <p className="mt-0.5 text-xs text-slate-500">Diurutkan dari Siaran Pers yang paling baru diterima.</p>
          </div>
          <span className="shrink-0 whitespace-nowrap rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-500 sm:px-3">
            {recentItems.length} terbaru
          </span>
        </div>

        <div className="space-y-2.5 sm:space-y-3">
        {recentItems.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-5 text-center sm:p-6">
            <Clock3 className="mx-auto text-slate-300" size={28} />
            <p className="mt-3 text-sm font-medium text-slate-700">Belum ada aktivitas yang bisa ditampilkan</p>
            <p className="mt-1 text-xs text-slate-500">Log aktivitas akan muncul setelah Siaran Pers masuk ke sistem.</p>
          </div>
        ) : (
          recentItems.map((item) => {
            const isComplete = item.status === 'lengkap'
            const isPartial = item.status === 'sebagian'
            const statusClass = isComplete
              ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
              : isPartial
                ? 'bg-yellow-50 text-yellow-800 border-yellow-100'
                : 'bg-slate-100 text-slate-600 border-slate-200'
            const Icon = isComplete ? CheckCircle2 : isPartial ? AlertTriangle : Link2
            const detailText = isComplete
              ? 'Siaran Pers siap direkap dan dipakai untuk laporan.'
              : isPartial
                ? `${item.linkCount}/${TOTAL_LINKS} link terisi. Minimal ${REQUIRED_LINKS} link diperlukan.`
                : 'Belum ada link Siaran Pers yang masuk.'

            const firstSafeLink = (item.links || []).map(sanitizeExternalUrl).find(Boolean)

            return (
              <div key={item.id} className="group rounded-2xl border border-slate-200 bg-white p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300 hover:bg-sky-50/30 hover:shadow-md sm:p-4">
                <div className="flex items-start gap-2.5 sm:gap-3">
                  <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border sm:h-10 sm:w-10 ${statusClass}`}>
                    <Icon size={16} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0">
                        <p className="wrap-break-word text-sm font-semibold leading-snug text-slate-900 line-clamp-2">{item.judul || 'Tanpa judul'}</p>
                        <div className="mt-2 flex flex-wrap items-center gap-1.5">
                          <span className="inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-[#00529C]">
                            {item.up3Raw || item.up3 || 'Tanpa unit'}
                          </span>
                          <span className="text-xs text-slate-500">{item.tipe || 'Tipe tidak tersedia'}</span>
                        </div>
                        <div className="mt-2 space-y-1 text-xs">
                          <p className="wrap-break-word text-blue-700">
                            <span className="font-semibold">Diisi Google Form:</span> {formatTimestamp(item.timestampDate || item.timestamp)}
                          </p>
                          <p className="wrap-break-word text-slate-500">
                            <span className="font-semibold">Periode siaran pers:</span> {formatTanggal(item.tanggal)}
                          </p>
                        </div>
                      </div>

                      <span className={`inline-flex w-fit shrink-0 self-start whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-semibold capitalize ${statusClass}`}>
                        {getStatusLabel(item.status)}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-col items-start gap-1.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-2">
                      <p className="text-xs leading-relaxed text-slate-600">{detailText}</p>
                      {firstSafeLink && (
                        <a href={firstSafeLink} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-[#00529C] transition-all hover:border-[#00529C] hover:bg-[#00529C] hover:text-white hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500">
                          Buka tautan <ArrowUpRight size={13} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )
          })
        )}
        </div>
      </div>
    </section>
  )
}