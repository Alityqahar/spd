import { Cloud, CloudRain, Wind } from 'lucide-react'
import { useWeather } from '../../hooks/useWeather'

export function WeatherWidget() {
  const { weather, loading, error, reload } = useWeather()
  return <div className="weather-widget"><div className="weather-top"><div><span className="weather-label"><Cloud size={14} /> Cuaca Jakarta</span><small>Data terkini · Open-Meteo</small></div><span className="live-dot"><i /> LIVE</span></div>{loading ? <div className="weather-loading"><span className="spinner" /> Mengambil data cuaca...</div> : error ? <div className="weather-error">{error} <button onClick={reload}>Coba lagi</button></div> : <><div className="weather-main"><span className="weather-icon"><CloudRain size={33} /></span><strong>{weather.temperature}°</strong><div><b>{weather.condition}</b><small>Terasa seperti {weather.apparentTemperature}°</small></div></div><div className="weather-details"><span><Wind size={15} /> {weather.wind} km/j</span><span><span className="droplet-icon">◈</span> {weather.humidity}%</span><span className="weather-updated">Diperbarui {weather.updated}</span></div></>}</div>
}
