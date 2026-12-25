// PHASE 5: Logical, Transparent Satirical Social Risk Score
// Evaluates 4 concrete cultural triggers instead of using arbitrary/random scores.

const CONTROVERSY_BY_TYPE = {
  Achievement: 5,
  Uncertainty: 12,
  Failure: 17,
  'Personal choice': 18,
  Decision: 23,
  'Controversial opinion': 26,
};

const TRADITION_BY_TOPIC = {
  Education: 14,
  Career: 16,
  Money: 15,
  Lifestyle: 18,
  Family: 17,
  Relationship: 23,
  Marriage: 24,
  Other: 13,
};

const SCENARIO_MODIFIERS = {
  career_achievement: { controversy: -3, tradition: -9, comparison: +8, visibility: +2 },
  academic_achievement: { controversy: -4, tradition: -10, comparison: +9, visibility: +3 },
  academic_setback: { controversy: +2, tradition: +4, comparison: +9, visibility: +1 },
  quit_job: { controversy: +4, tradition: +7, comparison: +6, visibility: +4 },
  gap_year: { controversy: +4, tradition: +8, comparison: +6, visibility: +3 },
  unconventional_career: { controversy: +3, tradition: +7, comparison: +5, visibility: +3 },
  layoff: { controversy: +1, tradition: +3, comparison: +7, visibility: +2 },
  moving_out: { controversy: +5, tradition: +8, comparison: +3, visibility: +6 },
  anti_marriage_stance: { controversy: +6, tradition: +8, comparison: +4, visibility: +6 },
  reject_rishta: { controversy: +4, tradition: +6, comparison: +5, visibility: +5 },
  dating_or_love: { controversy: +4, tradition: +6, comparison: +2, visibility: +6 },
  breakup: { controversy: +2, tradition: +3, comparison: +2, visibility: +2 },
  salary_privacy: { controversy: +3, tradition: +4, comparison: +7, visibility: +3 },
  big_spend_or_trip: { controversy: +2, tradition: +4, comparison: +5, visibility: +5 },
  late_night_habit: { controversy: +2, tradition: +5, comparison: +1, visibility: +7 },
  appearance_or_pet: { controversy: +2, tradition: +5, comparison: +2, visibility: +5 },
  relative_clash: { controversy: +4, tradition: +4, comparison: +4, visibility: +6 },
};

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function buildFunnyReason(score, situation) {
  const { topic, situationType, scenarioKey } = situation;

  if (scenarioKey === 'career_achievement' || scenarioKey === 'academic_achievement') {
    return 'Risk kam hai kyunki news achi hai — bas 15 minute baad "next kya?" aur cousin comparison ke liye ready rehna.';
  }
  if (scenarioKey === 'anti_marriage_stance') {
    return 'Shaadi pe "nahi" bolna khaandaan ke constitution ko seedha challenge karta hai — har WhatsApp group mein alert bajega.';
  }
  if (scenarioKey === 'moving_out') {
    return 'Same city mein alag rehna parents aur bua dono ke liye emotional thriller hai — rent se zyaada taano ka kharcha aayega.';
  }
  if (scenarioKey === 'quit_job' || scenarioKey === 'gap_year') {
    return 'Bina agle stable backup ke break lena elders ke "security radar" ko seedha red zone mein bhej deta hai.';
  }
  if (scenarioKey === 'late_night_habit') {
    return 'Ghar ke andar issue chhota hai, par Pados Wali Aunty aur Tau Ji ke curfew rules score ko upar kheench rahe hain.';
  }
  if (situationType === 'Uncertainty') {
    return 'Tum khud confused ho aur rishtedaaron ko free advice baantne ka isse accha mauka aur kya milega!';
  }
  if (score >= 82) {
    return `${topic} se juda yeh ${situationType.toLowerCase()} direct paramparaon se takra raha hai — chai pe charcha lambe chalne ke full chances.`;
  }
  if (score >= 55) {
    return `Pure hangama toh nahi, par Bua Ji aur Mamaji ke 2-3 follow-up sawaal pakke hain is ${topic.toLowerCase()} update pe.`;
  }
  return 'Control mein hai mamla! Bas zyada detail share mat karna warna simple si baat bhi headline ban jayegi.';
}

