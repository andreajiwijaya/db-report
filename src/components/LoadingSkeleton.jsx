function Skeleton({ className = '', variant = 'default' }) {
  return <div className={`skeleton-shimmer rounded-xl ${variant === 'dark' ? 'skeleton-shimmer-dark' : ''} ${className}`} />
}

function SidebarSkeleton() {
  return (
    <aside className="hidden w-60 shrink-0 border-r border-slate-200/80 bg-white/75 p-4 md:block">
      <Skeleton className="mx-auto mb-8 h-12 w-32 rounded-lg" />
      <div className="space-y-3">
        {Array.from({ length: 5 }, (_, index) => <Skeleton key={index} className="h-11 w-full" />)}
      </div>
    </aside>
  )
}

function BottomNavSkeleton() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex h-17 items-center gap-1 border-t border-slate-200/80 bg-white/90 px-1 pb-[env(safe-area-inset-bottom)] md:hidden">
      {Array.from({ length: 5 }, (_, index) => <Skeleton key={index} className="h-11 min-w-0 flex-1 rounded-2xl" />)}
    </div>
  )
}

function TopBarSkeleton() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 px-4 py-3 backdrop-blur-md sm:px-6 sm:py-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <div className="min-w-0 flex-1 space-y-2">
          <Skeleton className="h-6 w-52 max-w-full" />
          <Skeleton className="h-4 w-80 max-w-full" />
        </div>
        <div className="flex items-center justify-end gap-2 sm:hidden">
          <Skeleton className="h-10 w-10 rounded-full" />
          <Skeleton className="h-10 w-10 rounded-full" />
          <Skeleton className="h-8 w-8 rounded-full" />
        </div>
        <div className="hidden items-center gap-3 sm:flex">
          <Skeleton className="h-10 w-44 rounded-full" />
          <Skeleton className="h-10 w-10 rounded-full" />
          <Skeleton className="h-10 w-24 rounded-full" />
          <Skeleton className="h-10 w-36 rounded-full" />
        </div>
      </div>
    </header>
  )
}

function DashboardSkeleton() {
  return (
    <>
      <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm sm:rounded-3xl">
        <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-slate-950 via-blue-950 to-blue-800 px-5 py-6 sm:rounded-3xl sm:px-8 sm:py-7">
          <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-cyan-300/80 to-[#FFD100]/70" />
          <div className="relative flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0">
              <Skeleton variant="dark" className="h-6 w-36 rounded-full" />
              <Skeleton variant="dark" className="mt-3 h-8 w-56 max-w-full" />
              <Skeleton variant="dark" className="mt-2 h-4 w-96 max-w-full" />
            </div>
            <Skeleton variant="dark" className="h-16 w-full rounded-2xl sm:w-52" />
          </div>
        </div>
        <div className="p-5 sm:p-7">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }, (_, index) => (
              <div key={index} className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <Skeleton className="h-3 w-24" />
                    <Skeleton className="mt-2 h-7 w-16" />
                  </div>
                  <Skeleton className="h-10 w-10 rounded-xl" />
                </div>
                <Skeleton className="mt-4 h-3 w-36 max-w-full" />
              </div>
            ))}
          </div>
          <div className="mt-7">
            <Skeleton className="h-5 w-52" />
            <Skeleton className="mt-2 h-3 w-72 max-w-full" />
            <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {Array.from({ length: 3 }, (_, index) => <Skeleton key={index} className="h-24 rounded-2xl" />)}
            </div>
          </div>
        </div>
      </section>
      <div className="grid grid-cols-1 gap-4 sm:gap-6 xl:grid-cols-2">
        {Array.from({ length: 2 }, (_, index) => (
          <section key={index} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <Skeleton className="h-5 w-52 max-w-full" />
            <Skeleton className="mt-2 h-4 w-72 max-w-full" />
            <Skeleton className="mt-5 h-48 w-full rounded-2xl sm:mt-6 sm:h-56" />
          </section>
        ))}
      </div>
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:rounded-3xl sm:p-5">
        <Skeleton className="h-5 w-48 max-w-full" />
        <Skeleton className="mt-2 h-4 w-72 max-w-full" />
        <div className="mt-4 grid gap-3 sm:mt-5 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => <Skeleton key={index} className="h-24 w-full rounded-2xl sm:h-28" />)}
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
        {Array.from({ length: 8 }, (_, index) => (
          <section key={index} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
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
    <div className="flex min-h-dvh bg-slate-50">
      <SidebarSkeleton />
      <div className="min-w-0 flex-1 overflow-hidden">
        <TopBarSkeleton />
        <main className="space-y-4 p-3 pb-24 sm:space-y-6 sm:p-6 md:pb-10">{content}</main>
      </div>
      <BottomNavSkeleton />
    </div>
  )
}