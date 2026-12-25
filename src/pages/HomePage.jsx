import { useEffect, useMemo, useRef, useState } from 'react';
import ComicSticker from '../components/ComicSticker.jsx';
import ConfessionForm from '../components/ConfessionForm.jsx';
import HighlightCard from '../components/HighlightCard.jsx';
import InstantResultCard from '../components/InstantResultCard.jsx';
import ShareMemeModal from '../components/ShareMemeModal.jsx';
import RishtedaarLogo from '../components/RishtedaarLogo.jsx';
import { HIGHLIGHTS } from '../data/courtContent.js';

const INLINE_LOADING_LINES = [
  'Rishtedaar soch rahe hain... 🤔',
  'Rishtedaar Sena mein charcha chal rahi hai... ☕',
];

function HomePage({
  caseNumber,
  resetKey,
  lastConfession,
  isAnalyzing,
  report,
  onSubmitConfession,
  onStartNew,
  onOpenFullReport,
}) {
  const focusRef = useRef(null);
  const [loadingMsgIdx, setLoadingMsgIdx] = useState(0);
  const [shareOpen, setShareOpen] = useState(false);
  const [shareSelection, setShareSelection] = useState(null);

  useEffect(() => {
    if (!isAnalyzing) {
      setLoadingMsgIdx(0);
      return undefined;
    }
    const timer = setInterval(() => {
      setLoadingMsgIdx((prev) => (prev + 1) % INLINE_LOADING_LINES.length);
    }, 520);
    return () => clearInterval(timer);
  }, [isAnalyzing]);

  useEffect(() => {
    if (!isAnalyzing && !report) return;
    const frameId = requestAnimationFrame(() => {
      focusRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
    return () => cancelAnimationFrame(frameId);
  }, [isAnalyzing, report]);

  const shareOptions = useMemo(() => {
    if (!report) return [];
    const combined = [...report.heroReplies];
    for (const v of report.verdicts) {
      if (
        !combined.some(
          (item) => item.speaker === v.name && item.text === v.dialogue
        )
      ) {
        combined.push({
          speaker: v.name,
          angle: v.badge,
          text: v.dialogue,
        });
      }
    }
    return combined;
  }, [report]);

  const handleOpenShare = (selectedReply) => {
    setShareSelection(selectedReply);
    setShareOpen(true);
  };

  const showResultStage = isAnalyzing || Boolean(report);

  return (
    <div className="home">
      <div className="container">
        {/* Iconic Hero (tucked cleanly when viewing focused result) */}
        {!showResultStage && (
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

            <div className="hero__sub-stickers">
              <ComicSticker variant="yellow" shape="tag" tilt={-3}>
                100% JUDGY
              </ComicSticker>
              <ComicSticker variant="orange" shape="pill" tilt={2}>
                CHAI READY HAI
              </ComicSticker>
            </div>
          </section>
        )}

        {/* Main Confession Form OR Focused Single Result Card */}
        <section
          className="confession-section"
          aria-label="Apna kaand submit karo"
        >
          {!showResultStage ? (
            <>
              <ConfessionForm
                key={resetKey}
                caseNumber={caseNumber}
                initialValue={lastConfession}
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
            </>
          ) : (
            <div
              ref={focusRef}
              className="focus-stage focus-stage--result"
              aria-live="polite"
            >
              <div className="collapsed-input">
                <div className="collapsed-input__text-wrap">
                  <span className="collapsed-input__label">TUMNE KAHA:</span>
                  <p className="collapsed-input__quote">
                    &ldquo;{lastConfession}&rdquo;
                  </p>
                </div>
                <button
                  type="button"
                  className="collapsed-input__edit"
                  onClick={() => onStartNew(false)}
                >
                  Edit / Naya Likho
                </button>
              </div>

              {isAnalyzing && (
                <div className="inline-loader">
                  <RishtedaarLogo
                    variant="mini"
                    className="inline-loader__mascot"
                  />
                  <div className="inline-loader__content">
                    <p className="inline-loader__text">
                      {INLINE_LOADING_LINES[loadingMsgIdx]}
                    </p>
                    <div className="inline-loader__bar" aria-hidden="true">
                      <span className="inline-loader__fill" />
                    </div>
                  </div>
                </div>
              )}

              {!isAnalyzing && report && (
                <InstantResultCard
                  confession={lastConfession}
                  report={report}
                  onShareMeme={handleOpenShare}
                  onOpenFullReport={onOpenFullReport}
                  onNewConfession={() => onStartNew(true)}
                />
              )}
            </div>
          )}
        </section>

        {/* Three funny highlights (keeps homepage vibrant & balanced) */}
        {!showResultStage && (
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
        )}
      </div>

      {report && (
        <ShareMemeModal
          isOpen={shareOpen}
          onClose={() => setShareOpen(false)}
          userSituation={lastConfession}
          riskScore={report.riskScore}
          options={shareOptions}
          initialSelection={shareSelection}
        />
      )}
    </div>
  );
}

export default HomePage;
