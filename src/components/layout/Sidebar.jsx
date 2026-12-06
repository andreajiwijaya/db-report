import { useState } from 'react'
import { LayoutDashboard, FileText, CalendarDays, ListChecks, BarChart3, ChevronLeft, ChevronRight } from 'lucide-react'
import plnLogo from '../../assets/logo-pln-uid-riau-kepri.png'

export default function Sidebar({ activeMenu, setActiveMenu }) {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'unit-performance', label: 'Performa Unit', icon: BarChart3 },
    { id: 'evidence', label: 'Siaran Pers', icon: FileText },
    { id: 'activity', label: 'Log Aktivitas', icon: ListChecks },
    { id: 'calendar', label: 'Kalender', icon: CalendarDays },
  ]

  return (
    <aside className={`fixed inset-x-0 bottom-0 z-40 flex h-17 items-center border-t border-slate-200/80 bg-white/90 px-1 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_30px_rgba(15,23,42,0.06)] backdrop-blur-xl md:sticky md:top-0 md:bottom-auto md:h-dvh md:shrink-0 md:flex-col md:items-stretch md:border-r md:border-t-0 md:bg-white/75 md:px-0 md:pb-0 md:shadow-[1px_0_0_rgba(15,23,42,0.02)] md:transition-[width] md:duration-200 ${isCollapsed ? 'md:w-20' : 'md:w-60'}`}>
      <div className={`hidden py-5 md:flex md:items-center ${isCollapsed ? 'md:justify-center md:px-2' : 'md:justify-between md:px-5'}`}>
        {!isCollapsed && (
          <img
            src={plnLogo}
            alt="PLN UID Riau & Kepri"
            className="w-full max-w-36 object-contain drop-shadow-sm"
          />
        )}
        <button
          type="button"
          onClick={() => setIsCollapsed((collapsed) => !collapsed)}
          aria-label={isCollapsed ? 'Buka sidebar' : 'Tutup sidebar'}
          aria-expanded={!isCollapsed}
          title={isCollapsed ? 'Buka sidebar' : 'Tutup sidebar'}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#00529C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      <div className="flex w-full items-center justify-around md:min-h-0 md:flex-1 md:items-stretch md:overflow-y-auto md:py-4">
        <nav
          aria-label="Navigasi utama"
          className={`flex w-full items-stretch justify-between gap-0.5 px-0.5 md:block md:space-y-1 md:overflow-visible ${isCollapsed ? 'md:px-2' : 'md:px-3'}`}
        >
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = activeMenu === item.id

            return (
              <button
                key={item.id}
                onClick={() => setActiveMenu(item.id)}
                aria-label={item.label}
                aria-current={isActive ? 'page' : undefined}
                title={isCollapsed ? item.label : undefined}
                className={`group relative flex min-w-0 flex-1 basis-0 flex-col items-center justify-center gap-1 rounded-2xl px-0.5 py-2 text-[10px] font-semibold leading-tight transition-all duration-200 md:w-full md:flex-none md:basis-auto md:rounded-xl md:py-3 md:text-sm ${
                  isCollapsed ? 'md:flex-col md:justify-center md:gap-0 md:px-2' : 'md:flex-row md:justify-start md:gap-3 md:px-3'
                } ${
                  isActive ? 'bg-blue-50 text-[#00529C] md:bg-sky-50 md:shadow-none' : 'text-slate-500 hover:bg-blue-50 hover:text-[#00529C]'
                }`}
              >
                {isActive && <span aria-hidden="true" className="absolute left-0 top-2 bottom-2 hidden w-0.75 rounded-full bg-[#00529C] md:block" />}
                <Icon size={19} className="shrink-0" />
                <span className={`block w-full text-center text-[10px] leading-[1.15] wrap-break-word md:text-left md:text-sm md:leading-normal ${isCollapsed ? 'md:hidden' : 'md:truncate'}`}>
                  {item.label}
                </span>
              </button>
            )
          })}
        </nav>
      </div>

      <div className={`hidden border-t border-slate-200/80 py-4 md:block ${isCollapsed ? 'md:px-2' : 'md:px-4'}`}>
        <div
          role="img"
          aria-label="Profil Staff Komunikasi"
          title="Staff Komunikasi"
          className={`flex items-center gap-2 rounded-xl px-2 py-2 ${isCollapsed ? 'md:justify-center md:px-0' : ''}`}
        >
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-blue-600 to-blue-500 text-xs font-semibold text-white shadow-sm">
            K
          </span>
          {!isCollapsed && <span className="truncate text-sm font-semibold leading-normal text-slate-700">Staff Komunikasi</span>}
        </div>
      </div>
    </aside>
  )
}