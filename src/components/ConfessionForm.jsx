import { useRef, useState } from 'react';
import { SAMPLE_CONFESSIONS } from '../data/courtContent.js';

const MAX_LENGTH = 400;

function ConfessionForm({ initialValue = '', caseNumber, onSubmit }) {
  const [text, setText] = useState(initialValue);
  const [error, setError] = useState('');
  const [isShaking, setIsShaking] = useState(false);
  const textareaRef = useRef(null);
  const shakeTimerRef = useRef(null);

  const triggerShake = () => {
    if (shakeTimerRef.current) {
      clearTimeout(shakeTimerRef.current);
    }
    setIsShaking(false);
    requestAnimationFrame(() => {
      setIsShaking(true);
      shakeTimerRef.current = setTimeout(() => setIsShaking(false), 500);
    });
  };

  const handleChange = (event) => {
    setText(event.target.value);
    if (error && event.target.value.trim().length > 0) {
      setError('');
    }
  };

  const handleSampleClick = (sample) => {
    setText(sample);
    setError('');
    textareaRef.current?.focus();
  };

  const submitConfession = () => {
    const cleaned = text.trim();

    if (!cleaned) {
      setError(
        'Arre ruk ja! Khaali parcha leke adalat mein aayega kya? Pehle kaand batao!'
      );
      triggerShake();
      textareaRef.current?.focus();
      return;
    }

    setError('');
    onSubmit(cleaned);
  };

  const handleFormSubmit = (event) => {
    event.preventDefault();
    submitConfession();
  };

  const handleKeyDown = (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
      event.preventDefault();
      submitConfession();
    }
  };

  const isNearLimit = text.length > MAX_LENGTH - 50;

  return (
    <form
      className={`docket ${isShaking ? 'docket--shake' : ''}`}
      onSubmit={handleFormSubmit}
      noValidate
    >
      <div className="paper-tape" aria-hidden="true" />

      <div className="docket__header">
        <span>MUQADMA NO. {caseNumber || 'LKK-2026'}</span>
        <span className="docket__status">
          <span className="docket__live-dot" aria-hidden="true" />
          <span>Baithak Chalu Hai</span>
        </span>
      </div>

      <div className="docket__body">
        <div className="docket__label-row">
          <label className="docket__label" htmlFor="confession-input">
            Apna Kaand Yahan Darj Karo
          </label>
          <span
            className={`docket__char-count ${
              isNearLimit ? 'docket__char-count--near' : ''
            }`}
          >
            {text.length}/{MAX_LENGTH}
          </span>
        </div>

        <textarea
          ref={textareaRef}
          id="confession-input"
          className={`docket__textarea ${error ? 'docket__textarea--error' : ''}`}
          placeholder="Batao bhai, zindagi mein kya kaand kiya... (e.g. Maine job chhod di hai)"
          value={text}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          maxLength={MAX_LENGTH}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'confession-error' : undefined}
        />

        {error && (
          <div className="docket__error" id="confession-error" role="alert">
            <span className="docket__error-badge" aria-hidden="true">
              !
            </span>
            <span>{error}</span>
          </div>
        )}

        <div className="prompts" aria-label="Try quick examples">
          <span className="prompts__label">Try Karo:</span>
          {SAMPLE_CONFESSIONS.slice(0, 3).map((sample) => (
            <button
              key={sample}
              type="button"
              className="prompts__chip"
              onClick={() => handleSampleClick(sample)}
            >
              {sample}
            </button>
          ))}
        </div>

        <button type="submit" className="btn-judge">
          <span className="btn-judge__dot" aria-hidden="true" />
          <span>SUBMIT FOR JUDGEMENT • SUNAO FAISLA</span>
          <span className="btn-judge__dot" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}

export default ConfessionForm;
