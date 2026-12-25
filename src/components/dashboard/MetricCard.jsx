import { TrendingUp } from 'lucide-react'

export function MetricCard({ icon, label, value, note, positive, textValue }) {
  return <div className="metric-card"><span className="metric-icon">{icon}</span><span className="metric-label">{label}</span><strong className={textValue ? 'text-value' : ''}>{value}</strong><small className={positive ? 'positive' : ''}>{positive && <TrendingUp size={13} />} {note}</small></div>
}
