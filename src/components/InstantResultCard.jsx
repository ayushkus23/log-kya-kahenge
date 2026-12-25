import { useEffect, useState } from 'react';
import CharacterAvatar from './CharacterAvatar.jsx';
import RishtedaarLogo from './RishtedaarLogo.jsx';

function pickSituationEmoji(situation, angle = '') {
  const angleLower = angle.toLowerCase();
  if (angleLower.includes('sarcasm') || angleLower.includes('gossip')) return '💅';
  if (angleLower.includes('comparison')) return '🙄';
  if (angleLower.includes('pehle hi') || angleLower.includes('taana')) return '😤';
  if (angleLower.includes('guilt')) return '🤔';
  if (angleLower.includes('comfort') || angleLower.includes('shield')) return '🥹';

  const type = situation?.situationType;
  if (type === 'Achievement') return '🙄';
  if (type === 'Controversial opinion') return '😤';
  if (type === 'Uncertainty') return '🤔';
  if (type === 'Failure') return '😮‍💨';
  return '💅';
}

function getRiskLabel(score) {
  if (score >= 82) return 'Khatre Ki Ghanti';
  if (score >= 60) return 'Chai Garam Hai';
  return 'Manageable Drama';
}

function InstantResultCard({
  confession,
  report,
  onShareMeme,
  onOpenFullReport,
  onNewConfession,
}) {
  const [replyIndex, setReplyIndex] = useState(0);
  const [memeImgFailed, setMemeImgFailed] = useState(false);

  const meme = report.featuredMeme;

  useEffect(() => {
    setReplyIndex(0);
    setMemeImgFailed(false);
  }, [confession, report, meme?.imagePath]);

  const replies = report.heroReplies || [];
  const activeReply = replies[replyIndex % Math.max(1, replies.length)] || {
    speaker: 'Bua Ji',
    angle: 'Taana',
    text: '“Humne toh pehle hi kaha tha beta — par tumne suna kab hamari baat?”',
  };

  const bigEmoji = pickSituationEmoji(report.situation, activeReply.angle);
  const riskScore = report.riskScore;

  return (
    <article
      className="instant-card"
      aria-label="Rishtedaar Sena ka faisla"
    >
      {/* Pure CSS confetti burst on card pop */}
      <div className="instant-card__confetti" aria-hidden="true">
        <span className="confetti-bit confetti-bit--1" />
        <span className="confetti-bit confetti-bit--2" />
        <span className="confetti-bit confetti-bit--3" />
        <span className="confetti-bit confetti-bit--4" />
        <span className="confetti-bit confetti-bit--5" />
        <span className="confetti-bit confetti-bit--6" />
      </div>

      {/* Cute mascot watermark tucked cleanly in bottom-right */}
      <RishtedaarLogo
        variant="watermark"
        className="instant-card__watermark"
      />

      {/* Top card bar: Cute cartoon character + reaction sticker */}
      <div className="instant-card__header">
        <div className="instant-card__brand">
          <CharacterAvatar
            speaker={activeReply.speaker}
            className="instant-card__avatar"
          />
          <div className="instant-card__speaker-meta">
            <span className="instant-card__speaker">
              {activeReply.speaker}
            </span>
            <span className="instant-card__angle-pill">
              {activeReply.angle}
            </span>
          </div>
        </div>

        <span
          className="instant-card__emoji-badge"
          aria-hidden="true"
        >
          {bigEmoji}
        </span>
      </div>

      {/* Visual Social Risk Gauge */}
      <div className="instant-risk" aria-label={`Social Risk ${riskScore} out of 100`}>
        <div className="instant-risk__top">
          <span className="instant-risk__title">
            SOCIAL RISK • {getRiskLabel(riskScore)}
          </span>
          <span className="instant-risk__score">{riskScore}/100</span>
        </div>

        <div className="instant-risk__track">
          <div
            className="instant-risk__fill"
            style={{ width: `${riskScore}%` }}
          />
          <span
            className="instant-risk__pin"
            style={{ left: `calc(${riskScore}% - 8px)` }}
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Maroon Taana Box with dashed inner frame & steaming Chai doodle */}
      <div className="instant-card__quote-wrap">
        <svg
          viewBox="0 0 48 48"
          className="instant-card__chai-doodle"
          aria-hidden="true"
        >
          <path
            d="M17 13 Q14 9 18 5 M24 12 Q21 8 25 4 M31 13 Q28 9 32 5"
            fill="none"
            stroke="#f2b705"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M12 18 H34 V30 C34 36, 12 36, 12 30 Z"
            fill="#fbf2db"
            stroke="#171210"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M34 21 C40 21, 40 29, 34 29"
            fill="none"
            stroke="#171210"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <line x1="15" y1="22" x2="31" y2="22" stroke="#df641b" strokeWidth="3" strokeLinecap="round" />
        </svg>

        <blockquote className="instant-card__quote" key={replyIndex}>
          {activeReply.text}
        </blockquote>
      </div>

      {/* Matched Real Meme Image directly inside the Result Card */}
      {meme && !memeImgFailed && meme.imagePath && (
        <div className="instant-meme">
          <div className="instant-meme__head">
            <span className="instant-meme__tag">
              MEME • {meme.category.toUpperCase()}
            </span>
            <span className="instant-meme__title">{meme.templateName}</span>
          </div>

          <p className="instant-meme__setup">{meme.setupLine}</p>

          <div className="instant-meme__frame">
            <img
              src={meme.imagePath}
              alt={`${meme.templateName} meme`}
              className="instant-meme__img"
              onError={() => setMemeImgFailed(true)}
            />
          </div>

          <p className="instant-meme__caption">{meme.reactionCaption}</p>
        </div>
      )}

      {/* Playful action buttons right inside the card */}
      <div className="instant-card__actions">
        <button
          type="button"
          className="btn-action btn-action--primary btn-share-meme"
          onClick={() => onShareMeme(activeReply)}
        >
          <span className="btn-icon-wiggle" aria-hidden="true">📱</span>
          <span>Share as Meme</span>
        </button>

        {replies.length > 1 && (
          <button
            type="button"
            className="btn-action btn-action--secondary btn-next-taana"
            onClick={() => setReplyIndex((prev) => (prev + 1) % replies.length)}
          >
            <span className="btn-icon-wiggle" aria-hidden="true">🎭</span>
            <span>Ek Aur Taana</span>
          </button>
        )}
      </div>

      <div className="instant-card__subactions">
        <button
          type="button"
          className="link-btn"
          onClick={onNewConfession}
        >
          + Naya Kaand Likho
        </button>
        <button
          type="button"
          className="link-btn"
          onClick={onOpenFullReport}
        >
          Poora Report (WhatsApp Chat &amp; All Memes) →
        </button>
      </div>
    </article>
  );
}

export default InstantResultCard;
