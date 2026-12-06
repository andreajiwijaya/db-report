import { lazy, Suspense, useEffect, useMemo, useState } from 'react'
import { AlertTriangle, ClipboardList, Clock3 } from 'lucide-react'

import Sidebar from '../components/layout/Sidebar'
import SummaryPanel from '../components/monitoring/SummaryPanel'
import UP3CompletionTable from '../components/monitoring/UP3CompletionTable'
import UP3ProgressChart from '../components/monitoring/UP3ProgressChart'
import LoadingSkeleton from '../components/layout/LoadingSkeleton'
import PageHero from '../components/layout/PageHero'
import LiveClock from '../components/ui/LiveClock'
import ErrorBoundary from '../components/ui/ErrorBoundary'

const FilterBar = lazy(() => import('../components/monitoring/FilterBar'))
const EvidenceTable = lazy(() => import('../components/monitoring/EvidenceTable'))
const ActivityFeed = lazy(() => import('../components/monitoring/ActivityFeed'))
const UP3DetailView = lazy(() => import('../components/monitoring/UP3DetailView'))
const UP3Card = lazy(() => import('../components/monitoring/UP3Card'))
const CalendarView = lazy(() => import('../components/monitoring/CalendarView'))

import { useMonevData, useFilteredData } from '../hooks/useMonevData'
import { calcGlobalStats, getMonthKey, getPeriodDate, getPublicationDate } from '../utils/dataUtils'
import { UP3_LIST } from '../utils/constants'

const MENU_STORAGE_KEY = 'db-report-active-menu'
const VALID_MENUS = ['dashboard', 'unit-performance', 'evidence', 'activity', 'calendar']

