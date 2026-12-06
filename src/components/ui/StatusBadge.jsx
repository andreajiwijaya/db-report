import { STATUS_COLOR, getStatusLabel } from '../../utils/constants'

export default function StatusBadge({ status, size = 'sm', showDot = true }) {
  const c = STATUS_COLOR[status] ?? STATUS_COLOR.kosong
  const borderColor = {
    lengkap: 'border-emerald-200',
    sebagian: 'border-amber-200',
    kosong: 'border-slate-300',
  }[status] ?? 'border-slate-300'

  const dotColor = status === 'lengkap' ? 'bg-emerald-600' : status === 'sebagian' ? 'bg-amber-600' : 'bg-slate-500'
  const sizeClass = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm'

  return (
    <span
      role="status"
      className={`inline-flex items-center whitespace-nowrap rounded-full border font-semibold shadow-sm ${showDot ? 'gap-1.5' : ''} ${borderColor} ${c.bg} ${c.text} ${sizeClass}`}
    >
      {showDot && (
        <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${dotColor}`} />
      )}
      {getStatusLabel(status)}
    </span>
  )
}
