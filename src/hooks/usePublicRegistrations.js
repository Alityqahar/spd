import { useCallback, useEffect, useState } from 'react'
import { fetchPublicRegistrations, isSupabaseConfigured, subscribeToRegistrations } from '../services/supabase'

export function usePublicRegistrations() {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(isSupabaseConfigured)
  const [error, setError] = useState(() => isSupabaseConfigured ? '' : 'Supabase belum dikonfigurasi. Tambahkan environment variables untuk memuat data asli.')

  const load = useCallback(async () => {
    setLoading(true)
    try { setRows(await fetchPublicRegistrations()); setError('') }
    catch (loadError) { setError(loadError.message || 'Data pendaftar gagal dimuat.') }
    finally { setLoading(false) }
  }, [])

  useEffect(() => {
    if (!isSupabaseConfigured) return undefined
    let mounted = true
    queueMicrotask(() => { if (mounted) load() })
    const unsubscribe = subscribeToRegistrations(() => { if (mounted) load() })
    return () => { mounted = false; unsubscribe?.() }
  }, [load])

  return { rows, loading, error, reload: load, realtimeActive: isSupabaseConfigured }
}
