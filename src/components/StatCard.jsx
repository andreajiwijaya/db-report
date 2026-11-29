import { TrendingUp, TrendingDown } from 'lucide-react'

export default function StatCard({ icon: Icon, label, value, prefix = '', suffix = '', trend, trendPercent, trendDirection = 'up', tone = 'blue' }) {
  const TrendIcon = trendDirection === 'up' ? TrendingUp : TrendingDown
  const trendColor = trendDirection === 'up' ? 'text-blue-700 bg-blue-100' : 'text-yellow-800 bg-yellow-100'
  const iconTone = {
    blue: 'bg-blue-50 text-blue-700 border-blue-100',
    cyan: 'bg-cyan-50 text-cyan-700 border-cyan-100',
    emerald: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    amber: 'bg-amber-50 text-amber-700 border-amber-100',
  }[tone] ?? 'bg-blue-50 text-blue-700 border-blue-100'

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-slate-600 mb-1">{label}</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-3xl font-bold tabular-nums text-slate-900">
              {prefix}{value}{suffix}
            </h3>
            {trend && (
              <div className={`flex items-center gap-1 px-2 py-1 rounded text-xs font-semibold ${trendColor}`}>
                <TrendIcon size={14} />
                {trendPercent}%
              </div>
            )}
          </div>
          {trend && (
            <p className="text-xs text-slate-500 mt-2">
              {trendDirection === 'up' ? 'Peningkatan' : 'Penurunan'} bulan ini
            </p>
          )}
        </div>
        {Icon && (
          <div className={`ml-3 flex h-12 w-12 items-center justify-center rounded-xl border ${iconTone}`}>
            <Icon size={24} />
          </div>
        )}
      </div>
    </div>
  )
}
