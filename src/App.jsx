import { useEffect, useState } from 'react'
import { getWeather } from './api.js'
import SearchBar from './SearchBar.jsx'
import Forecast from './Forecast.jsx'

export default function App() {
  const [city, setCity] = useState('Guntur')
  const [weather, setWeather] = useState(null)
  const [error, setError] = useState('')

  // Runs on first load and whenever the city changes
  useEffect(() => {
    let ignore = false // skips results of an older search
    setError('')
    setWeather(null)
    getWeather(city)
      .then((data) => !ignore && setWeather(data))
      .catch((err) => !ignore && setError(err.message))
    return () => {
      ignore = true
    }
  }, [city])

  return (
    <main>
      <h1>Weather Dashboard</h1>
      <SearchBar onSearch={setCity} />
      {error && <p role="alert">{error}</p>}
      {!error && !weather && <p>Loading...</p>}
      {weather && (
        <>
          <section className="card">
            <h2>{weather.name}</h2>
            <p className="temp">{weather.current.temperature_2m} °C</p>
            <p>Humidity: {weather.current.relative_humidity_2m}%</p>
            <p>Wind: {weather.current.wind_speed_10m} km/h</p>
          </section>
          <Forecast daily={weather.daily} />
        </>
      )}
    </main>
  )
}
