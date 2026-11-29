import clsx from 'clsx'
import { TOTAL_LINKS } from '../utils/constants'

export default function LinkDots({ links = [], size = 'md', showLabel = false }) {
  const dotSize = size === 'sm' ? 'w-2.5 h-2.5' : 'w-3 h-3 sm:w-3.5 sm:h-3.5'
  const visibleLinks = Array.from({ length: TOTAL_LINKS }, (_, index) => links[index] || '')

  return (
    <div className="flex flex-wrap items-center gap-1 sm:gap-1">
      {visibleLinks.map((link, i) => (
        link ? (
          <a
            key={i}
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            title={`Link ${i + 1} terisi: ${link}`}
            aria-label={`Buka link Siaran Pers ${i + 1}, tautan terisi`}
            className={clsx(
              dotSize,
              'group relative shrink-0 rounded-md border transition-all duration-150',
              'border-emerald-600 bg-emerald-500 shadow-sm shadow-emerald-200 hover:scale-125 hover:bg-emerald-600 hover:shadow-md focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2'
            )}
          />
        ) : (
          <span
            key={i}
            role="img"
            aria-label={`Link Siaran Pers ${i + 1} belum diisi`}
            title={`Link ${i + 1} belum diisi`}
            className={clsx(
            dotSize,
              'shrink-0 rounded-md border border-slate-300 bg-slate-100'
          )}
          />
        )
      ))}
      {showLabel && (
        <span className="ml-1 whitespace-nowrap text-xs text-slate-400">
          {visibleLinks.filter(Boolean).length}/{TOTAL_LINKS}
        </span>
      )}
    </div>
  )
}