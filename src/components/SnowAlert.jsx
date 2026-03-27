import './SnowAlert.css'

function SnowAlert({ freshSnow = '6', totalSnow = '10', isPowderDay = true }) {
  return (
    <div className="snow-alert card">
      <div className="snow-alert__bg">
        <img src="/mountain-hero.png" alt="Mountain" className="snow-alert__img" />
        <div className="snow-alert__overlay" />
      </div>
      <div className="snow-alert__content">
        <span className="label snow-alert__label">CURRENT ALERT</span>
        <div className="snow-alert__amount">{freshSnow}<span className="snow-alert__unit">"</span></div>
        <p className="snow-alert__sub">FRESH SNOW / 24H</p>
        <div className="snow-alert__total-row">
          <span className="snow-alert__total-label">12 HOUR TOTAL</span>
          <div className="snow-alert__total-amount">{totalSnow}<span className="snow-alert__unit">"</span></div>
        </div>
        {isPowderDay && (
          <div className="snow-alert__badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
              <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
            </svg>
            POWDER DAY
          </div>
        )}
      </div>
    </div>
  )
}

export default SnowAlert
