import { useEffect, useState } from 'react';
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

function InstantResultCard({
  confession,
  report,
  caseNumber,
  onShareMeme,
  onOpenFullReport,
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

  return (
    <article
      className="instant-card"
      aria-label="Rishtedaar Sena ka turant jawab"
    >
      {/* Pure CSS celebratory/drama confetti burst on card pop */}
      <div className="instant-card__confetti" aria-hidden="true">
        <span className="confetti-bit confetti-bit--1" />
        <span className="confetti-bit confetti-bit--2" />
        <span className="confetti-bit confetti-bit--3" />
        <span className="confetti-bit confetti-bit--4" />
        <span className="confetti-bit confetti-bit--5" />
        <span className="confetti-bit confetti-bit--6" />
      </div>

      {/* Subtle CSS chai-cup stain & mascot watermark */}
      <span className="instant-card__chai-stain" aria-hidden="true" />
      <RishtedaarLogo
        variant="watermark"
        className="instant-card__watermark"
      />

      {/* Top card bar with mascot icon, reaction emoji & risk score */}
      <div className="instant-card__header">
        <div className="instant-card__brand">
          <RishtedaarLogo variant="mini" />
          <div>
            <span className="instant-card__speaker">
              {activeReply.speaker} • {activeReply.angle}
            </span>
            <span className="instant-card__case">
              CASE {caseNumber} • RISK {report.riskScore}/100
            </span>
          </div>
        </div>

        <span className="instant-card__emoji" aria-hidden="true">
          {bigEmoji}
        </span>
      </div>

      {/* User input echo */}
      <p className="instant-card__echo">
        <strong>Tumne kaha:</strong> &ldquo;{report.situation.cueSnippet}&rdquo;
      </p>

      {/* Main 1-2 line punchy reply */}
      <blockquote className="instant-card__quote" key={replyIndex}>
        {activeReply.text}
      </blockquote>

      {/* Immediately visible primary Share as Meme + cycle + full report actions */}
      <div className="instant-card__actions">
        <button
          type="button"
          className="btn-action btn-action--primary btn-share-meme"
          onClick={() => onShareMeme(activeReply)}
        >
          Share as Meme 📱
        </button>

        {replies.length > 1 && (
          <button
            type="button"
            className="btn-action btn-action--secondary"
            onClick={() => setReplyIndex((prev) => (prev + 1) % replies.length)}
          >
            Ek Aur Taana 🔄
          </button>
        )}

        <button
          type="button"
          className="btn-action btn-action--subtle"
          onClick={onOpenFullReport}
        >
          Full Report, WhatsApp &amp; Memes →
        </button>
      </div>
    </article>
  );
}

export default InstantResultCard;
