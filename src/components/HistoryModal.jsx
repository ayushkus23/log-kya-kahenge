import { useEffect } from 'react';

function HistoryModal({
  isOpen,
  onClose,
  history = [],
  onSelectEntry,
  onClearHistory,
}) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleEsc = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="share-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Past replies history"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="share-modal history-modal">
        <div className="share-modal__head">
          <span className="sticker sticker--yellow sticker--tag">
            PURANE FAISLE ({history.length})
          </span>
          <button
            type="button"
            className="share-modal__close"
            onClick={onClose}
            aria-label="Close history"
          >
            ✕
          </button>
        </div>

        {history.length === 0 ? (
          <p className="history-empty">
            Abhi koi purana kaand save nahi hai. Pehla verdict try karo!
          </p>
        ) : (
          <>
            <ul className="history-list">
              {history.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className="history-item"
                    onClick={() => {
                      onSelectEntry(item);
                      onClose();
                    }}
                  >
                    <span className="history-item__meta">
                      <span>{item.speaker}</span>
                      <span>Risk {item.riskScore}/100</span>
                    </span>
                    <span className="history-item__input">
                      &ldquo;{item.confession}&rdquo;
                    </span>
                    <span className="history-item__reply">{item.replyText}</span>
                  </button>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className="btn-action btn-action--subtle"
              onClick={onClearHistory}
            >
              Clear History
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default HistoryModal;
