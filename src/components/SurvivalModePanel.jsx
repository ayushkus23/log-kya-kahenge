import { useEffect, useState } from 'react';

function SurvivalModePanel({
  isActive,
  onToggle,
  comebacks = [],
  checklist = [],
  checkedIds = [],
  onToggleTask,
}) {
  const [comebackIndex, setComebackIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setComebackIndex(0);
    setCopied(false);
  }, [comebacks]);

  const activeComeback =
    comebacks[comebackIndex % Math.max(1, comebacks.length)] || {
      strategy: 'Grey Rock',
      text: '“Sab bhagwaan ki daya se chal raha hai ji.”',
    };

  const handleNextComeback = () => {
    if (comebacks.length <= 1) return;
    setComebackIndex((prev) => (prev + 1) % comebacks.length);
    setCopied(false);
  };

  const handleCopyComeback = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(activeComeback.text);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <section
      className={`survival-panel ${isActive ? 'survival-panel--active' : ''}`}
      aria-label="Survival Mode"
    >
      <div className="survival-panel__top">
        <div>
          <span className="sticker sticker--red sticker--pill">
            {isActive ? 'SURVIVAL MODE: ON' : 'EMERGENCY BACHAO'}
          </span>
          <h2 className="survival-panel__title">
            {isActive
              ? 'Survival Mode Chalu! Context-Specific Comebacks Ready'
              : 'Khaandaan Se Bachna Hai? Survival Mode On Karo!'}
          </h2>
          <p className="survival-panel__subtitle">
            {isActive
              ? 'Apni situation ke hisaab se smart comeback chuno aur damage control ticks se risk score kam karo.'
              : 'Is exact situation ke liye tailored comeback lines aur damage-control steps unlock karo.'}
          </p>
        </div>

        <button
          type="button"
          className={`btn-survival ${isActive ? 'btn-survival--on' : ''}`}
          onClick={onToggle}
          aria-pressed={isActive}
        >
          {isActive ? 'Survival Mode Band Karo' : 'ACTIVATE SURVIVAL MODE'}
        </button>
      </div>

      {isActive && (
        <div className="survival-panel__content">
          {/* Interactive Damage-Control Checklist */}
          <div className="survival-box">
            <h3 className="survival-box__heading">
              1. Damage Control Checklist
            </h3>

            <ul className="survival-checklist">
              {checklist.map((item) => {
                const checked = checkedIds.includes(item.id);
                return (
                  <li key={item.id}>
                    <label
                      className={`survival-task ${
                        checked ? 'survival-task--checked' : ''
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onToggleTask(item.id)}
                      />
                      <span className="survival-task__text">{item.label}</span>
                      <span className="survival-task__badge">
                        -{item.reduction}% Risk
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Context-Specific Comebacks */}
          <div className="survival-box survival-box--yellow">
            <div className="survival-box__head-row">
              <h3 className="survival-box__heading">
                2. Smart Comeback Options
              </h3>
              <span className="sticker sticker--black sticker--tag">
                {activeComeback.strategy}
              </span>
            </div>

            <blockquote className="survival-excuse">
              {activeComeback.text}
            </blockquote>

            <div className="survival-excuse__actions">
              <button
                type="button"
                className="btn-action btn-action--primary"
                onClick={handleNextComeback}
                disabled={comebacks.length <= 1}
              >
                Next Comeback ({(comebackIndex % Math.max(1, comebacks.length)) + 1}/{comebacks.length})
              </button>
              <button
                type="button"
                className="btn-action btn-action--secondary"
                onClick={handleCopyComeback}
              >
                {copied ? 'Copied! ✓' : 'Copy Comeback'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default SurvivalModePanel;
