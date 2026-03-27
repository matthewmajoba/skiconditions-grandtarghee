import './VillageMap.css'

function VillageMap() {
  return (
    <div className="village-map card">
      <div className="village-map__header">
        <span className="village-map__title">VILLAGE MAP</span>
        <button className="village-map__expand" aria-label="Expand map">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 3h6v6" />
            <path d="M9 21H3v-6" />
            <path d="M21 3l-7 7" />
            <path d="M3 21l7-7" />
          </svg>
        </button>
      </div>
      <div className="village-map__preview">
        <div className="village-map__placeholder">
          <div className="village-map__terrain" />
          <button className="village-map__live-btn">LIVE VIEW</button>
        </div>
      </div>
    </div>
  )
}

export default VillageMap
