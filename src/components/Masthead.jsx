import { TICKER_ITEMS } from '../data/courtContent.js';
import RishtedaarLogo from './RishtedaarLogo.jsx';

function Masthead({ onLogoClick, historyCount = 0, onOpenHistory }) {
  const todayLabel = new Intl.DateTimeFormat('en-IN', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date());

  return (
    <header className="masthead">
      {/* Top newspaper edition strip + compact History button */}
      <div className="masthead__meta">
        <div className="container masthead__meta-inner">
          <span className="masthead__meta-left">ANK 01 • {todayLabel}</span>
          <span className="masthead__meta-center">
            RISHTEDAAR SENA PATRIKA • SABKI KHABAR, ZERO SHANTI
          </span>
          <button
            type="button"
            className="masthead__history-btn"
            onClick={onOpenHistory}
            aria-label={`Purane faisle history (${historyCount})`}
          >
            History ({historyCount})
          </button>
        </div>
      </div>

      {/* Main masthead banner with Uncle mascot */}
      <div className="masthead__banner">
        <div className="container masthead__banner-inner">
          <div className="masthead__stat" aria-hidden="true">
            <span className="masthead__stat-label">Gossip Index</span>
            <span className="masthead__stat-value masthead__stat-value--red">
              BAHUT TEZ
            </span>
          </div>

          <button
            type="button"
            className="masthead__brand"
            onClick={onLogoClick}
            aria-label="LOG KYA KAHENGE? Home pe wapas jaao"
          >
            <span className="masthead__title-row">
              <RishtedaarLogo variant="header" />
              <span className="masthead__logo">
                LOG KYA KAHENGE<span className="masthead__logo-q">?</span>
              </span>
            </span>
            <span className="masthead__tagline">The Rishtedaar Engine</span>
          </button>

          <div className="masthead__stat" aria-hidden="true">
            <span className="masthead__stat-label">Chai Level</span>
            <span className="masthead__stat-value masthead__stat-value--orange">
              UBALTA HUA
            </span>
          </div>
        </div>
      </div>

      {/* Infinite scrolling Hinglish breaking news ticker */}
      <div className="ticker" role="region" aria-label="Taza parivaar khabar">
        <div className="ticker__badge">
          <span className="ticker__dot" aria-hidden="true" />
          <span>TAZA KHABAR</span>
        </div>

        <div className="ticker__viewport">
          <div className="ticker__track">
            <div className="ticker__group">
              {TICKER_ITEMS.map((item) => (
                <span className="ticker__item" key={item}>
                  <span>{item}</span>
                  <span className="ticker__sep" aria-hidden="true" />
                </span>
              ))}
            </div>
            <div className="ticker__group" aria-hidden="true">
              {TICKER_ITEMS.map((item) => (
                <span className="ticker__item" key={`dup-${item}`}>
                  <span>{item}</span>
                  <span className="ticker__sep" />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Masthead;
