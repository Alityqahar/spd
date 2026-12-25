import { useCallback, useEffect, useState } from 'react'
import { fetchWeather } from '../services/weatherService'

export function useWeather() {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const reload = useCallback(async () => {
    setLoading(true); setError('')
    try { setWeather(await fetchWeather()) }
    catch (weatherError) { setError(weatherError.message || 'Data cuaca tidak tersedia.') }
    finally { setLoading(false) }
  }, [])
  useEffect(() => {
    let active = true
    fetchWeather().then((data) => { if (active) setWeather(data) }).catch((weatherError) => { if (active) setError(weatherError.message || 'Data cuaca tidak tersedia.') }).finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])
  return { weather, loading, error, reload }
}
