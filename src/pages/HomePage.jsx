import { useEffect, useMemo, useRef, useState } from 'react';
import ConfessionForm from '../components/ConfessionForm.jsx';
import InstantResultCard from '../components/InstantResultCard.jsx';
import ShareMemeModal from '../components/ShareMemeModal.jsx';
import RishtedaarLogo from '../components/RishtedaarLogo.jsx';

const INLINE_LOADING_LINES = [
  'Rishtedaar soch rahe hain... 🤔',
  'Rishtedaar Sena mein charcha chal rahi hai... ☕',
];

function HomePage({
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

  // Smoothly keep active loader / result card centered in viewport
  useEffect(() => {
    if (!isAnalyzing && !report) return;
    const frameId = requestAnimationFrame(() => {
      focusRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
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
    <div className="home home--minimal">
      <div className="container container--narrow">
        {/* STATE A: Input Focus (before submitting) */}
        {!showResultStage && (
          <section className="focus-stage" aria-label="Apni situation likho">
            <div className="minimal-hero">
              <h1 className="minimal-hero__title">
                WELCOME TO THE FAMILY COURT.
              </h1>
              <p className="minimal-hero__sub">
                Teri life. Unke taane. Zero shanti.
              </p>
            </div>

            <ConfessionForm
              key={resetKey}
              initialValue={lastConfession}
              onSubmit={onSubmitConfession}
            />
          </section>
        )}

        {/* STATE B / C: Collapsed Input Bar + ONLY the Single Latest Result */}
        {showResultStage && (
          <section
            ref={focusRef}
            className="focus-stage focus-stage--result"
            aria-live="polite"
            aria-label="Rishtedaar Sena Result"
          >
            {/* Collapsed 1-line input summary bar */}
            <div className="collapsed-input">
              <div className="collapsed-input__text-wrap">
                <span className="collapsed-input__label">TUMNE KAHA:</span>
                <p className="collapsed-input__quote">&ldquo;{lastConfession}&rdquo;</p>
              </div>
              <button
                type="button"
                className="collapsed-input__edit"
                onClick={onStartNew}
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
