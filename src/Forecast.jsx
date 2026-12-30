export default function Forecast({ daily }) {
  return (
    <ul className="forecast">
      {daily.time.map((date, i) => (
        <li key={date} className="card">
          <strong>{new Date(date).toLocaleDateString('en-IN', { weekday: 'short', timeZone: 'UTC' })}</strong>
          <span>High {daily.temperature_2m_max[i]}°</span>
          <span>Low {daily.temperature_2m_min[i]}°</span>
        </li>
      ))}
    </ul>
  )
}
