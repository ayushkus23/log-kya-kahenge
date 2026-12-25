function SocialRiskMeter({
  baseScore,
  currentScore,
  tier,
  factors = [],
  metrics,
  survivalActive,
}) {
  const reduction = Math.max(0, baseScore - currentScore);
  const meterColor =
    currentScore >= 80 ? 'red' : currentScore >= 55 ? 'orange' : 'yellow';

  return (
    <section
      className={`risk-card ${survivalActive ? 'risk-card--survival' : ''}`}
      aria-label="Social Risk Score"
    >
      <div className="risk-card__header">
        <span className="risk-card__kicker">LOGICAL IZZAT-O-METER</span>
        <span className={`sticker sticker--${meterColor} sticker--tag`}>
          {tier.badge}
        </span>
      </div>

      <h2 className="risk-card__title">Social Risk Score</h2>

      <div className="risk-meter">
        <div className="risk-meter__score-row">
          <div className="risk-meter__score">
            <span className="risk-meter__number">{currentScore}</span>
            <span className="risk-meter__max">/100</span>
          </div>

          {reduction > 0 && (
            <span className="risk-meter__saved">
              -{reduction}% Damage Controlled!
            </span>
          )}
        </div>

        <div
          className="risk-meter__track"
          role="progressbar"
          aria-valuenow={currentScore}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Social risk score meter"
        >
          <div
            className={`risk-meter__fill risk-meter__fill--${meterColor}`}
            style={{ width: `${currentScore}%` }}
          />
        </div>

        <div className="risk-meter__scale" aria-hidden="true">
          <span>0 • Chill Zone</span>
          <span>50 • Taane Start</span>
          <span>100 • Khaandaan Alert</span>
        </div>
      </div>

      <div className="risk-card__verdict-box">
        <strong className="risk-card__tier-label">{tier.label}:</strong>{' '}
        <span>{tier.summary}</span>
      </div>

      {factors.length > 0 && (
        <div className="risk-factors" aria-label="Score logic breakdown">
          {factors.map((factor) => {
            const pct = Math.round((factor.points / factor.max) * 100);
            return (
              <div className="risk-factor" key={factor.id}>
                <div className="risk-factor__row">
                  <span className="risk-factor__label">{factor.label}</span>
                  <span className="risk-factor__pts">
                    {factor.points}/{factor.max}
                  </span>
                </div>
                <div className="risk-factor__bar">
                  <div
                    className="risk-factor__fill"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="risk-metrics">
        {metrics.map((metric) => (
          <div className="risk-metric" key={metric.label}>
            <span className="risk-metric__label">{metric.label}</span>
            <span className="risk-metric__value">{metric.value}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default SocialRiskMeter;
