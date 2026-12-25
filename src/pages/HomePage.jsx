import ComicSticker from '../components/ComicSticker.jsx';
import ConfessionForm from '../components/ConfessionForm.jsx';
import HighlightCard from '../components/HighlightCard.jsx';
import CastStrip from '../components/CastStrip.jsx';
import { HIGHLIGHTS } from '../data/courtContent.js';

function HomePage({
  caseNumber,
  lastConfession,
  lastCategory,
  onSubmitConfession,
}) {
  return (
    <div className="home">
      <div className="container">
        {/* Hero section */}
        <section className="hero" aria-labelledby="hero-heading">
          <ComicSticker
            variant="yellow"
            shape="tag"
            tilt={-9}
            className="hero__sticker-left"
          >
            100% JUDGY
          </ComicSticker>

          <ComicSticker shape="starburst" className="hero__sticker-right">
            FULL
            <br />
            CHAI
          </ComicSticker>

          <div className="hero__alert">
            <span className="hero__alert-dot" aria-hidden="true" />
            <span>KHAANDAAN ALERT!</span>
          </div>

          <h1 className="hero__title" id="hero-heading">
            WELCOME TO THE
            <br />
            <span className="hero__highlight">
              FAMILY COURT<span className="hero__period">.</span>
            </span>
          </h1>

          <div className="hero__subtitle-wrap">
            <p className="hero__subtitle">
              Teri life. Unke taane. Zero shanti.
            </p>
          </div>

          {/* Compact mobile-only stickers */}
          <div className="hero__sub-stickers">
            <ComicSticker variant="yellow" shape="tag" tilt={-3}>
              100% JUDGY
            </ComicSticker>
            <ComicSticker variant="orange" shape="pill" tilt={2}>
              CHAI READY HAI
            </ComicSticker>
          </div>
        </section>

        {/* Main confession input box */}
        <section
          className="confession-section"
          aria-label="Apna kaand submit karo"
        >
          <ConfessionForm
            initialValue={lastConfession}
            initialCategory={lastCategory}
            caseNumber={caseNumber}
            onSubmit={onSubmitConfession}
          />

          <ComicSticker
            variant="black"
            shape="tag"
            tilt={7}
            className="confession-side-sticker"
          >
            BINA MAANGE GYAAN • EST. 1995
          </ComicSticker>
        </section>

        {/* Three funny Hinglish highlights */}
        <section className="highlights" aria-label="Adalat ki khaas baatein">
          <div className="section-divider">
            <span className="section-divider__text">
              Sarkari Guarantee • No Refund, No Peace
            </span>
          </div>

          <div className="highlights__grid">
            {HIGHLIGHTS.map((item) => (
              <HighlightCard
                key={item.id}
                badge={item.badge}
                badgeShape={item.badgeShape}
                kicker={item.kicker}
                title={item.title}
                description={item.description}
                tone={item.tone}
              />
            ))}
          </div>
        </section>

        {/* Interactive 6-character lineup */}
        <CastStrip />
      </div>
    </div>
  );
}

export default HomePage;
