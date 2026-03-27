import './LiveConditions.css'

function LiveConditions({
  temp = 24,
  condition = 'Mostly Cloudy',
  wind = { speed: 15, unit: 'MPH', direction: 'NW' },
  visibility = 'GOOD',
  humidity = 78
}) {
  return (
    <div className="live-conditions card">
      <div className="live-conditions__header">
        <div>
          <span className="label">LIVE CONDITIONS</span>
          <div className="live-conditions__temp">{temp}°F</div>
          <p className="live-conditions__condition">{condition}</p>
        </div>
        <div className="live-conditions__weather-icon">
          <svg viewBox="0 0 64 64" fill="none">
            <circle cx="28" cy="28" r="12" fill="#f59e42" opacity="0.9" />
            <path d="M44 38a12 12 0 0 0-23.4-2A10 10 0 1 0 12 46h32a8 8 0 1 0 0-16z" fill="#94a3b8" opacity="0.7" />
          </svg>
        </div>
      </div>
      <div className="live-conditions__stats">
        <div className="live-conditions__stat">
          <span className="label">WIND</span>
          <div className="live-conditions__stat-value">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14" strokeLinecap="round">
              <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" />
            </svg>
            {wind.speed} <span className="text-muted">{wind.unit} {wind.direction}</span>
          </div>
        </div>
        <div className="live-conditions__stat">
          <span className="label">VISIBILITY</span>
          <div className="live-conditions__stat-value">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14" strokeLinecap="round">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            {visibility}
          </div>
        </div>
        <div className="live-conditions__stat live-conditions__stat--full">
          <span className="label">HUMIDITY</span>
          <div className="live-conditions__stat-value">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14" strokeLinecap="round">
              <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
            </svg>
            {humidity}%
          </div>
        </div>
      </div>
    </div>
  )
}

export default LiveConditions
