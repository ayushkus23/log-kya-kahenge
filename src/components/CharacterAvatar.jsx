// Cute, expressive cartoon character avatars for all 6 Indian family characters
// Pure geometric cartoon SVGs with raised eyebrows, glasses, hair styles & judging expressions

function CharacterAvatar({ speaker = 'Bua Ji', className = '' }) {
  const name = speaker.toLowerCase();

  if (name.includes('dadi')) {
    return (
      <svg
        viewBox="0 0 84 84"
        className={`char-avatar ${className}`}
        aria-hidden="true"
      >
        <circle cx="42" cy="42" r="38" fill="#fbe082" stroke="#171210" strokeWidth="4" />
        {/* Cute silver hair bun (jooda) */}
        <circle cx="42" cy="14" r="10" fill="#e5e7eb" stroke="#171210" strokeWidth="3.2" />
        <path d="M36 12 Q42 8 48 12" fill="none" stroke="#8c1428" strokeWidth="2.5" strokeLinecap="round" />
        {/* White hair parting */}
        <path d="M20 34 C20 18, 64 18, 64 34" fill="#f3f4f6" stroke="#171210" strokeWidth="3.2" />
        {/* Face */}
        <circle cx="42" cy="47" r="21" fill="#fff3d6" stroke="#171210" strokeWidth="3.2" />
        {/* Cute rosy cheeks */}
        <circle cx="28" cy="52" r="3.8" fill="#f4a29e" opacity="0.65" />
        <circle cx="56" cy="52" r="3.8" fill="#f4a29e" opacity="0.65" />
        {/* Bindi */}
        <circle cx="42" cy="36" r="2.3" fill="#8c1428" />
        {/* Concerned raised eyebrows */}
        <path d="M26 36 Q31 32 36 35" fill="none" stroke="#171210" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M48 35 Q53 32 58 36" fill="none" stroke="#171210" strokeWidth="2.5" strokeLinecap="round" />
        {/* Round cute Dadi glasses */}
        <circle cx="33" cy="45" r="7.5" fill="#fffdf7" stroke="#8c1428" strokeWidth="3" />
        <circle cx="51" cy="45" r="7.5" fill="#fffdf7" stroke="#8c1428" strokeWidth="3" />
        <line x1="40.5" y1="45" x2="43.5" y2="45" stroke="#8c1428" strokeWidth="3" />
        {/* Expressive eyes */}
        <circle cx="34.5" cy="44.5" r="2.4" fill="#171210" />
        <circle cx="52.5" cy="44.5" r="2.4" fill="#171210" />
        {/* Sweet knowing smile */}
        <path d="M36 57 Q42 61 48 56" fill="none" stroke="#8c1428" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
    );
  }

  if (name.includes('bua')) {
    return (
      <svg
        viewBox="0 0 84 84"
        className={`char-avatar ${className}`}
        aria-hidden="true"
      >
        <circle cx="42" cy="42" r="38" fill="#f9c6c9" stroke="#171210" strokeWidth="4" />
        {/* Dark bouffant hair */}
        <path d="M18 40 C17 17, 67 17, 66 40" fill="#2d221e" stroke="#171210" strokeWidth="3.2" />
        {/* Face */}
        <circle cx="42" cy="47" r="21" fill="#fff3d6" stroke="#171210" strokeWidth="3.2" />
        {/* Bindi */}
        <circle cx="42" cy="34" r="2.3" fill="#8c1428" />
        {/* High raised judging eyebrow + sharp brow */}
        <path d="M25 35 Q31 28 37 33" fill="none" stroke="#171210" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M47 36 L58 34" fill="none" stroke="#171210" strokeWidth="2.8" strokeLinecap="round" />
        {/* Stylish maroon cat-eye glasses */}
        <path d="M22 40 L39 42 L37 50 Q29 52 24 47 Z" fill="#fffdf7" stroke="#8c1428" strokeWidth="3" />
        <path d="M62 40 L45 42 L47 50 Q55 52 60 47 Z" fill="#fffdf7" stroke="#8c1428" strokeWidth="3" />
        <line x1="39" y1="44" x2="45" y2="44" stroke="#8c1428" strokeWidth="2.8" />
        {/* Side-eye judging pupils */}
        <circle cx="33" cy="45" r="2.4" fill="#171210" />
        <circle cx="55" cy="45" r="2.4" fill="#171210" />
        {/* Sassy pursed taana smirk */}
        <path d="M36 58 Q43 56 49 54" fill="none" stroke="#8c1428" strokeWidth="2.8" strokeLinecap="round" />
      </svg>
    );
  }

  if (name.includes('aunty')) {
    return (
      <svg
        viewBox="0 0 84 84"
        className={`char-avatar ${className}`}
        aria-hidden="true"
      >
        <circle cx="42" cy="42" r="38" fill="#ffd6a5" stroke="#171210" strokeWidth="4" />
        {/* Bouncy curls + pearl earrings */}
        <path d="M17 44 C15 16, 69 16, 67 44" fill="#3a2821" stroke="#171210" strokeWidth="3.2" />
        <circle cx="19" cy="54" r="4" fill="#fffdf7" stroke="#171210" strokeWidth="2.4" />
        <circle cx="65" cy="54" r="4" fill="#fffdf7" stroke="#171210" strokeWidth="2.4" />
        {/* Face */}
        <circle cx="42" cy="47" r="21" fill="#fff3d6" stroke="#171210" strokeWidth="3.2" />
        <circle cx="42" cy="34" r="2.4" fill="#8c1428" />
        {/* Shocked gossip eyebrows */}
        <path d="M26 35 Q31 30 37 35" fill="none" stroke="#171210" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M47 35 Q53 30 58 35" fill="none" stroke="#171210" strokeWidth="2.6" strokeLinecap="round" />
        {/* Wide 4K CCTV eyes */}
        <circle cx="32" cy="44" r="5.5" fill="#fffdf7" stroke="#171210" strokeWidth="2.5" />
        <circle cx="52" cy="44" r="5.5" fill="#fffdf7" stroke="#171210" strokeWidth="2.5" />
        <circle cx="33.5" cy="44" r="2.6" fill="#171210" />
        <circle cx="53.5" cy="44" r="2.6" fill="#171210" />
        {/* "O" gossip mouth */}
        <ellipse cx="42" cy="57" rx="4.5" ry="3.5" fill="#8c1428" stroke="#171210" strokeWidth="2.2" />
      </svg>
    );
  }

  if (name.includes('cousin')) {
    return (
      <svg
        viewBox="0 0 84 84"
        className={`char-avatar ${className}`}
        aria-hidden="true"
      >
        <circle cx="42" cy="42" r="38" fill="#fdba74" stroke="#171210" strokeWidth="4" />
        {/* Messy Gen-Z swoop hair */}
        <path
          d="M20 38 C20 18, 52 14, 64 28 C60 22, 68 29, 63 40 Z"
          fill="#171210"
          stroke="#171210"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Face */}
        <circle cx="42" cy="47" r="21" fill="#fff3d6" stroke="#171210" strokeWidth="3.2" />
        {/* Cool sunglasses tilted down */}
        <rect x="22" y="39" width="17" height="10" rx="3" fill="#171210" stroke="#8c1428" strokeWidth="2.5" />
        <rect x="45" y="39" width="17" height="10" rx="3" fill="#171210" stroke="#8c1428" strokeWidth="2.5" />
        <line x1="39" y1="43" x2="45" y2="43" stroke="#8c1428" strokeWidth="2.5" />
        {/* Subtle lens shine */}
        <line x1="25" y1="42" x2="29" y2="46" stroke="#f2b705" strokeWidth="2" strokeLinecap="round" />
        <line x1="48" y1="42" x2="52" y2="46" stroke="#f2b705" strokeWidth="2" strokeLinecap="round" />
        {/* Sarcastic smirk */}
        <path d="M34 57 Q44 61 52 54" fill="none" stroke="#171210" strokeWidth="2.8" strokeLinecap="round" />
      </svg>
    );
  }

  if (name.includes('tau')) {
    return (
      <svg
        viewBox="0 0 84 84"
        className={`char-avatar ${className}`}
        aria-hidden="true"
      >
        <circle cx="42" cy="42" r="38" fill="#e5e0d5" stroke="#171210" strokeWidth="4" />
        {/* Salt & pepper hair */}
        <path d="M20 35 C22 18, 62 18, 64 35" fill="#9ca3af" stroke="#171210" strokeWidth="3.2" />
        <circle cx="42" cy="47" r="21" fill="#fff3d6" stroke="#171210" strokeWidth="3.2" />
        {/* Stern angled authority eyebrows */}
        <path d="M25 36 L37 39" fill="none" stroke="#171210" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M59 36 L47 39" fill="none" stroke="#171210" strokeWidth="3.2" strokeLinecap="round" />
        {/* Judging eyes */}
        <circle cx="32" cy="44" r="2.8" fill="#171210" />
        <circle cx="52" cy="44" r="2.8" fill="#171210" />
        {/* Big classic Tau Ji handlebar moustache */}
        <path
          d="M23 55 Q32 47 42 52 Q52 47 61 55 Q52 59 42 54 Q32 59 23 55 Z"
          fill="#171210"
        />
        <line x1="37" y1="60" x2="47" y2="60" stroke="#8c1428" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
    );
  }

  // Default: Mamaji / Pados Wale Uncle
  return (
    <svg
      viewBox="0 0 84 84"
      className={`char-avatar ${className}`}
      aria-hidden="true"
    >
      <circle cx="42" cy="42" r="38" fill="#f2b705" stroke="#171210" strokeWidth="4" />
      <path d="M20 35 C22 18, 62 18, 64 35" fill="#3b2f2f" stroke="#171210" strokeWidth="3.2" />
      <circle cx="42" cy="47" r="21" fill="#fff3d6" stroke="#171210" strokeWidth="3.2" />
      {/* Raised skeptical brow */}
      <path d="M25 35 Q31 30 37 34" fill="none" stroke="#171210" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M47 34 L58 35" fill="none" stroke="#171210" strokeWidth="2.8" strokeLinecap="round" />
      {/* Rectangular uncle specs */}
      <rect x="23" y="38" width="16" height="11" rx="3" fill="#fffdf7" stroke="#8c1428" strokeWidth="3" />
      <rect x="45" y="38" width="16" height="11" rx="3" fill="#fffdf7" stroke="#8c1428" strokeWidth="3" />
      <line x1="39" y1="43" x2="45" y2="43" stroke="#8c1428" strokeWidth="3" />
      <circle cx="33" cy="43.5" r="2.5" fill="#171210" />
      <circle cx="55" cy="43.5" r="2.5" fill="#171210" />
      {/* Neat uncle moustache + smug curve */}
      <path d="M30 55 Q42 49 54 55" fill="none" stroke="#171210" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M36 60 Q42 58 48 60" fill="none" stroke="#8c1428" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export default CharacterAvatar;
