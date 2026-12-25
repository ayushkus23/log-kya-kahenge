import { useState } from 'react';

function RelativeVerdictCard({ verdict }) {
  const [reacted, setReacted] = useState(false);

  return (
    <article className="verdict-card">
      <div className="verdict-card__top">
        <div className="verdict-card__person">
          <span
            className={`verdict-card__avatar log-item__avatar--${verdict.tone}`}
            aria-hidden="true"
          >
            {verdict.initials}
          </span>
          <div>
            <h3 className="verdict-card__name">{verdict.name}</h3>
            <p className="verdict-card__role">{verdict.role}</p>
          </div>
        </div>

        <span className={`sticker sticker--${verdict.tone} sticker--tag`}>
          {verdict.badge}
        </span>
      </div>

      <blockquote className="verdict-card__quote">{verdict.dialogue}</blockquote>

      <div className="verdict-card__footer">
        <span className="verdict-card__tag">{verdict.tag}</span>

        <button
          type="button"
          className={`verdict-card__react ${
            reacted ? 'verdict-card__react--active' : ''
          }`}
          onClick={() => setReacted((prev) => !prev)}
          aria-pressed={reacted}
        >
          {reacted ? 'Dil Pe Lag Gayi 💀' : 'Seh Lenge Thoda 😅'}
        </button>
      </div>
    </article>
  );
}

export default RelativeVerdictCard;
