import { useState } from 'react'
import { Download } from 'lucide-react'
import { downloadRealizationCsv } from '../utils/exportUtils'

export default function TopBar({ realizationData = [], currentMonthKey }) {
  const [exportError, setExportError] = useState('')

  const downloadRealizationData = () => {
    setExportError('')
    try {
      downloadRealizationCsv(
        realizationData,
        `realisasi-pers-${new Date().toISOString().split('T')[0]}.csv`,
        currentMonthKey
      )
    } catch (error) {
      console.error('Gagal mengekspor realisasi ke CSV:', error)
      setExportError('Ekspor CSV gagal. Silakan coba lagi.')
    }
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        aria-label="Unduh CSV"
        onClick={downloadRealizationData}
        title="Unduh CSV"
        className="flex items-center gap-2 rounded-full border border-white/30 bg-white px-3 py-2 text-sm font-semibold text-blue-800 shadow-sm transition-all hover:bg-blue-50 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
      >
        <Download size={16} />
        Unduh CSV
      </button>
      {exportError && <p role="alert" className="text-right text-xs font-medium text-red-600">{exportError}</p>}
    </div>
  )
}