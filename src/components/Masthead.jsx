import RishtedaarLogo from './RishtedaarLogo.jsx';

function Masthead({ onLogoClick, historyCount = 0, onOpenHistory }) {
  return (
    <header className="masthead masthead--minimal">
      <div className="container masthead__minimal-inner">
        <button
          type="button"
          className="masthead__brand masthead__brand--row"
          onClick={onLogoClick}
          aria-label="LOG KYA KAHENGE? Home pe wapas jaao"
        >
          <RishtedaarLogo variant="header" />
          <span className="masthead__brand-text">
            <span className="masthead__logo">
              LOG KYA KAHENGE<span className="masthead__logo-q">?</span>
            </span>
            <span className="masthead__sub">The Rishtedaar Engine</span>
          </span>
        </button>

        <button
          type="button"
          className="btn-history"
          onClick={onOpenHistory}
          aria-label={`Past replies history (${historyCount})`}
        >
          History{historyCount > 0 ? ` (${historyCount})` : ''}
        </button>
      </div>
    </header>
  );
}

export default Masthead;
