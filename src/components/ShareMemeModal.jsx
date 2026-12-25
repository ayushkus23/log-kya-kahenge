import { useEffect, useState } from 'react';
import { generateStatusMemePng } from '../utils/shareMemeGenerator.js';

function ShareMemeModal({
  isOpen,
  onClose,
  userSituation,
  riskScore,
  options = [],
  initialSelection = null,
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [statusMsg, setStatusMsg] = useState('');
  const [isExporting, setIsExporting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    if (initialSelection) {
      const found = options.findIndex(
        (opt) =>
          opt.speaker === initialSelection.speaker &&
          opt.text === initialSelection.text
      );
      setSelectedIndex(found >= 0 ? found : 0);
    } else {
      setSelectedIndex(0);
    }
    setStatusMsg('');
  }, [isOpen, initialSelection, options]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleEsc = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen || options.length === 0) return null;

  const active = options[selectedIndex % options.length];
  const shareText = `Tumne kaha: "${userSituation}"\n\n${active.speaker} (${active.angle}): ${active.text}\n\nSocial Risk Score: ${riskScore}/100\nTry karo: https://logkyakahenge.netlify.app`;

  const handleDownloadPng = async () => {
    setIsExporting(true);
    setStatusMsg('');
    try {
      const { blob, dataUrl } = await generateStatusMemePng({
        userSituation,
        speaker: active.speaker,
        angle: active.angle,
        replyText: active.text,
        riskScore,
      });

      const link = document.createElement('a');
      link.download = 'log-kya-kahenge-status.png';
      link.href = blob ? URL.createObjectURL(blob) : dataUrl;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setStatusMsg('Status PNG download ho gaya! Ab WhatsApp Status pe lagao 🎉');
    } catch {
      setStatusMsg('Image export mein dikkat aayi — WhatsApp text share try karo!');
    } finally {
      setIsExporting(false);
    }
  };

  const handleWhatsAppShare = async () => {
    setStatusMsg('');
    try {
      const { blob } = await generateStatusMemePng({
        userSituation,
        speaker: active.speaker,
        angle: active.angle,
        replyText: active.text,
        riskScore,
      });

      if (blob && typeof File !== 'undefined' && navigator.canShare) {
        const file = new File([blob], 'log-kya-kahenge-status.png', {
          type: 'image/png',
        });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: 'LOG KYA KAHENGE?',
            text: shareText,
          });
          return;
        }
      }
    } catch {
      // Fall back smoothly to WhatsApp deep link
    }

    const waUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setStatusMsg('Meme text copy ho gaya! 📋');
    } catch {
      setStatusMsg('Copy ready — text select karke paste kar lo.');
    }
  };

  return (
    <div
      className="share-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Share as WhatsApp Status Meme"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="share-modal">
        <div className="share-modal__head">
          <span className="sticker sticker--yellow sticker--tag">
            SHARE AS MEME • WHATSAPP STATUS
          </span>
          <button
            type="button"
            className="share-modal__close"
            onClick={onClose}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        {/* Angle switcher if multiple options */}
        {options.length > 1 && (
          <div className="share-modal__angles" role="group" aria-label="Reply angle chuno">
            {options.map((opt, idx) => (
              <button
                key={`${opt.speaker}-${idx}`}
                type="button"
                className={`category-chip ${
                  idx === selectedIndex ? 'category-chip--active' : ''
                }`}
                onClick={() => setSelectedIndex(idx)}
              >
                {opt.speaker} ({opt.angle})
              </button>
            ))}
          </div>
        )}

        {/* 9:16 WhatsApp Status Preview Poster */}
        <div className="status-preview">
          <div className="status-preview__top">
            <span className="status-preview__brand">THE RISHTEDAAR ENGINE</span>
            <strong className="status-preview__logo">LOG KYA KAHENGE?</strong>
          </div>

          <div className="status-preview__user">
            <span className="status-preview__label">TUMNE KAHA:</span>
            <p className="status-preview__user-text">&ldquo;{userSituation}&rdquo;</p>
          </div>

          <div className="status-preview__reply">
            <span className="sticker sticker--yellow sticker--pill">
              {active.speaker} • {active.angle}
            </span>
            <p className="status-preview__reply-text">{active.text}</p>
          </div>

          <div className="status-preview__footer">
            <span className="status-preview__risk">
              SOCIAL RISK: {riskScore}/100
            </span>
            <span className="status-preview__url">logkyakahenge.netlify.app</span>
          </div>
        </div>

        {statusMsg && <p className="share-modal__status">{statusMsg}</p>}

        <div className="share-modal__actions">
          <button
            type="button"
            className="btn-action btn-action--primary"
            onClick={handleDownloadPng}
            disabled={isExporting}
          >
            {isExporting ? 'Ban raha hai...' : 'Download Status PNG ⬇️'}
          </button>

          <button
            type="button"
            className="btn-action btn-action--secondary"
            onClick={handleWhatsAppShare}
          >
            WhatsApp Share 💬
          </button>

          <button
            type="button"
            className="btn-action btn-action--subtle"
            onClick={handleCopyText}
          >
            Copy Text 📋
          </button>
        </div>
      </div>
    </div>
  );
}

export default ShareMemeModal;
