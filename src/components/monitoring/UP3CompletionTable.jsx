import { getMonthlyCompletionStats } from '../../utils/dataUtils'
import { MONTHLY_PUBLICATION_TARGET, UP3_LIST } from '../../utils/constants'

export default function UP3CompletionTable({ data = [], monthLabel = 'bulan terbaru', monthKey = null }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:border-sky-200 hover:shadow-md">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900">Capaian Siaran Pers per Unit</h3>
          <p className="text-sm text-slate-500">Siaran Pers lengkap bulan {monthLabel}, dibanding target {MONTHLY_PUBLICATION_TARGET} Siaran Pers</p>
        </div>
      </div>

      <div className="space-y-3">
        {UP3_LIST.map((up3) => {
          const monthlyStats = getMonthlyCompletionStats(data, up3.id)
          const realisasi = monthKey
            ? monthlyStats.get(monthKey) || 0
            : Array.from(monthlyStats.values()).reduce((total, count) => total + count, 0)
          const target = MONTHLY_PUBLICATION_TARGET
          const capaian = Math.round((realisasi / target) * 100)
          return (
            <div key={up3.id} className="group flex items-center justify-between gap-4 rounded-xl border border-slate-100 p-3 transition-colors hover:border-sky-100 hover:bg-sky-50/40">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-900 truncate">{up3.label}</p>
                <p className="text-xs text-slate-500">{up3.area}</p>
              </div>

              <div className="flex-1 px-4">
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-[#00529C] transition-[width] duration-700 ease-in-out motion-reduce:transition-none" style={{ width: `${Math.min(capaian, 100)}%` }} />
                </div>
              </div>

              <div className="w-28 text-right">
                <p className="text-sm font-bold tabular-nums text-slate-900">{capaian}%</p>
                <p className="text-xs tabular-nums text-slate-500">{realisasi}/{target} Siaran Pers</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
