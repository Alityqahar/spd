const weatherCodes = { 0: 'Cerah', 1: 'Cerah berawan', 2: 'Berawan sebagian', 3: 'Mendung', 45: 'Berkabut', 48: 'Berkabut', 51: 'Gerimis ringan', 53: 'Gerimis', 55: 'Gerimis lebat', 61: 'Hujan ringan', 63: 'Hujan', 65: 'Hujan lebat', 80: 'Hujan lokal', 81: 'Hujan lokal', 82: 'Hujan lebat', 95: 'Badai petir' }

export async function fetchWeather() {
  const backendResponse = await fetch('/api/weather').catch(() => null)
  if (backendResponse?.ok) return normalizeWeather(await backendResponse.json())
  const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=-6.2088&longitude=106.8456&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=Asia%2FJakarta')
  if (!response.ok) throw new Error('Data cuaca tidak tersedia.')
  return normalizeWeather(await response.json())
}

function normalizeWeather(data) {
  const current = data.current || data
  return { temperature: Math.round(current.temperature_2m ?? current.temperature), apparentTemperature: Math.round(current.apparent_temperature ?? current.temperature), humidity: current.relative_humidity_2m ?? current.humidity, wind: Math.round(current.wind_speed_10m ?? current.wind), condition: weatherCodes[current.weather_code] || current.condition || 'Kondisi terkini', updated: new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit' }).format(new Date()) }
}
