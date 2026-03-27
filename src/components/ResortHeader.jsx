import './ResortHeader.css'

function ResortHeader({ name = 'Grand Targhee', updatedAgo = '2M AGO' }) {
  return (
    <header className="resort-header">
      <div className="resort-header__left">
        <svg className="resort-header__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 22h20L12 2z" />
          <path d="M7 14l5-6 5 6" />
        </svg>
        <h1 className="resort-header__name">{name}</h1>
        <span className="resort-header__updated">UPDATED {updatedAgo}</span>
      </div>
      <button className="resort-header__refresh" aria-label="Refresh">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 2v6h-6" />
          <path d="M3 12a9 9 0 0 1 15-6.7L21 8" />
          <path d="M3 22v-6h6" />
          <path d="M21 12a9 9 0 0 1-15 6.7L3 16" />
        </svg>
      </button>
    </header>
  )
}

export default ResortHeader
