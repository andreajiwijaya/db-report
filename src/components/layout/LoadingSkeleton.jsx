import plnLogo from '../../assets/logo-pln-uid-riau-kepri.png'
import { UP3_LIST } from '../../utils/constants'

function Skeleton({ className = '', variant = 'default' }) {
  return <div className={`skeleton-shimmer rounded-xl ${variant === 'dark' ? 'skeleton-shimmer-dark' : ''} ${className}`} />
}

function SidebarSkeleton() {
  return (
    <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col border-r border-slate-200/80 bg-white/75 md:flex">
      <div className="flex items-center justify-between px-5 py-5">
        <img src={plnLogo} alt="" className="w-full max-w-36 object-contain" />
        <Skeleton className="h-9 w-9 shrink-0 rounded-lg" />
      </div>
      <nav aria-label="Navigasi utama" className="min-h-0 flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {Array.from({ length: 5 }, (_, index) => (
          <div key={index} className={`flex h-11 items-center gap-3 rounded-xl px-3 ${index === 0 ? 'bg-sky-50' : ''}`}>
            <Skeleton className="h-5 w-5 shrink-0 rounded-md" />
            <Skeleton className={`h-3 ${index === 0 ? 'w-20' : 'w-24'}`} />
          </div>
        ))}
      </nav>
      <div className="border-t border-slate-200/80 px-4 py-4">
        <div className="flex items-center gap-2 rounded-xl px-2 py-2">
          <Skeleton className="h-6 w-6 shrink-0 rounded-full" />
          <Skeleton className="h-3 w-28" />
        </div>
      </div>
    </aside>
  )
}

function BottomNavSkeleton() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex h-17 items-center gap-1 border-t border-slate-200/80 bg-white/90 px-1 pb-[env(safe-area-inset-bottom)] md:hidden">
      {Array.from({ length: 5 }, (_, index) => (
        <div key={index} className={`flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-2xl py-2 ${index === 0 ? 'bg-blue-50' : ''}`}>
          <Skeleton className="h-5 w-5 rounded-md" />
          <Skeleton className="h-2.5 w-10 max-w-full" />
        </div>
      ))}
    </div>
  )
}