function getTierFromScore(score) {
  if (score >= 82) {
    return {
      label: 'KHAANDAAN RED ALERT',
      badge: 'HIGH CONTROVERSY',
    };
  }
  if (score >= 60) {
    return {
      label: 'TEEKHI CHAI GOSSIP',
      badge: 'MODERATE-HIGH RISK',
    };
  }
  if (score >= 40) {
    return {
      label: 'HULKA PHULKA TAANA ZONE',
      badge: 'MANAGEABLE RISK',
    };
  }
  return {
    label: 'SAFE-ISH (GOALPOST SHIFT ONLY)',
    badge: 'LOW RISK',
  };
}

export function calculateLogicalRiskScore(text, situation) {
  const mod = SCENARIO_MODIFIERS[situation.scenarioKey] || {
    controversy: 0,
    tradition: 0,
    comparison: 0,
    visibility: 0,
  };

  // Factor 1: Controversy in typical Indian family setting (max 28)
  const rawControversy =
    (CONTROVERSY_BY_TYPE[situation.situationType] ?? 15) + mod.controversy;
  const controversy = clamp(rawControversy, 3, 28);

  // Factor 2: Challenges traditional expectations (max 27)
  const rawTradition =
    (TRADITION_BY_TOPIC[situation.topic] ?? 14) + mod.tradition;
  const tradition = clamp(rawTradition, 3, 27);

  // Factor 3: Comparison & unsolicited advice magnet (max 25)
  const comparisonBase =
    situation.topic === 'Education' ||
    situation.topic === 'Career' ||
    situation.topic === 'Marriage' ||
    situation.topic === 'Money'
      ? 16
      : 11;
  const adviceBoost = situation.situationType === 'Uncertainty' ? 6 : 0;
  const comparison = clamp(comparisonBase + adviceBoost + mod.comparison, 4, 25);

  // Factor 4: Public / unexpected announcement factor (max 20)
  const hasPublicCue =
    /(public|whatsapp|group|instagram|reel|status|party|balcony|everyone|sabko|announced|told parents|ghar pe bata)/i.test(
      text
    )
      ? 5
      : 0;
  const visibilityBase =
    situation.situationType === 'Achievement'
      ? 10
      : situation.situationType === 'Uncertainty'
        ? 8
        : 12;
  const visibility = clamp(visibilityBase + hasPublicCue + mod.visibility, 4, 20);

  const score = clamp(controversy + tradition + comparison + visibility, 12, 96);
  const tier = getTierFromScore(score);
  const reason = buildFunnyReason(score, situation);

  return {
    score,
    tier: {
      ...tier,
      summary: reason,
    },
    reason,
    factors: [
      {
        id: 'controversy',
        label: 'Family Controversy',
        points: controversy,
        max: 28,
      },
      {
        id: 'tradition',
        label: 'Parampara Challenge',
        points: tradition,
        max: 27,
      },
      {
        id: 'comparison',
        label: 'Comparison & Advice Bait',
        points: comparison,
        max: 25,
      },
      {
        id: 'visibility',
        label: 'Gossip / Shock Value',
        points: visibility,
        max: 20,
      },
    ],
    metrics: [
      {
        label: 'Chai Pe Charcha',
        value: score >= 75 ? '45+ mins' : score >= 45 ? '20 mins' : '5 mins',
      },
      {
        label: 'Taana Intensity',
        value:
          score >= 82
            ? 'Teekhi Mirchi'
            : score >= 55
              ? 'Passive-Aggressive'
              : 'Sweet Subtlety',
      },
      {
        label: 'Comparison Chance',
        value: `${Math.round((comparison / 25) * 100)}%`,
      },
    ],
  };
}
