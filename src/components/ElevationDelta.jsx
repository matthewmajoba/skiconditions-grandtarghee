import './ElevationDelta.css'

function ElevationDelta({ summitTemp = 18, baseTemp = 26 }) {
  return (
    <div className="elevation card">
      <span className="label">ELEVATION DELTA</span>
      <div className="elevation__content">
        <div className="elevation__point elevation__point--summit">
          <div className="elevation__point-header">
            <span className="label">SUMMIT</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 22l4-10 4 10" />
              <path d="M2 22l6-14 4 8" />
              <path d="M16 8l6 14" />
            </svg>
          </div>
          <div className="elevation__temp">{summitTemp}°F</div>
        </div>

        <div className="elevation__visual">
          <div className="elevation__line" />
          <div className="elevation__dot elevation__dot--summit" />
          <div className="elevation__dot elevation__dot--base" />
        </div>

        <div className="elevation__point elevation__point--base">
          <div className="elevation__point-header">
            <span className="label">BASE AREA</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 21h18" />
              <path d="M5 21V7l7-4 7 4v14" />
              <path d="M9 21v-6h6v6" />
            </svg>
          </div>
          <div className="elevation__temp">{baseTemp}°F</div>
        </div>
      </div>
    </div>
  )
}

export default ElevationDelta
