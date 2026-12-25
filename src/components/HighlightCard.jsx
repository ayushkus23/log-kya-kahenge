function HighlightCard({ badge, badgeShape, kicker, title, description, tone }) {
  const badgeClass =
    badgeShape === 'circle'
      ? 'highlight-card__badge highlight-card__badge--circle'
      : 'highlight-card__badge';

  return (
    <article className={`highlight-card highlight-card--${tone}`}>
      <div className="highlight-card__top">
        <span className={badgeClass} aria-hidden="true">
          {badge}
        </span>
        <span className="highlight-card__kicker">{kicker}</span>
      </div>

      <h3 className="highlight-card__title">{title}</h3>
      <p className="highlight-card__desc">{description}</p>
    </article>
  );
}

export default HighlightCard;
