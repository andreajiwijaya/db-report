import { Trophy, TrendingDown, TrendingUp } from 'lucide-react'

export default function QualityScoreCard({ score = 0, label = 'Skor kualitas', trend = false, trendPercent = 0, trendDirection = 'up' }) {
  // Determine color based on score
  const getScoreColor = (s) => {
    if (s >= 80) return { bg: 'bg-emerald-50', border: 'border-emerald-200', icon: 'text-emerald-700', text: 'text-emerald-950', badge: 'bg-emerald-100 text-emerald-900' }
    if (s >= 60) return { bg: 'bg-blue-50', border: 'border-blue-200', icon: 'text-blue-600', text: 'text-blue-900', badge: 'bg-blue-100 text-blue-800' }
    if (s >= 40) return { bg: 'bg-amber-50', border: 'border-amber-200', icon: 'text-amber-700', text: 'text-amber-950', badge: 'bg-amber-100 text-amber-900' }
    return { bg: 'bg-rose-50', border: 'border-rose-200', icon: 'text-rose-700', text: 'text-rose-950', badge: 'bg-rose-100 text-rose-900' }
  }

  const colors = getScoreColor(score)

  const getScoreLabel = (s) => {
    if (s >= 80) return 'Sangat baik'
    if (s >= 60) return 'Baik'
    if (s >= 40) return 'Cukup'
    return 'Perlu ditingkatkan'
  }

  return (
    <div className={`card rounded-2xl border p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md ${colors.border} ${colors.bg}`}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1">
          <p className={`text-xs font-semibold ${colors.text} uppercase tracking-wide`}>{label}</p>
          <div className="flex items-baseline gap-2 mt-2">
            <p className={`text-3xl font-bold tabular-nums ${colors.text}`}>{score}</p>
            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${colors.badge}`}>/100</span>
          </div>
          <p className={`text-xs ${colors.text} mt-1 opacity-75`}>{getScoreLabel(score)}</p>
        </div>
        <Trophy size={24} className={colors.icon} />
      </div>

      {trend && (
        <div className="mt-3 pt-3 border-t border-current border-opacity-10">
          <div className="flex items-center gap-1.5">
            {trendDirection === 'up'
              ? <TrendingUp size={14} className="text-emerald-700" />
              : <TrendingDown size={14} className="text-rose-700" />}
            <span className={`text-xs font-semibold ${trendDirection === 'up' ? 'text-emerald-700' : 'text-rose-700'}`}>
              {trendDirection === 'up' ? '+' : '-'}{trendPercent}%
            </span>
            <span className="text-xs text-slate-500">dari bulan lalu</span>
          </div>
        </div>
      )}
    </div>
  )
}
