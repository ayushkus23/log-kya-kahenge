import { useMemo, useState } from 'react';
import { generateVerdictReport } from '../utils/rishtedaarEngine.js';
import { MEME_CATEGORIES } from '../data/memesCatalog.js';
import SocialRiskMeter from '../components/SocialRiskMeter.jsx';
import WhatsAppMockup from '../components/WhatsAppMockup.jsx';
import RelativeVerdictCard from '../components/RelativeVerdictCard.jsx';
import MemeCard from '../components/MemeCard.jsx';
import SurvivalModePanel from '../components/SurvivalModePanel.jsx';

function VerdictPage({
  confession,
  selectedCategory = 'auto',
  caseNumber,
  onNewConfession,
  onEditConfession,
}) {
  const report = useMemo(
    () => generateVerdictReport(confession, selectedCategory),
    [confession, selectedCategory]
  );

  const [survivalActive, setSurvivalActive] = useState(false);
  const [checkedTaskIds, setCheckedTaskIds] = useState([]);
  const [memeFilter, setMemeFilter] = useState('featured');

  const riskReduction = report.survivalChecklist
    .filter((item) => checkedTaskIds.includes(item.id))
    .reduce((sum, item) => sum + item.reduction, 0);

  const effectiveScore = survivalActive
    ? Math.max(10, report.riskScore - riskReduction)
    : report.riskScore;

  const handleToggleTask = (taskId) => {
    setCheckedTaskIds((prev) =>
      prev.includes(taskId)
        ? prev.filter((id) => id !== taskId)
        : [...prev, taskId]
    );
  };

  const displayedMemes = useMemo(() => {
    if (memeFilter === 'featured') {
      return [report.featuredMeme];
    }
    if (memeFilter === 'matched') {
      return report.matchedMemes;
    }
    if (memeFilter === 'all') {
      return report.allMemes;
    }
    return report.allMemes.filter((meme) => meme.category === memeFilter);
  }, [memeFilter, report]);

  const relativeCountClass =
    report.verdicts.length === 2
      ? 'verdicts-grid--two'
      : report.verdicts.length === 4
        ? 'verdicts-grid--four'
        : 'verdicts-grid--three';

  return (
    <div className={`verdict-page ${survivalActive ? 'verdict-page--survival' : ''}`}>
      <div className="container">
        {/* 1. Situation Summary & Classification Banner */}
        <header className="verdict-hero">
          <div className="verdict-hero__meta">
            <span className="sticker sticker--red sticker--pill">
              MUQADMA {caseNumber} • FAISLA SUNAYA GAYA
            </span>
            <span className="sticker sticker--yellow sticker--tag">
              TOPIC: {report.situation.topic.toUpperCase()}
            </span>
          </div>

          <h1 className="verdict-hero__title">
            KHAANDAAN SUPREME COURT KA ANTIM FAISLA.
          </h1>

          <div className="situation-summary">
            <div className="situation-summary__badges">
              <span className="situation-pill">
                <strong>Type:</strong> {report.situation.situationType}
              </span>
              <span className="situation-pill">
                <strong>Emotion:</strong> {report.situation.emotionalContext}
              </span>
            </div>

            <p className="situation-summary__text">{report.situation.summary}</p>

            <div className="situation-summary__conflict">
              <strong>Asli Trigger / Main Conflict:</strong>{' '}
              <span>{report.situation.mainConflict}</span>
            </div>
          </div>
        </header>

        {/* 2. Social Risk Score + 4. Believable Family WhatsApp Conversation */}
        <div className="verdict-top-grid">
          <SocialRiskMeter
            baseScore={report.riskScore}
            currentScore={effectiveScore}
            tier={report.tier}
            factors={report.scoreFactors}
            metrics={report.metrics}
            survivalActive={survivalActive}
          />

          <WhatsAppMockup
            initialMessages={report.whatsappMessages}
            quickReplies={report.whatsappReplies}
            participants={report.verdicts.map((v) => v.name)}
          />
        </div>

        {/* 3. Intelligent Selection: 2–4 Relevant Relative Reactions */}
        <section className="verdicts-section" aria-label="Relevant relatives verdicts">
          <div className="section-divider">
            <span className="section-divider__text">
              Is Case Ke Liye {report.verdicts.length} Relevant Rishtedaar Activate Hue
            </span>
          </div>

          <p className="verdicts-selection-note">{report.selectionReason}</p>

          <div className={`verdicts-grid ${relativeCountClass}`}>
            {report.verdicts.map((verdict) => (
              <RelativeVerdictCard key={verdict.id} verdict={verdict} />
            ))}
          </div>
        </section>

        {/* 6. One Memorable Final Punchline */}
        <section className="final-punchline" aria-label="Final Court Punchline">
          <span className="sticker sticker--yellow sticker--tag">
            COURT KA ANTIM PUNCHLINE
          </span>
          <p className="final-punchline__text">{report.finalPunchline}</p>
        </section>

        {/* 7. Survival Mode with Context-Specific Comebacks */}
        <SurvivalModePanel
          isActive={survivalActive}
          onToggle={() => setSurvivalActive((prev) => !prev)}
          comebacks={report.survivalComebacks}
          checklist={report.survivalChecklist}
          checkedIds={checkedTaskIds}
          onToggleTask={handleToggleTask}
        />

        {/* 5. Relevant Real Meme Image + 6-Category Browser */}
        <section className="memes-section" aria-label="Family Reaction Memes">
          <div className="section-divider">
            <span className="section-divider__text">
              Khaandaan Meme Feed • Asli Reaction Templates
            </span>
          </div>

          <div className="meme-feed-bar">
            <div className="meme-feed-bar__info">
              <span className="sticker sticker--black sticker--tag">
                Matched Meme Category: {report.category.toUpperCase()}
              </span>
              <span className="meme-feed-bar__count">
                Showing {displayedMemes.length} meme
                {displayedMemes.length === 1 ? '' : 's'}
              </span>
            </div>

            <div
              className="meme-filter-tabs"
              role="group"
              aria-label="Filter memes by category"
            >
              <button
                type="button"
                className={`meme-filter-btn ${
                  memeFilter === 'featured' ? 'meme-filter-btn--active' : ''
                }`}
                onClick={() => setMemeFilter('featured')}
                aria-pressed={memeFilter === 'featured'}
              >
                Best Match (1)
              </button>

              <button
                type="button"
                className={`meme-filter-btn ${
                  memeFilter === 'matched' ? 'meme-filter-btn--active' : ''
                }`}
                onClick={() => setMemeFilter('matched')}
                aria-pressed={memeFilter === 'matched'}
              >
                Related ({report.matchedMemes.length})
              </button>

              <button
                type="button"
                className={`meme-filter-btn ${
                  memeFilter === 'all' ? 'meme-filter-btn--active' : ''
                }`}
                onClick={() => setMemeFilter('all')}
                aria-pressed={memeFilter === 'all'}
              >
                All ({report.allMemes.length})
              </button>

              {MEME_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`meme-filter-btn ${
                    memeFilter === cat.id ? 'meme-filter-btn--active' : ''
                  }`}
                  onClick={() => setMemeFilter(cat.id)}
                  aria-pressed={memeFilter === cat.id}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div
            className={`memes-grid ${
              displayedMemes.length === 1 ? 'memes-grid--single' : ''
            }`}
          >
            {displayedMemes.map((meme) => (
              <MemeCard key={meme.id} meme={meme} />
            ))}
          </div>
        </section>

        {/* Footer Actions */}
        <div className="verdict-actions">
          <button
            type="button"
            className="btn-action btn-action--primary"
            onClick={onNewConfession}
          >
            Ek Aur Kaand Submit Karo
          </button>
          <button
            type="button"
            className="btn-action btn-action--secondary"
            onClick={onEditConfession}
          >
            Pichli Kahani Edit Karo
          </button>
        </div>
      </div>
    </div>
  );
}

export default VerdictPage;
