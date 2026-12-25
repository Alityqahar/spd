import { ArrowRight } from 'lucide-react'

export function ProgramCard({ number, title, text, color, icon }) {
  return <article className={`program-card ${color}`}><span className="program-number">{number}</span><span className="program-icon">{icon}</span><h3>{title}</h3><p>{text}</p><span className="card-arrow"><ArrowRight size={16} /></span></article>
}
