// Simple, funny cartoon mascot logo: "Pados Wale Uncle" wearing thick chashma with judging side-eyes
function RishtedaarLogo({ className = '', variant = 'badge' }) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={`uncle-logo uncle-logo--${variant} ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      {/* Mustard badge circle */}
      <circle
        cx="40"
        cy="40"
        r="36"
        fill="#f2b705"
        stroke="#171210"
        strokeWidth="4"
      />
      {/* Hair tufts */}
      <path
        d="M17 31 C18 16, 62 16, 63 31"
        fill="#fbf2db"
        stroke="#171210"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M16 32 C12 29, 13 21, 21 22 M64 32 C68 29, 67 21, 59 22"
        fill="none"
        stroke="#171210"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Face */}
      <circle
        cx="40"
        cy="44"
        r="21"
        fill="#fbf2db"
        stroke="#171210"
        strokeWidth="3.2"
      />
      {/* Judging raised eyebrow (left) + skeptical flat brow (right) */}
      <path
        d="M23 32 Q29 27 35 31"
        fill="none"
        stroke="#171210"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M45 31 L56 32"
        fill="none"
        stroke="#171210"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* Thick retro chashma frames */}
      <rect
        x="21"
        y="34"
        width="16"
        height="12"
        rx="4"
        fill="#fffdf7"
        stroke="#8c1428"
        strokeWidth="3.2"
      />
      <rect
        x="43"
        y="34"
        width="16"
        height="12"
        rx="4"
        fill="#fffdf7"
        stroke="#8c1428"
        strokeWidth="3.2"
      />
      <line
        x1="37"
        y1="39"
        x2="43"
        y2="39"
        stroke="#8c1428"
        strokeWidth="3.2"
      />
      {/* Judging side-eye pupils */}
      <circle cx="32" cy="40" r="2.6" fill="#171210" />
      <circle cx="54" cy="40" r="2.6" fill="#171210" />
      {/* Handlebar moustache */}
      <path
        d="M26 53 Q33 48 40 52 Q47 48 54 53 Q47 56 40 53 Q33 56 26 53 Z"
        fill="#171210"
      />
      {/* Disapproving tiny frown */}
      <path
        d="M35 58 Q40 56 45 58"
        fill="none"
        stroke="#8c1428"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default RishtedaarLogo;