function DashboardSkeleton() {
  return (
    <>
      <section className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_12px_40px_rgba(15,23,42,0.06)]">
        <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-slate-950 via-blue-950 to-blue-800 px-5 py-6 sm:rounded-3xl sm:px-8 sm:py-7">
          <div aria-hidden="true" className="absolute inset-0 opacity-[0.12]" style={{ backgroundImage: 'linear-gradient(rgba(147,197,253,.28) 1px, transparent 1px), linear-gradient(90deg, rgba(147,197,253,.28) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
          <div aria-hidden="true" className="absolute inset-0 opacity-[0.18]" style={{ backgroundImage: 'radial-gradient(rgba(186,230,253,.75) .75px, transparent .75px)', backgroundSize: '14px 14px' }} />
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-cyan-300/80 to-[#FFD100]/70" />
          <div className="relative flex flex-col gap-4 sm:gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0">
              <Skeleton variant="dark" className="h-6 w-36 rounded-full" />
              <Skeleton variant="dark" className="mt-3 h-8 w-56 max-w-full" />
              <Skeleton variant="dark" className="mt-2 h-4 w-96 max-w-full" />
            </div>
            <div className="flex w-full items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 sm:w-auto sm:min-w-52 lg:justify-end">
              <div>
                <Skeleton variant="dark" className="h-2.5 w-20" />
                <Skeleton variant="dark" className="mt-2 h-4 w-28" />
              </div>
              <div className="border-l border-white/15 pl-4">
                <Skeleton variant="dark" className="h-2.5 w-16" />
                <Skeleton variant="dark" className="mt-2 h-4 w-10" />
              </div>
            </div>
          </div>
        </div>
        <div className="p-5 sm:p-7">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((column) => (
              <div key={column} className="flex flex-col gap-3">
                {[0, 1].map((card) => (
                  <div key={card} className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <Skeleton className="h-3 w-32 max-w-full" />
                        <Skeleton className="mt-2 h-7 w-16" />
                      </div>
                      <Skeleton className="h-10 w-10 rounded-xl" />
                    </div>
                    <Skeleton className="mt-4 h-3 w-36 max-w-full" />
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div className="mt-7">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div>
                <Skeleton className="h-4 w-48 max-w-full" />
                <Skeleton className="mt-2 h-3 w-72 max-w-full" />
              </div>
              <Skeleton className="hidden h-6 w-24 rounded-full sm:block" />
            </div>
            <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {Array.from({ length: 3 }, (_, index) => (
                <div key={index} className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <Skeleton className="h-3 w-36 max-w-full" />
                    <Skeleton className="h-4 w-8" />
                  </div>
                  <Skeleton className="mt-3 h-1.5 w-full rounded-full" />
                  <Skeleton className="mt-2 h-3 w-40 max-w-full" />
                </div>
              ))}
            </div>
            <Skeleton className="mt-3 h-3 w-full max-w-2xl" />
          </div>
        </div>
      </section>
      <div className="grid grid-cols-1 gap-4 sm:gap-6 xl:grid-cols-2">
        <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0 flex-1">
              <Skeleton className="h-5 w-64 max-w-full" />
              <Skeleton className="mt-2 h-4 w-full max-w-md" />
            </div>
            <Skeleton className="h-9 w-32 shrink-0 rounded-xl" />
          </div>
          <div className="overflow-x-auto">
            <div className="flex min-w-180 gap-3 border-b border-slate-200 bg-slate-50 px-3 py-3">
              {Array.from({ length: 4 }, (_, index) => <Skeleton key={index} className="h-3 flex-1" />)}
            </div>
            {UP3_LIST.map((unit) => (
              <div key={unit.id} className="flex min-w-180 items-center gap-3 border-b border-slate-100 px-3 py-3">
                <Skeleton className="h-3 w-32 shrink-0" />
                {Array.from({ length: 3 }, (_, index) => <Skeleton key={index} className="h-10 flex-1 rounded-lg" />)}
              </div>
            ))}
          </div>
          <Skeleton className="mt-4 h-3 w-full max-w-xl" />
        </section>
        <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <Skeleton className="h-5 w-64 max-w-full" />
          <Skeleton className="mt-2 h-4 w-full max-w-md" />
          <div className="mt-5 space-y-3">
            {UP3_LIST.map((unit) => (
              <div key={unit.id} className="flex items-center gap-4 rounded-xl border border-slate-100 p-3">
                <div className="min-w-0 flex-1">
                  <Skeleton className="h-3 w-32 max-w-full" />
                  <Skeleton className="mt-2 h-2.5 w-20" />
                </div>
                <Skeleton className="h-2 w-24 flex-1 rounded-full" />
                <div className="w-28 shrink-0">
                  <Skeleton className="ml-auto h-4 w-10" />
                  <Skeleton className="mt-2 ml-auto h-3 w-24" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-5 flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <Skeleton className="h-5 w-40" />
            <Skeleton className="mt-2 h-4 w-80 max-w-full" />
          </div>
          <div className="flex flex-wrap gap-2">
            <Skeleton className="h-7 w-40 rounded-full" />
            <Skeleton className="h-7 w-28 rounded-full" />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <div className="mb-3 flex items-center justify-between">
                <Skeleton className="h-4 w-28 max-w-full" />
                <Skeleton className="h-4 w-8" />
              </div>
              <div className="grid grid-cols-2 divide-x divide-slate-200">
                <div className="pr-3"><Skeleton className="h-3 w-10" /><Skeleton className="mt-2 h-7 w-12" /></div>
                <div className="pl-4"><Skeleton className="h-3 w-12" /><Skeleton className="mt-2 h-7 w-12" /></div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

function UnitPerformanceSkeleton() {
  return (
    <>
      <section className="relative overflow-hidden rounded-2xl bg-linear-to-br from-slate-950 via-blue-950 to-blue-800 px-5 py-6 shadow-sm sm:rounded-3xl sm:px-8 sm:py-7">
        <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-cyan-300/80 to-[#FFD100]/70" />
        <div className="relative">
          <Skeleton variant="dark" className="h-5 w-32 rounded-full" />
          <Skeleton variant="dark" className="mt-3 h-8 w-56 max-w-full" />
          <Skeleton variant="dark" className="mt-3 h-4 w-96 max-w-full" />
        </div>
      </section>
      <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2 xl:grid-cols-3">
        {UP3_LIST.map((unit) => (
          <section key={unit.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <div className="flex justify-between gap-3">
              <div className="min-w-0"><Skeleton className="h-4 w-32 max-w-full" /><Skeleton className="mt-2 h-3 w-20" /></div>
              <Skeleton className="h-6 w-20 shrink-0 rounded-full" />
            </div>
            <Skeleton className="mt-5 h-2 w-full sm:mt-6" />
            <div className="mt-4 flex justify-between"><Skeleton className="h-8 w-16" /><Skeleton className="h-8 w-16" /></div>
          </section>
        ))}
      </div>
    </>
  )
}

function EvidenceSkeleton() {
  return (
    <>
      <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm sm:rounded-3xl">
        <div className="relative overflow-hidden bg-linear-to-br from-slate-950 via-blue-950 to-blue-800 px-5 py-6 sm:px-8 sm:py-7">
          <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-cyan-300/80 to-[#FFD100]/70" />
          <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Skeleton variant="dark" className="h-5 w-32 rounded-full" />
              <Skeleton variant="dark" className="mt-3 h-8 w-40" />
              <Skeleton variant="dark" className="mt-3 h-4 w-96 max-w-full" />
            </div>
            <Skeleton variant="dark" className="h-16 w-36 rounded-2xl" />
          </div>
        </div>
        <div className="p-4 sm:p-6"><Skeleton className="h-28 w-full rounded-2xl" /></div>
      </section>
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:rounded-3xl sm:p-5">
        <div className="overflow-x-auto">
          <div className="min-w-190 space-y-2">
            <Skeleton className="h-10 w-full rounded-lg" />
            {Array.from({ length: 6 }, (_, index) => <Skeleton key={index} className="h-12 w-full rounded-lg" />)}
          </div>
        </div>
      </section>
    </>
  )
}

function ActivitySkeleton() {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm sm:rounded-3xl">
      <div className="relative overflow-hidden bg-linear-to-br from-slate-950 via-blue-950 to-blue-800 p-4 sm:p-7">
        <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-cyan-300/80 to-[#FFD100]/70" />
        <Skeleton variant="dark" className="h-5 w-40 rounded-full" />
        <Skeleton variant="dark" className="mt-3 h-8 w-56 max-w-full" />
        <Skeleton variant="dark" className="mt-3 h-4 w-96 max-w-full" />
      </div>
      <div className="grid grid-cols-2 gap-2.5 border-b border-slate-200 p-3 sm:gap-3 sm:p-5 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => <Skeleton key={index} className="h-20 w-full rounded-2xl" />)}
      </div>
      <div className="space-y-2.5 p-3.5 sm:space-y-3 sm:p-5">{Array.from({ length: 5 }, (_, index) => <Skeleton key={index} className="h-24 w-full rounded-2xl" />)}</div>
    </section>
  )
}

function CalendarSkeleton() {
  return (
    <>
      <section className="relative overflow-hidden rounded-2xl bg-linear-to-br from-slate-950 via-blue-950 to-blue-800 p-5 shadow-sm sm:rounded-3xl sm:p-7">
        <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-cyan-300/80 to-[#FFD100]/70" />
        <Skeleton variant="dark" className="h-5 w-32 rounded-full" />
        <Skeleton variant="dark" className="mt-3 h-8 w-64 max-w-full" />
        <Skeleton variant="dark" className="mt-3 h-4 w-96 max-w-full" />
        <Skeleton variant="dark" className="mt-5 h-10 w-56 max-w-full rounded-xl" />
      </section>
      <div className="grid grid-cols-1 gap-4 sm:gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:rounded-3xl sm:p-5"><Skeleton className="h-96 w-full rounded-2xl sm:h-112" /></section>
        <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:rounded-3xl sm:p-5"><Skeleton className="h-6 w-40" /><Skeleton className="mt-3 h-4 w-56 max-w-full" /><Skeleton className="mt-5 h-32 w-full rounded-2xl sm:mt-6" /></section>
      </div>
    </>
  )
}

export default function LoadingSkeleton({ activeMenu = 'dashboard' }) {
  const content = {
    dashboard: <DashboardSkeleton />,
    'unit-performance': <UnitPerformanceSkeleton />,
    evidence: <EvidenceSkeleton />,
    activity: <ActivitySkeleton />,
    calendar: <CalendarSkeleton />,
  }[activeMenu] ?? <DashboardSkeleton />

  return (
    <div className="flex min-h-dvh bg-transparent" aria-busy="true" aria-label="Memuat data">
      <SidebarSkeleton />
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <main className="relative min-w-0 flex-1 overflow-auto">
          <div className="mx-auto w-full max-w-450 space-y-6 p-4 pb-24 sm:p-6 sm:pb-24 md:pb-10 xl:p-8">{content}</div>
        </main>
      </div>
      <BottomNavSkeleton />
    </div>
  )
}