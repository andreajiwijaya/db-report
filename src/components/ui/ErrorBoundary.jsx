import { Component } from 'react'
import { AlertTriangle, RotateCcw } from 'lucide-react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, errorMessage: '' }
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'Terjadi kesalahan saat menampilkan halaman.',
    }
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary menangkap error:', error, errorInfo)
  }

  handleReset = () => {
    this.setState({ hasError: false, errorMessage: '' })
    if (typeof this.props.onReset === 'function') {
      this.props.onReset()
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-64 items-center justify-center p-6">
          <div className="w-full max-w-md rounded-2xl border border-rose-200 bg-white p-6 text-center shadow-sm">
            <AlertTriangle size={32} className="mx-auto mb-3 text-rose-500" />
            <h2 className="text-base font-bold text-slate-900">Terjadi kendala tampilan</h2>
            <p className="mt-1 text-sm text-slate-500">{this.state.errorMessage}</p>
            <div className="mt-5 flex justify-center gap-2">
              <button
                type="button"
                onClick={this.handleReset}
                className="inline-flex items-center gap-2 rounded-xl bg-[#00529C] px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-800"
              >
                <RotateCcw size={15} />
                Coba Lagi
              </button>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Muat Ulang
              </button>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
