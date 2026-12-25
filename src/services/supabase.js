import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)
export const supabase = isSupabaseConfigured ? createClient(supabaseUrl, supabaseAnonKey) : null

const publicColumns = 'id, full_name, division, created_at'

function ensureConfigured() {
  if (!supabase) throw new Error('Supabase belum dikonfigurasi. Isi VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY pada file .env.')
}

export async function insertRegistration(payload) {
  ensureConfigured()
  const { error } = await supabase.from('registrations').insert(payload)
  if (error) throw error
  return true
}

export async function fetchPublicRegistrations() {
  ensureConfigured()
  const { data, error } = await supabase.from('registration_public').select(publicColumns).order('created_at', { ascending: false })
  if (error) throw error
  return data || []
}

export function subscribeToRegistrations(onChange) {
  ensureConfigured()
  const channel = supabase.channel('public:registrations').on('postgres_changes', { event: '*', schema: 'public', table: 'registrations' }, onChange).subscribe()
  return () => { supabase.removeChannel(channel) }
}