export default function Dashboard() {
  const [activeMenu, setActiveMenu] = useState(() => {
    const savedMenu = window.localStorage.getItem(MENU_STORAGE_KEY)
    return VALID_MENUS.includes(savedMenu) ? savedMenu : 'dashboard'
  })
  const [filters, setFilters] = useState({ up3: 'all', bulan: 'all', tipe: 'all', status: 'all', search: '', dateFrom: undefined, dateTo: undefined })
  const [activeUP3, setActiveUP3] = useState(null)
  const [currentMonthKey, setCurrentMonthKey] = useState(() => getMonthKey(new Date()))
  const [selectedMonthKey, setSelectedMonthKey] = useState(() => getMonthKey(new Date()))

  useEffect(() => {
    const timer = setInterval(() => {
      const nextMonthKey = getMonthKey(new Date())
      setCurrentMonthKey((prev) => (prev === nextMonthKey ? prev : nextMonthKey))
    }, 60 * 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    window.localStorage.setItem(MENU_STORAGE_KEY, activeMenu)
  }, [activeMenu])

  const { rawData, loading, error, refetch } = useMonevData()
  const filterDateAccessor = activeMenu === 'evidence' ? getPeriodDate : getPublicationDate
  const filteredData = useFilteredData(rawData, filters, filterDateAccessor)
  const currentMonthData = useMemo(
    () => rawData.filter((item) => getMonthKey(getPeriodDate(item)) === currentMonthKey),
    [rawData, currentMonthKey]
  )
  const currentMonthLabel = useMemo(() => {
    const [year, month] = currentMonthKey.split('-').map(Number)
    return new Date(year, month - 1, 1).toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })
  }, [currentMonthKey])
  const monthOptions = useMemo(() => {
    const months = new Map()
    rawData.forEach((item) => {
      const date = getPeriodDate(item)
      if (!date) return
      const key = getMonthKey(date)
      const label = date.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })
      months.set(key, label)
    })

    if (!months.has(currentMonthKey)) {
      months.set(currentMonthKey, currentMonthLabel)
    }

    return Array.from(months, ([value, label]) => ({ value, label }))
      .sort((a, b) => b.value.localeCompare(a.value))
  }, [rawData, currentMonthKey, currentMonthLabel])
  const selectedMonthLabel = monthOptions.find((month) => month.value === selectedMonthKey)?.label ?? currentMonthLabel
  const selectedMonthData = useMemo(
    () => rawData.filter((item) => getMonthKey(getPeriodDate(item)) === selectedMonthKey),
    [rawData, selectedMonthKey]
  )
  const tipeOptions = useMemo(() => [...new Set(rawData.map((item) => item.tipe).filter(Boolean))].sort(), [rawData])

  const globalStats = useMemo(() => calcGlobalStats(filteredData), [filteredData])
  const selectedMonthStats = useMemo(() => calcGlobalStats(selectedMonthData), [selectedMonthData])
  const monthSummary = useMemo(() => {
    const map = new Map([[currentMonthKey, {
      key: currentMonthKey,
      label: currentMonthLabel,
      count: 0,
      complete: 0,
    }]])

    filteredData.forEach((item) => {
      const date = getPeriodDate(item)
      if (!date) return
      const key = getMonthKey(date)
      const label = date.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })

      if (!map.has(key)) {
        map.set(key, { key, label, count: 0, complete: 0 })
      }

      const month = map.get(key)
      month.count += 1
      if (item.status === 'lengkap') month.complete += 1
    })

    return Array.from(map.values()).sort((a, b) => b.key.localeCompare(a.key))
  }, [filteredData, currentMonthKey, currentMonthLabel])

  const handleUP3Click = (up3Id) => {
    setActiveUP3(up3Id)
    setFilters((current) => ({ ...current, up3: up3Id }))
  }

  const handleMenuChange = (menu) => {
    setActiveUP3(null)
    setFilters((current) => ({ ...current, up3: 'all' }))
    setActiveMenu(menu)
  }

  const handleStatusSelect = (status) => {
    setActiveUP3(null)
    setFilters({ up3: 'all', bulan: 'all', tipe: 'all', status, search: '', dateFrom: undefined, dateTo: undefined })
    setActiveMenu('evidence')
  }

  if (loading && rawData.length === 0) {
    return <LoadingSkeleton activeMenu={activeMenu} />
  }

  if (error && rawData.length === 0) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50">
        <div className="max-w-md w-full mx-4 bg-white border border-slate-200 rounded-lg p-8 text-center">
          <AlertTriangle size={36} className="text-yellow-500 mx-auto mb-3" />
          <p className="font-semibold text-slate-700 mb-1">Gagal memuat data</p>
          <p className="text-sm text-slate-500 mb-4">{error}</p>
          <button
            onClick={refetch}
            className="w-full bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Coba Lagi
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-dvh bg-transparent">
      <Sidebar activeMenu={activeMenu} setActiveMenu={handleMenuChange} />

      <div className="flex-1 min-w-0 flex flex-col overflow-hidden">
        <main className="relative flex-1 overflow-auto">
          {loading && rawData.length > 0 && (
            <div className="pointer-events-none absolute inset-0 z-30 bg-white/45 backdrop-blur-[1px]">
              <div className="sticky top-4 mx-auto mt-4 flex w-fit items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-semibold text-blue-700 shadow-lg">
                <span className="h-2 w-2 animate-pulse rounded-full bg-blue-600" />
                Memperbarui data...
              </div>
            </div>
          )}
          <div className="mx-auto w-full max-w-450 space-y-6 p-4 pb-24 sm:p-6 sm:pb-24 md:pb-10 xl:p-8">
            <ErrorBoundary key={`${activeMenu}-${activeUP3 ?? 'list'}`}>
            <Suspense fallback={<div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">Memuat tampilan...</div>}>
            {(activeMenu === 'dashboard' || activeMenu === 'unit-performance') && activeUP3 ? (
              <UP3DetailView
                up3Id={activeUP3}
                data={currentMonthData}
                historicalData={rawData}
                currentMonthLabel={currentMonthLabel}
                currentMonthKey={currentMonthKey}
                onBack={() => {
                  setActiveUP3(null)
                  setFilters((current) => ({ ...current, up3: 'all' }))
                }}
              />
            ) : activeMenu === 'dashboard' ? (
              <>
                <SummaryPanel
                  stats={globalStats}
                  selectedMonthStats={selectedMonthStats}
                  totalUnits={UP3_LIST.length}
                  selectedMonthLabel={selectedMonthLabel}
                  monthOptions={monthOptions}
                  selectedMonthKey={selectedMonthKey}
                  onMonthChange={setSelectedMonthKey}
                  onSelectStatus={handleStatusSelect}
                />

                <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
                  <UP3ProgressChart rawData={rawData} currentMonthKey={currentMonthKey} />
                  <UP3CompletionTable data={selectedMonthData} monthLabel={selectedMonthLabel} monthKey={selectedMonthKey} />
                </div>

                <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm">
                  <div className="flex flex-col xl:flex-row xl:items-end xl:justify-between gap-4 mb-5">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">Ringkasan Cepat</h3>
                      <p className="text-sm text-slate-500">Jumlah Siaran Pers dikelompokkan berdasarkan periode Siaran Pers.</p>
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs text-slate-500">
                      <span
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100"
                        title="Tanggal dan waktu perangkat saat ini"
                        aria-live="polite"
                      >
                        <Clock3 size={14} />
                        <LiveClock />
                      </span>
                      <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-yellow-50 text-yellow-800 border border-yellow-100">
                        <ClipboardList size={14} />
                        {globalStats.total} Siaran Pers
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {monthSummary.map((item) => (
                      <div key={item.key} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                        <div className="mb-3 flex items-center justify-between gap-3">
                          <p className="font-semibold capitalize text-slate-800">{item.label}</p>
                          {item.key === currentMonthKey && (
                            <span className="shrink-0 rounded-full bg-blue-100 px-2 py-1 text-[10px] font-semibold text-blue-700">Bulan aktif</span>
                          )}
                        </div>
                        <div className="grid grid-cols-2 divide-x divide-slate-200">
                          <div className="pr-3">
                            <p className="text-xs font-medium text-slate-500">Diisi</p>
                            <p className="mt-1 text-2xl font-bold tabular-nums text-slate-900">{item.count}</p>
                          </div>
                          <div className="pl-4">
                            <p className="text-xs font-medium text-slate-500">Lengkap</p>
                            <p className="mt-1 text-2xl font-bold tabular-nums text-emerald-700">{item.complete}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </>
            ) : activeMenu === 'unit-performance' ? (
              <div className="space-y-5">
                <PageHero
                  eyebrow="Analitik unit"
                  title="Performa Unit"
                  description="Bandingkan capaian Siaran Pers dan status Siaran Pers setiap unit dalam satu tampilan."
                >
                  <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-left backdrop-blur-sm lg:text-right">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-blue-100/65">Unit terdaftar</p>
                    <p className="mt-1 text-lg font-bold text-white">{UP3_LIST.length}</p>
                    <p className="text-xs text-blue-100/70">unit monitoring</p>
                  </div>
                </PageHero>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {UP3_LIST.map((up3) => (
                    <UP3Card
                      key={up3.id}
                      up3={up3}
                      data={rawData}
                      monthKey={currentMonthKey}
                      isActive={false}
                      onClick={() => handleUP3Click(up3.id)}
                    />
                  ))}
                </div>
              </div>
            ) : activeMenu === 'evidence' ? (
              <>
                <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_12px_40px_rgba(15,23,42,0.06)]">
                  <PageHero eyebrow="Arsip monitoring" title="Siaran Pers" description="Cari, saring, dan periksa tautan Siaran Pers dalam satu tempat.">
                    <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-left backdrop-blur-sm lg:text-right">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-blue-100/65">Data tersaring</p>
                      <p className="mt-1 text-lg font-bold text-white">{filteredData.length}</p>
                      <p className="text-xs text-blue-100/70">Siaran Pers</p>
                    </div>
                  </PageHero>
                  <div className="p-4 sm:p-6">
                  <FilterBar filters={filters} onChange={setFilters} tipeOptions={tipeOptions} />
                  </div>
                </div>

                <EvidenceTable data={filteredData} />
              </>
            ) : activeMenu === 'activity' ? (
              <ActivityFeed data={filteredData} />
            ) : activeMenu === 'calendar' ? (
              <CalendarView
                key={`${currentMonthKey}-${filteredData.map((item) => item.id).join('-')}`}
                data={filteredData}
                currentMonthKey={currentMonthKey}
              />
            ) : null}
            </Suspense>
            </ErrorBoundary>
          </div>
        </main>
      </div>
    </div>
  )
}
