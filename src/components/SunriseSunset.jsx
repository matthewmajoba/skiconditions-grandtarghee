import './SunriseSunset.css'

function SunriseSunset({ sunrise = '7:14 AM', sunset = '5:42 PM' }) {
  return (
    <div className="sun-times card">
      <div className="sun-times__item">
        <svg className="sun-times__icon sun-times__icon--rise" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 18a5 5 0 0 0-10 0" />
          <line x1="12" y1="9" x2="12" y2="2" />
          <line x1="4.22" y1="10.22" x2="5.64" y2="11.64" />
          <line x1="1" y1="18" x2="3" y2="18" />
          <line x1="21" y1="18" x2="23" y2="18" />
          <line x1="18.36" y1="11.64" x2="19.78" y2="10.22" />
          <polyline points="8 2 12 6 16 2" />
        </svg>
        <div className="sun-times__label">SUNRISE</div>
        <div className="sun-times__time">{sunrise}</div>
      </div>
      <div className="sun-times__divider" />
      <div className="sun-times__item">
        <svg className="sun-times__icon sun-times__icon--set" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 18a5 5 0 0 0-10 0" />
          <line x1="12" y1="2" x2="12" y2="9" />
          <line x1="4.22" y1="10.22" x2="5.64" y2="11.64" />
          <line x1="1" y1="18" x2="3" y2="18" />
          <line x1="21" y1="18" x2="23" y2="18" />
          <line x1="18.36" y1="11.64" x2="19.78" y2="10.22" />
          <polyline points="8 6 12 2 16 6" />
        </svg>
        <div className="sun-times__label">SUNSET</div>
        <div className="sun-times__time">{sunset}</div>
      </div>
    </div>
  )
}

export default SunriseSunset
