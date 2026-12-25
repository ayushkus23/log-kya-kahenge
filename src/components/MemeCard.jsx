import { useEffect, useState } from 'react';

function MemeCard({ meme }) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [meme.imagePath]);

  const showFallback = imageFailed || !meme.imagePath;

  return (
    <article className="meme-card">
      <div className="meme-card__bar">
        <span className={`sticker sticker--${meme.tone} sticker--tag meme-card__cat`}>
          {meme.category}
        </span>
        <span className="meme-card__edition">{meme.templateName}</span>
      </div>

      <div className="meme-card__body">
        {meme.setupLine && (
          <p className="meme-card__setup">{meme.setupLine}</p>
        )}

        <div className="meme-card__stage">
          {!showFallback ? (
            <img
              src={meme.imagePath}
              alt={`${meme.templateName} meme`}
              className="meme-card__img"
              loading="lazy"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <div
              className="meme-card__fallback"
              role="img"
              aria-label={`Meme placeholder for ${meme.templateName}`}
            >
              <span className="meme-card__fallback-badge">
                REAL MEME SLOT • {meme.category.toUpperCase()}
              </span>
              <h4 className="meme-card__template">{meme.templateName}</h4>
              <p className="meme-card__fallback-note">
                Image file nahi mili — asli meme image yahan rakho:
              </p>
              <code className="meme-card__path">{meme.expectedLocation}</code>
            </div>
          )}
        </div>

        <div className="meme-card__caption-box">
          <span className="meme-card__caption-label">PUNCHLINE:</span>
          <p className="meme-card__caption">{meme.reactionCaption}</p>
        </div>
      </div>
    </article>
  );
}

export default MemeCard;
