export const MAX_MOTIVATION_LENGTH = 500

export function validateField(name, value) {
  const trimmedValue = value.trim()
  if (name === 'full_name' && !trimmedValue) return 'Nama lengkap wajib diisi.'
  if (name === 'email') {
    if (!trimmedValue) return 'Email wajib diisi.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedValue)) return 'Format email tidak valid.'
  }
  if (name === 'whatsapp') {
    if (!trimmedValue) return 'Nomor WhatsApp wajib diisi.'
    const normalized = trimmedValue.replace(/[\s().-]/g, '')
    if (!/^(?:\+62|62|0)8[1-9]\d{6,11}$/.test(normalized)) return 'Nomor WhatsApp tidak valid.'
  }
  if (name === 'division' && !trimmedValue) return 'Silakan pilih divisi terlebih dahulu.'
  if (name === 'motivation' && value.length > MAX_MOTIVATION_LENGTH) return `Motivasi maksimal ${MAX_MOTIVATION_LENGTH} karakter.`
  return ''
}

export function validateRegistration(form) {
  return ['full_name', 'email', 'whatsapp', 'division', 'motivation'].reduce((errors, name) => {
    const error = validateField(name, form[name])
    if (error) errors[name] = error
    return errors
  }, {})
}
