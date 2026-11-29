import clsx from 'clsx'
import { STATUS_COLOR, getStatusLabel } from '../utils/constants'

export default function StatusBadge({ status, size = 'sm' }) {
  const c = STATUS_COLOR[status] ?? STATUS_COLOR.kosong
  const borderColor = {
    lengkap: 'border-emerald-200',
    sebagian: 'border-amber-200',
    kosong: 'border-slate-300',
  }[status] ?? 'border-slate-300'

  return (
    <span
      role="status"
      className={clsx(
        'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border font-semibold shadow-sm',
        borderColor,
        c.bg,
        c.text,
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm'
      )}
    >
      <span aria-hidden="true" className={clsx('h-1.5 w-1.5 rounded-full', status === 'lengkap' ? 'bg-emerald-600' : status === 'sebagian' ? 'bg-amber-600' : 'bg-slate-500')} />
      {getStatusLabel(status)}
    </span>
  )
}
