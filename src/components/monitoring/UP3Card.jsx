import { ArrowUpRight } from 'lucide-react'
import { MONTHLY_PUBLICATION_TARGET } from '../../utils/constants'
import { calcUP3Stats, getMonthKey, getMonthlyPublicationStats, getPeriodDate } from '../../utils/dataUtils'
import ProgressBar from '../ui/ProgressBar'
import StatusBadge from '../ui/StatusBadge'

export default function UP3Card({ up3, data, monthKey = null, isActive, onClick }) {
  const monthlyStats = getMonthlyPublicationStats(data, up3.id)
  const monthlyTotal = monthKey ? monthlyStats.get(monthKey) || 0 : null
  const monthlyData = monthKey
    ? data.filter((item) => item.up3 === up3.id && getMonthKey(getPeriodDate(item)) === monthKey)
    : data
  const stats = monthKey
    ? {
        ...calcUP3Stats(monthlyData, up3.id),
        total: monthlyTotal,
        publicationTarget: MONTHLY_PUBLICATION_TARGET,
        publicationCapaian: Math.round((monthlyTotal / MONTHLY_PUBLICATION_TARGET) * 100),
      }
    : calcUP3Stats(data, up3.id)
  const publicationComplete = stats.total >= stats.publicationTarget
  const cardStatus = stats.total === 0
    ? 'kosong'
    : publicationComplete && stats.lengkap === stats.total
      ? 'lengkap'
      : stats.kosong === stats.total
        ? 'kosong'
        : 'sebagian'

  return (
    <button
      onClick={onClick}
      aria-label={`Buka detail ${up3.label}`}
      aria-pressed={Boolean(isActive)}
      className={`group w-full rounded-2xl border border-slate-200/80 bg-white p-5 text-left shadow-[0_8px_24px_rgba(15,23,42,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 ${
        isActive ? 'border-[#00529C] ring-2 ring-[#00529C]/20' : ''
      }`}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <div>
          <p className="font-semibold text-slate-800 text-sm sm:text-[15px] leading-tight">{up3.label}</p>
          <p className="text-xs text-slate-400 mt-0.5">{up3.area}</p>
        </div>
        <StatusBadge status={cardStatus} showDot={false} />
      </div>

      {/* Progress */}
      <ProgressBar pct={Math.min(stats.publicationCapaian, 100)} height="h-1.5" />

      {/* Stats row */}
      <div className="flex items-center justify-between mt-3 gap-3">
        <div className="flex flex-wrap gap-4">
          <div>
            <p className="text-lg font-bold tabular-nums text-slate-800 leading-none">{stats.publicationCapaian}%</p>
            <p className="text-xs text-slate-400 mt-0.5">capaian Siaran Pers</p>
          </div>
          <div>
            <p className="text-lg font-bold text-slate-800 leading-none">
              {stats.total}
              <span className="text-slate-400 font-normal text-sm">/{stats.publicationTarget}</span>
            </p>
            <p className="text-xs text-slate-400 mt-0.5">Siaran Pers tercatat</p>
          </div>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-sky-100 bg-sky-50 px-2.5 py-1.5 text-xs font-semibold text-[#00529C] transition-colors group-hover:border-[#00529C] group-hover:bg-[#00529C] group-hover:text-white">
          Lihat detail <ArrowUpRight size={14} />
        </span>
      </div>
    </button>
  )
}
