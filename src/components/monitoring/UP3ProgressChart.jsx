import { UP3_LIST, MONTHLY_PUBLICATION_TARGET } from '../../utils/constants'
import { getMonthlyCompletionStats, getPeriodDate } from '../../utils/dataUtils'
import ExportCsvButton from './ExportCsvButton'

function monthLabel(key) {
  const [year, month] = key.split('-').map(Number)
  return new Date(year, month - 1, 1).toLocaleDateString('id-ID', { month: 'short' })
}

export default function UP3ProgressChart({ rawData, currentMonthKey }) {
  const months = [...new Set([
    currentMonthKey,
    ...rawData
      .map(getPeriodDate)
      .filter(Boolean)
      .map((date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`),
  ].filter(Boolean))].sort()

  return (
    <div className="relative rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:border-sky-200 hover:shadow-md">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-bold text-slate-900">Realisasi Siaran Pers per Unit</h3>
          <p className="text-sm text-slate-500">Capaian dihitung dari jumlah Siaran Pers lengkap dibanding target {MONTHLY_PUBLICATION_TARGET} per bulan.</p>
        </div>
        <div className="shrink-0">
          <ExportCsvButton realizationData={rawData} currentMonthKey={currentMonthKey} />
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-180 w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
              <th className="px-3 py-3">Unit</th>
              {months.map((month) => <th key={month} className="px-3 py-3 text-center">{monthLabel(month)}</th>)}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {UP3_LIST.map((unit) => {
              const stats = getMonthlyCompletionStats(rawData, unit.id)
              return (
                <tr key={unit.id} className="transition-colors hover:bg-sky-50/40">
                  <td className="whitespace-nowrap px-3 py-3 font-semibold text-slate-700">{unit.label}</td>
                  {months.map((month) => {
                    const count = stats.get(month) || 0
                    const capaian = Math.round((count / MONTHLY_PUBLICATION_TARGET) * 100)
                    const tone = count === 0 ? 'bg-red-50 text-red-700' : capaian >= 100 ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                    return (
                      <td key={month} className="px-3 py-2 text-center">
                        <div
                          className={`rounded-lg px-2 py-1.5 transition-transform hover:scale-[1.03] ${tone}`}
                          title={`${unit.label}, ${monthLabel(month)}: ${count} Siaran Pers lengkap dari target ${MONTHLY_PUBLICATION_TARGET} (${capaian}% capaian)`}
                        >
                          <p className="font-bold tabular-nums">{count}</p>
                          <p className="text-[10px] font-semibold tabular-nums">{capaian}%</p>
                        </div>
                      </td>
                    )
                  })}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-xs text-slate-500">Rumus capaian: jumlah Siaran Pers lengkap ÷ {MONTHLY_PUBLICATION_TARGET} × 100%. Contoh: 2 lengkap = 67%, 5 lengkap = 167%.</p>
    </div>
  )
}