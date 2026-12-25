import { useEffect, useState } from 'react';
import { INVESTIGATION_STEPS } from '../data/courtContent.js';

const TOTAL_STEPS = INVESTIGATION_STEPS.length;
const TOTAL_DURATION_MS = 6600;
const TICK_MS = 110;
const INCREMENT_PER_TICK = (100 / TOTAL_DURATION_MS) * TICK_MS;

function InvestigationScreen({
  confession,
  caseNumber,
  onBackHome,
  onEditConfession,
  onComplete,
}) {
  const [progress, setProgress] = useState(0);
  const [runCount, setRunCount] = useState(0);

  useEffect(() => {
    const timerId = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(100, prev + INCREMENT_PER_TICK);
        if (next >= 100) {
          clearInterval(timerId);
        }
        return next;
      });
    }, TICK_MS);

    return () => clearInterval(timerId);
  }, [runCount]);

  const roundedProgress = Math.round(progress);
  const isComplete = roundedProgress >= 100;

  // Auto-open the Verdict page shortly after evidence collection seals
  useEffect(() => {
    if (!isComplete) return undefined;
    const transitionTimer = setTimeout(() => {
      onComplete();
    }, 1000);
    return () => clearTimeout(transitionTimer);
  }, [isComplete, onComplete]);

  const activeStepIndex = isComplete
    ? TOTAL_STEPS - 1
    : Math.min(TOTAL_STEPS - 1, Math.floor((progress / 100) * TOTAL_STEPS));

  const currentStep = INVESTIGATION_STEPS[activeStepIndex];

  const handleReplay = () => {
    setProgress(0);
    setRunCount((count) => count + 1);
  };

  return (
    <section
      className="investigation"
      aria-live="polite"
      aria-label="Khaandaan Investigation"
    >
      <div className="container">
        <div className="investigation__shell">
          <div className="investigation__banner">
            <span className="investigation__banner-left">
              <span
                className={`investigation__live-pip ${
                  isComplete ? 'investigation__live-pip--done' : ''
                }`}
                aria-hidden="true"
              />
              <span>
                {isComplete
                  ? 'Saboot Seal Ho Gaye • Faisla Aa Raha Hai!'
                  : 'Urgent Dispatch — Ghar Se Bahar Mat Nikalna'}
              </span>
            </span>
            <span className="investigation__case-id">
              MUQADMA NO. {caseNumber}
            </span>
          </div>

          <div
            className={`hazard-strip ${isComplete ? 'hazard-strip--paused' : ''}`}
            aria-hidden="true"
          />

          <div className="investigation__body">
            <div className="investigation__stage">
              <div
                className={`radar ${isComplete ? 'radar--complete' : ''}`}
                aria-hidden="true"
              >
                <span className="radar__ring radar__ring--outer" />
                <span className="radar__ring radar__ring--inner" />
                <span className="radar__axis-h" />
                <span className="radar__axis-v" />

                {!isComplete && (
                  <>
                    <span className="radar__ping" />
                    <span className="radar__sweep" />
                    <span className="radar__blip radar__blip--1" />
                    <span className="radar__blip radar__blip--2" />
                    <span className="radar__blip radar__blip--3" />
                  </>
                )}

                <span
                  className={`radar__center ${
                    isComplete ? 'radar__center--sealed' : ''
                  }`}
                >
                  {isComplete ? 'SEALED' : 'LKK'}
                </span>
              </div>

              <span className="investigation__kicker">
                {isComplete
                  ? 'Faisla Taiyaar Hai • Opening Verdict...'
                  : `Step ${activeStepIndex + 1} of ${TOTAL_STEPS} • Jaanch Chalu`}
              </span>

              <div className="investigation__message-box">
                <h1
                  key={isComplete ? 'done' : activeStepIndex}
                  className="investigation__headline"
                >
                  {isComplete
                    ? 'Saboot Pakke Hain. Faisla Suno!'
                    : currentStep.message}
                </h1>
                <p className="investigation__submessage">
                  {isComplete
                    ? 'Chai thandi ho usse pehle poori report dekh lo.'
                    : currentStep.submessage}
                </p>
              </div>
            </div>

            <div className="progress-wrap">
              <div className="progress-meta">
                <span>
                  {isComplete
                    ? 'Rishtedaar Bench Ready'
                    : 'Screenshots Aur Taane Ikhatta Ho Rahe Hain'}
                </span>
                <span className="progress-percent">{roundedProgress}%</span>
              </div>

              <div
                className="progress-track"
                role="progressbar"
                aria-valuenow={roundedProgress}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Investigation progress"
              >
                <div
                  className={`progress-fill ${
                    isComplete ? 'progress-fill--complete' : ''
                  }`}
                  style={{ width: `${Math.max(4, roundedProgress)}%` }}
                />
              </div>
            </div>

            <div className="investigation__grid">
              <aside className="exhibit-card" aria-label="Submitted kaand">
                <div className="paper-tape" aria-hidden="true" />

                <div className="exhibit-card__meta">
                  <span>EXHIBIT A (PAKKA SABOOT)</span>
                  <span>Aaj Darj Hua</span>
                </div>

                <p className="exhibit-card__quote">&ldquo;{confession}&rdquo;</p>

                <div className="exhibit-card__stamp">
                  <span
                    className={`sticker sticker--stamp exhibit-card__stamp-inner ${
                      isComplete ? 'exhibit-card__stamp-inner--slam' : ''
                    }`}
                  >
                    {isComplete ? 'FILE SEALED' : 'SHAK KE GHERE MEIN'}
                  </span>
                </div>
              </aside>

              <div className="log-panel">
                <div className="log-panel__header">
                  <span>Parivaar Activity Log</span>
                  <span>
                    {isComplete
                      ? `${TOTAL_STEPS}/${TOTAL_STEPS} Ready`
                      : `${activeStepIndex + 1}/${TOTAL_STEPS} Active`}
                  </span>
                </div>

                <ul className="log-panel__list">
                  {INVESTIGATION_STEPS.map((step, index) => {
                    const isDone = isComplete || index < activeStepIndex;
                    const isActive = !isComplete && index === activeStepIndex;
                    const statusLabel = isDone
                      ? 'DONE'
                      : isActive
                        ? step.activeStatus
                        : 'WAIT';
                    const statusClass = isDone
                      ? 'log-item__status--done'
                      : isActive
                        ? 'log-item__status--active'
                        : 'log-item__status--waiting';

                    return (
                      <li
                        key={step.relative}
                        className={`log-item ${
                          !isDone && !isActive ? 'log-item--pending' : ''
                        }`}
                      >
                        <span
                          className={`log-item__avatar log-item__avatar--${step.tone}`}
                          aria-hidden="true"
                        >
                          {step.initials}
                        </span>

                        <div>
                          <div className="log-item__name">{step.relative}</div>
                          <div className="log-item__action">{step.action}</div>
                        </div>

                        <span className={`log-item__status ${statusClass}`}>
                          {statusLabel}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            <div className="investigation__actions">
              {isComplete ? (
                <>
                  <button
                    type="button"
                    className="btn-action btn-action--primary"
                    onClick={onComplete}
                  >
                    Faisla Dekho!
                  </button>
                  <button
                    type="button"
                    className="btn-action btn-action--secondary"
                    onClick={handleReplay}
                  >
                    Dobara Jaanch Karo
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    className="btn-action btn-action--subtle"
                    onClick={onEditConfession || onBackHome}
                  >
                    Ruko, Kahani Badalni Hai
                  </button>
                  <button
                    type="button"
                    className="btn-action btn-action--subtle"
                    onClick={onComplete}
                  >
                    Seedha Faisla Dekho →
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default InvestigationScreen;
