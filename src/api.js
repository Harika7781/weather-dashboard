// Free Open-Meteo API, no API key needed.
export async function getWeather(city) {
  const placeRes = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?count=1&name=${encodeURIComponent(city)}`
  )
  if (!placeRes.ok) throw new Error('Could not search for the city.')
  const place = (await placeRes.json()).results?.[0]
  if (!place) throw new Error('City not found.')

  const res = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}` +
      '&current=temperature_2m,relative_humidity_2m,wind_speed_10m' +
      '&daily=temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=5'
  )
  if (!res.ok) throw new Error('Could not load the weather.')
  const data = await res.json()
  return { name: place.name, current: data.current, daily: data.daily }
}
