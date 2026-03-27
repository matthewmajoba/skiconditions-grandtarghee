import './StatCard.css'

const icons = {
  lifts: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 20L20 4" />
      <circle cx="7" cy="7" r="2" />
      <path d="M7 9v5l-3 3" />
      <path d="M7 14h3" />
      <circle cx="17" cy="17" r="2" />
      <path d="M17 19v-5l3-3" />
      <path d="M17 14h-3" />
    </svg>
  ),
  trails: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="5" r="2" />
      <path d="M7 21l3-9 2 3 2-3 3 9" />
      <path d="M12 10v1" />
    </svg>
  ),
  depth: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2v20" />
      <path d="M2 12h4" />
      <path d="M18 12h4" />
      <path d="M4 6h2" />
      <path d="M18 6h2" />
      <path d="M4 18h2" />
      <path d="M18 18h2" />
    </svg>
  )
}

function StatCard({ icon = 'lifts', label = 'LIFTS OPEN', value, total, unit = '' }) {
  return (
    <div className="stat-card card">
      <div className="stat-card__icon">
        {icons[icon]}
      </div>
      <div className="stat-card__info">
        <span className="label">{label}</span>
        <div className="stat-card__value">
          {total ? (
            <>
              <span className="stat-card__highlight">{value}</span>
              <span className="stat-card__separator">/</span>
              <span>{total}</span>
            </>
          ) : (
            <>
              <span className="stat-card__highlight">{value}</span>
              {unit && <span className="stat-card__unit">{unit}</span>}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default StatCard
