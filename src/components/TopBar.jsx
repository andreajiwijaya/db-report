import { useState } from 'react'
import { Download, FileSpreadsheet, CalendarDays } from 'lucide-react'
import { downloadRealizationWorkbook } from '../utils/exportUtils'

export default function TopBar({ title, subtitle, data = [], realizationData = data, activeMenu = 'dashboard', currentMonthKey }) {
  const [exportOpen, setExportOpen] = useState(false)
  const [isExporting, setIsExporting] = useState(false)
  const [exportError, setExportError] = useState('')
  const isCalendarMode = activeMenu === 'calendar'

  const downloadRealizationExcel = async (dataset, filename) => {
    if (dataset.length === 0) {
      alert('Tidak ada data untuk diexport')
      return
    }

    setIsExporting(true)
    setExportError('')
    try {
      await downloadRealizationWorkbook(dataset, filename, currentMonthKey)
      setExportOpen(false)
    } catch (error) {
      console.error('Gagal mengekspor realisasi ke Excel:', error)
      setExportError('Ekspor Excel gagal. Silakan coba lagi.')
    } finally {
      setIsExporting(false)
    }
  }

  return (
    <header className={`sticky top-0 z-20 ${isCalendarMode ? 'bg-linear-to-r from-blue-50 via-white to-slate-50' : 'bg-white/90'} overflow-visible border-b border-slate-200/80 px-4 py-3 backdrop-blur-md shadow-[0_1px_0_rgba(15,23,42,0.015)] sm:px-6 sm:py-4`}>
      <div className="flex items-center justify-between gap-2 sm:gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-base font-bold leading-tight tracking-tight text-slate-900 sm:text-[1.35rem]">{title}</h1>
            {isCalendarMode && (
              <span className="inline-flex items-center gap-1 rounded-full border border-blue-100 bg-blue-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-700">
                <CalendarDays size={12} />
                Tampilan kalender
              </span>
            )}
          </div>
          <p className="mt-1 line-clamp-2 max-w-2xl text-[10px] leading-snug text-slate-500 sm:text-xs lg:text-sm">{subtitle}</p>
        </div>

        <div className="flex shrink-0 flex-nowrap items-center justify-end gap-1.5 sm:gap-3 lg:gap-4">
          <div className="relative">
            <button
                aria-label="Ekspor data"
                aria-expanded={exportOpen}
                onClick={() => {
                  setExportError('')
                  setExportOpen((open) => !open)
                }}
                className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-2.5 py-2 text-sm font-medium text-slate-700 shadow-sm transition-all hover:border-blue-200 hover:bg-blue-50 sm:px-3 sm:py-2.5"
              >
                <Download size={16} className="text-blue-700" />
                <span className="hidden sm:inline">Ekspor</span>
              </button>

            {exportOpen && (
                <div className="absolute right-0 top-[calc(100%+0.5rem)] z-100 w-[calc(100vw-2rem)] max-w-sm overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">
                  <div className="border-b border-slate-100 bg-slate-50 px-4 py-3">
                    <p className="text-sm font-semibold text-slate-900">Ekspor Data</p>
                    <p className="text-xs text-slate-500">Unduh tabel Excel berwarna yang siap dibuka dan dicetak.</p>
                  </div>
                  <div className="space-y-3 p-3">
                    <button
                      disabled={isExporting}
                      onClick={() => downloadRealizationExcel(realizationData, `realisasi-pers-${new Date().toISOString().split('T')[0]}.xlsx`)}
                      className="flex w-full items-center gap-2 rounded-2xl px-3 py-2.5 text-sm text-slate-700 transition-colors hover:bg-blue-50 hover:text-blue-700 disabled:cursor-wait disabled:opacity-60"
                    >
                      <FileSpreadsheet size={14} />
                      {isExporting ? 'Menyiapkan Excel...' : `Excel — realisasi per unit (${realizationData.length} Siaran Pers)`}
                    </button>
                    {exportError && <p role="alert" className="px-3 text-xs font-medium text-red-600">{exportError}</p>}
                  </div>
              </div>
            )}
          </div>

          <div className="ml-1 flex items-center gap-2 border-l border-slate-200/80 pl-2 sm:gap-3 sm:pl-3">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-linear-to-br from-blue-600 to-blue-500 flex items-center justify-center text-white text-sm font-semibold shadow-sm">
              K
            </div>
            <div className="hidden text-sm md:block">
              <p className="font-medium text-slate-900 leading-tight">Komunikasi</p>
              <p className="text-xs text-slate-500 leading-tight mt-0.5">Pengelola Monitoring SiPers</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}