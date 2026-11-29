import { LayoutDashboard, FileText, CalendarDays, ListChecks, BarChart3 } from 'lucide-react'
import plnLogo from '../assets/LOGO PLN UID RIAU KEPRI.png'

export default function Sidebar({ activeMenu, setActiveMenu }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'unit-performance', label: 'Performa Unit', icon: BarChart3 },
    { id: 'evidence', label: 'Siaran Pers', icon: FileText },
    { id: 'activity', label: 'Log Aktivitas', icon: ListChecks },
    { id: 'calendar', label: 'Kalender', icon: CalendarDays },
  ]

  return (
    <aside className="fixed inset-x-0 bottom-0 z-40 flex h-17 items-center border-t border-slate-200/80 bg-white/90 px-1 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_30px_rgba(15,23,42,0.06)] backdrop-blur-xl md:sticky md:top-0 md:bottom-auto md:h-dvh md:w-60 md:shrink-0 md:flex-col md:items-stretch md:border-r md:border-t-0 md:bg-white/75 md:px-0 md:pb-0 md:shadow-[1px_0_0_rgba(15,23,42,0.02)]">
      <div className="hidden px-5 py-5 md:flex md:items-center md:justify-center">
        <img
          src={plnLogo}
          alt="PLN UID Riau & Kepri"
          className="w-full max-w-36 object-contain drop-shadow-sm"
        />
      </div>

      <div className="flex w-full items-center justify-around md:flex-1 md:items-stretch md:py-4">
        <nav className="flex w-full items-stretch justify-between gap-0.5 px-0.5 md:block md:space-y-1 md:overflow-visible md:px-3">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = activeMenu === item.id

            return (
              <button
                key={item.id}
                onClick={() => setActiveMenu(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative flex min-w-0 flex-1 basis-0 flex-col items-center justify-center gap-1 rounded-2xl px-0.5 py-2 text-[10px] font-semibold leading-tight transition-all duration-200 md:w-full md:flex-none md:basis-auto md:flex-row md:justify-start md:gap-3 md:rounded-xl md:px-3 md:py-3 md:text-sm ${
                  isActive ? 'bg-blue-50 text-[#00529C] md:bg-sky-50 md:shadow-none' : 'text-slate-500 hover:bg-blue-50 hover:text-[#00529C]'
                }`}
              >
                {isActive && <span aria-hidden="true" className="absolute left-0 top-2 bottom-2 hidden w-0.75 rounded-full bg-[#00529C] md:block" />}
                <Icon size={19} className="shrink-0" />
                <span className="block w-full text-center text-[10px] leading-[1.15] wrap-break-word md:truncate md:text-left md:text-sm md:leading-normal">
                  {item.label}
                </span>
              </button>
            )
          })}
        </nav>
      </div>
    </aside>
  )
}