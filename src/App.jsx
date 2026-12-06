import Dashboard from './pages/Dashboard'
import ErrorBoundary from './components/ui/ErrorBoundary'

export default function App() {
  return (
    <div className="min-h-dvh text-slate-900">
      <ErrorBoundary>
        <Dashboard />
      </ErrorBoundary>
    </div>
  )
}
