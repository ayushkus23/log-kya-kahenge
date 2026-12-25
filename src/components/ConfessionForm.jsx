import { useRef, useState } from 'react';

const QUICK_SAMPLES = [
  'Maine job chhod di hai',
  'Abhi shaadi nahi karni',
  'Business start kiya hai',
];

function ConfessionForm({ initialValue = '', onSubmit }) {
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
        'Arre ruk ja! Khaali parcha mat bhej — batao toh kya kaand kiya!'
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

  return (
    <form
      className={`docket docket--clean ${isShaking ? 'docket--shake' : ''}`}
      onSubmit={handleFormSubmit}
      noValidate
    >
      <div className="docket__body">
        <label className="sr-only" htmlFor="confession-input">
          Apni situation likho
        </label>

        <textarea
          ref={textareaRef}
          id="confession-input"
          className={`docket__textarea ${error ? 'docket__textarea--error' : ''}`}
          placeholder="Batao bhai, kya kaand kiya... (e.g. Maine job chhod di hai)"
          value={text}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          maxLength={400}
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

        <div className="prompts prompts--clean" aria-label="Try quick examples">
          {QUICK_SAMPLES.map((sample) => (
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
          <span>SUNAO FAISLA</span>
        </button>
      </div>
    </form>
  );
}

export default ConfessionForm;
