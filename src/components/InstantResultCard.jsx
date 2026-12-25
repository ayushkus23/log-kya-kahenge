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

  useEffect(() => {
    setReplyIndex(0);
  }, [confession, report]);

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

      {/* Top card bar: Big cute cartoon character + reaction sticker */}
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

      {/* Visual Social Risk Gauge (green -> yellow -> orange -> maroon gradient) */}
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

      {/* Maroon Taana Box with decorative stitched border & cute steaming Chai doodle */}
      <div className="instant-card__quote-wrap">
        <svg
          viewBox="0 0 48 48"
          className="instant-card__chai-doodle"
          aria-hidden="true"
        >
          {/* Steam puffs */}
          <path
            d="M17 13 Q14 9 18 5 M24 12 Q21 8 25 4 M31 13 Q28 9 32 5"
            fill="none"
            stroke="#f2b705"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Cute chai cup */}
          <path
            d="M12 18 H34 V30 C34 36, 12 36, 12 30 Z"
            fill="#fbf2db"
            stroke="#171210"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Handle */}
          <path
            d="M34 21 C40 21, 40 29, 34 29"
            fill="none"
            stroke="#171210"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          {/* Chai surface */}
          <line x1="15" y1="22" x2="31" y2="22" stroke="#df641b" strokeWidth="3" strokeLinecap="round" />
        </svg>

        <blockquote className="instant-card__quote" key={replyIndex}>
          {activeReply.text}
        </blockquote>
      </div>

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
          Poora Report (WhatsApp Chat &amp; Memes) →
        </button>
      </div>
    </article>
  );
}

export default InstantResultCard;
