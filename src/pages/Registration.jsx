import { useState } from 'react'
import { Check, ChevronDown, CircleHelp, Send, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '../components/common/Button'
import { SuccessFeedback } from '../components/common/FeedbackState'
import { Field } from '../components/registration/Field'
import { divisions } from '../constants/divisions'
import { insertRegistration, isSupabaseConfigured } from '../services/supabase'
import { MAX_MOTIVATION_LENGTH, validateField, validateRegistration } from '../utils/validation'

const initialForm = { full_name: '', email: '', whatsapp: '', division: '', motivation: '' }

export function Registration() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState({ type: '', message: '' })
  const [submitting, setSubmitting] = useState(false)

  const update = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setStatus({ type: '', message: '' })
    if (touched[name]) setErrors((current) => ({ ...current, [name]: validateField(name, value) }))
  }

  const blur = (event) => {
    const { name, value } = event.target
    setTouched((current) => ({ ...current, [name]: true }))
    setErrors((current) => ({ ...current, [name]: validateField(name, value) }))
  }

  const submit = async (event) => {
    event.preventDefault()
    const validationErrors = validateRegistration(form)
    setErrors(validationErrors)
    setTouched({ full_name: true, email: true, whatsapp: true, division: true, motivation: true })
    setStatus({ type: '', message: '' })
    if (!isSupabaseConfigured) { setStatus({ type: 'error', message: 'Supabase belum dikonfigurasi. Pendaftaran belum dapat dikirim.' }); return }
    if (Object.keys(validationErrors).length > 0) return
    setSubmitting(true)
    try {
      await insertRegistration(form)
      setStatus({ type: 'success', message: 'Pendaftaran berhasil dikirim. Sampai jumpa di proses seleksi!' })
      setForm(initialForm); setErrors({}); setTouched({})
    } catch (error) { setStatus({ type: 'error', message: getRegistrationError(error) }) }
    finally { setSubmitting(false) }
  }

  return <main className="form-page"><div className="container form-layout"><div className="form-intro"><Link to="/" className="back-link">← Kembali ke beranda</Link><div className="eyebrow">Pendaftaran anggota</div><h1>Siap mengambil<br /><em>langkah pertama?</em></h1><p>Isi formulir singkat di samping. Ceritakan sedikit tentang dirimu dan kami akan menghubungimu untuk tahap selanjutnya.</p><div className="form-perks"><div><Check size={16} /> Data aman dan terjaga</div><div><Check size={16} /> Proses seleksi transparan</div><div><Check size={16} /> Tanpa biaya pendaftaran</div></div><div className="quote-card"><span>“</span><p>Disiplin bukan batasan, melainkan kebebasan untuk mencapai hal-hal besar.</p><small>— Nilai dasar SPD</small></div></div><div className="form-card"><div className="form-card-head"><div><span className="step-label">FORMULIR PENDAFTARAN <i>●</i></span><h2>Kenali dirimu.</h2></div><span className="form-step">01 <small>/ 01</small></span></div>{status.type === 'success' && <SuccessFeedback>{status.message}</SuccessFeedback>}{status.type === 'error' && <div className="alert error"><CircleHelp size={17} />{status.message}</div>}<form onSubmit={submit} noValidate><Field label="Nama lengkap" name="full_name" value={form.full_name} onChange={update} onBlur={blur} placeholder="Masukkan nama lengkap" required error={errors.full_name} /><div className="field-row"><Field label="Email aktif" type="email" name="email" value={form.email} onChange={update} onBlur={blur} placeholder="nama@email.com" required error={errors.email} /><Field label="Nomor WhatsApp" type="tel" name="whatsapp" value={form.whatsapp} onChange={update} onBlur={blur} placeholder="08xxxxxxxxxx" required error={errors.whatsapp} /></div><label className={`field-label ${errors.division ? 'has-error' : ''}`}>Pilihan divisi <span>*</span><div className="select-wrap"><select name="division" value={form.division} onChange={update} onBlur={blur} className={errors.division ? 'input-error' : ''} aria-invalid={Boolean(errors.division)} aria-describedby={errors.division ? 'division-error' : undefined} required><option value="">Pilih divisi yang diminati</option>{divisions.map((division) => <option key={division}>{division}</option>)}</select><ChevronDown size={17} /></div>{errors.division && <span id="division-error" className="field-error" role="alert">{errors.division}</span>}</label><label className={`field-label ${errors.motivation ? 'has-error' : ''}`}>Motivasi bergabung <small>(opsional)</small><textarea name="motivation" value={form.motivation} onChange={update} onBlur={blur} className={errors.motivation ? 'input-error' : ''} aria-invalid={Boolean(errors.motivation)} aria-describedby={errors.motivation ? 'motivation-error' : undefined} placeholder="Apa yang membuat kamu tertarik bergabung dengan SPD?" rows="4" />{errors.motivation ? <span id="motivation-error" className="field-error" role="alert">{errors.motivation}</span> : <span className="field-hint">{form.motivation.length}/{MAX_MOTIVATION_LENGTH} karakter</span>}</label><Button type="submit" className="submit-button" disabled={submitting}>{submitting ? <><span className="spinner dark" /> Mengirim...</> : <>Kirim pendaftaran <Send size={16} /></>}</Button><p className="form-note"><ShieldCheck size={14} /> Data kamu hanya digunakan untuk proses pendaftaran SPD.</p></form></div></div></main>
}

function getRegistrationError(error) {
  if (error?.code === '23514') return 'Data pendaftaran tidak memenuhi aturan database. Periksa kembali setiap kolom.'
  if (error?.code === '42501') return 'Pendaftaran ditolak oleh aturan keamanan database. Hubungi panitia.'
  if (error?.message?.toLowerCase().includes('network') || error?.message === 'Failed to fetch') return 'Koneksi gagal. Periksa internet lalu coba lagi.'
  return 'Pendaftaran belum tersimpan ke Supabase. Coba lagi beberapa saat.'
}
