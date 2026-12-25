import { useState } from 'react';
import { CAST_MEMBERS } from '../data/courtContent.js';

function CastStrip() {
  const [selectedId, setSelectedId] = useState(CAST_MEMBERS[0].id);
  const activeMember =
    CAST_MEMBERS.find((member) => member.id === selectedId) || CAST_MEMBERS[0];

  return (
    <section className="cast-section" aria-label="Adalat ke khaas rishtedaar">
      <div className="section-divider">
        <span className="section-divider__text">
          Adalat Ki Bench • 6 Khatarnaak Rishtedaar
        </span>
      </div>

      <div className="cast-grid">
        {CAST_MEMBERS.map((member) => {
          const isSelected = member.id === selectedId;
          return (
            <button
              key={member.id}
              type="button"
              className={`cast-pill ${isSelected ? 'cast-pill--active' : ''}`}
              onClick={() => setSelectedId(member.id)}
              aria-pressed={isSelected}
            >
              <span
                className={`cast-pill__avatar log-item__avatar--${member.tone}`}
                aria-hidden="true"
              >
                {member.initials}
              </span>
              <span className="cast-pill__info">
                <span className="cast-pill__name">{member.name}</span>
                <span className="cast-pill__role">{member.role}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="cast-spotlight" key={activeMember.id}>
        <span className="sticker sticker--black sticker--tag">
          {activeMember.name} • {activeMember.role}
        </span>
        <p className="cast-spotlight__quote">{activeMember.sampleTaana}</p>
      </div>
    </section>
  );
}

export default CastStrip;
