export default function PageHero({ eyebrow, title, description, children }) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-slate-950 via-blue-950 to-blue-800 px-5 py-6 shadow-[0_12px_40px_rgba(15,23,42,0.12)] sm:rounded-3xl sm:px-8 sm:py-7">
      <div aria-hidden="true" className="absolute inset-0 opacity-[0.12]" style={{ backgroundImage: 'linear-gradient(rgba(147,197,253,.28) 1px, transparent 1px), linear-gradient(90deg, rgba(147,197,253,.28) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
      <div aria-hidden="true" className="absolute inset-0 opacity-[0.18]" style={{ backgroundImage: 'radial-gradient(rgba(186,230,253,.75) .75px, transparent .75px)', backgroundSize: '14px 14px' }} />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-cyan-300/80 to-[#FFD100]/70" />
      <div aria-hidden="true" className="absolute -right-16 -top-24 h-64 w-64 rounded-full bg-blue-400/25 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-28 left-1/3 h-52 w-52 rounded-full bg-cyan-300/15 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-20 right-1/4 h-40 w-40 rounded-full bg-[#FFD100]/10 blur-3xl" />
      <div className="relative flex flex-col gap-4 sm:gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <p className="inline-flex rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-blue-100 backdrop-blur-sm sm:px-3 sm:py-1.5 sm:text-[11px] sm:tracking-[0.16em]">
            {eyebrow}
          </p>
          <h2 className="mt-3 text-lg font-bold tracking-tight text-white sm:text-2xl">{title}</h2>
          <p className="mt-1 max-w-2xl text-[13px] leading-relaxed text-blue-100/75 sm:text-sm">{description}</p>
        </div>
        {children}
      </div>
    </div>
  )
}