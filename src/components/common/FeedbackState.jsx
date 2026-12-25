import { AlertCircle, CheckCircle2, RefreshCw } from 'lucide-react'

export function DataFeedback({ error, onRetry }) {
  if (!error) return null
  return <div className="data-feedback"><AlertCircle size={18} /><span>{error}</span>{onRetry && <button onClick={onRetry}><RefreshCw size={14} /> Coba lagi</button>}</div>
}

export function SuccessFeedback({ children }) {
  return <div className="alert success"><CheckCircle2 size={17} />{children}</div>
}
