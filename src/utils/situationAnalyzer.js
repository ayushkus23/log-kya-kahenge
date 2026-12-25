// PHASE 1: Context-Aware Situation Classification System
// Identifies Topic, Situation Type, Emotional Context, Main Conflict, and specific micro-scenario.

const TOPIC_MAP = {
  career: 'Career',
  education: 'Education',
  relationship: 'Relationship',
  money: 'Money',
  marriage: 'Marriage',
  lifestyle: 'Lifestyle',
  family: 'Family',
  other: 'Other',
};

const TOPIC_KEYWORDS = [
  {
    topic: 'Education',
    patterns: [
      /\b(exam|exams|board|boards|jee|neet|upsc|cat|gate|marks|percentage|percent|cgpa|gpa|result|results|backlog|fail|failed|topper|college|university|degree|hostel|tuition|coaching|padhai|homework|assignment|semester|internship)\b/i,
      /\b\d{2,3}\s*%/,
    ],
  },
  {
    topic: 'Marriage',
    patterns: [
      /\b(shaadi|shadi|rishta|rishte|biodata|kundali|dulha|dulhan|arranged|wedding|matrimony|jeevansathi|shaadi\.com|marry|married|marriage|unmarried|bachelor|single|dahej|manglik|suhaag|sagai|engagement|roka|childfree)\b/i,
    ],
  },
  {
    topic: 'Relationship',
    patterns: [
      /\b(girlfriend|boyfriend|gf|bf|crush|dating|date|breakup|broke up|ex|pyaar|love|situationship|hinge|bumble|tinder|partner|live-in|live in|propose|ghosted)\b/i,
    ],
  },
  {
    topic: 'Career',
    patterns: [
      /\b(job|naukri|resign|resigned|quit|quitting|layoff|laid off|fired|promotion|promoted|hike|appraisal|startup|business|podcast|youtube|creator|freelance|wfh|remote|office|boss|manager|interview|offer|career|gap year|switch)\b/i,
    ],
  },
  {
    topic: 'Money',
    patterns: [
      /\b(salary|package|ctc|lpa|paisa|paise|money|loan|emi|debt|credit card|sip|mutual fund|stock|crypto|iphone|macbook|bike|car|flat|plot|rent|kharcha|broke|savings|spend|bought|shopping|lakh|crore|tax|gpay|upi)\b/i,
    ],
  },
  {
    topic: 'Lifestyle',
    patterns: [
      /\b(trip|goa|solo trip|party|club|pub|drink|beer|daaru|alcohol|smoke|tattoo|haircut|piercing|gym|diet|vegan|zomato|swiggy|paneer|midnight|1 am|2 am|3 am|late night|sleep|wake up|woke up|12 pm|1 pm|clothes|shorts|crop top|dog|cat|pet|moved out|moving out|rented flat|alag rehna)\b/i,
    ],
  },
  {
    topic: 'Family',
    patterns: [
      /\b(mummy|papa|maa|baap|parents|ghar|bua|mama|mamaji|dadi|nani|tau|tauji|fufa|chacha|mausi|cousin|rishtedaar|family|whatsapp group|pados|aunty|balcony|mohalla|diwali|holi|function|kalesh)\b/i,
    ],
  },
];

function detectTopic(text, selectedTopic = 'auto') {
  const normalizedSelected = (selectedTopic || 'auto').toLowerCase();
  if (normalizedSelected !== 'auto' && TOPIC_MAP[normalizedSelected]) {
    return TOPIC_MAP[normalizedSelected];
  }

  // Score each topic by number of distinct keyword matches so overlapping terms resolve cleanly
  let bestTopic = 'Other';
  let bestScore = 0;

  for (const entry of TOPIC_KEYWORDS) {
    let score = 0;
    for (const pattern of entry.patterns) {
      const globalPattern = new RegExp(
        pattern.source,
        pattern.flags.includes('g') ? pattern.flags : `${pattern.flags}g`
      );
      const matches = text.match(globalPattern);
      if (matches) {
        score += matches.length;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestTopic = entry.topic;
    }
  }

  return bestTopic;
}

function detectSituationType(text) {
  const lower = text.toLowerCase();

  // Failure / setback cues (exclude user actively rejecting a rishta)
  if (
    /(fail|failed|backlog|kam marks|low marks|less marks|layoff|laid off|fired|got rejected|was rejected|rejected me|rejected by|breakup|broke up|broke|loss|lost|ditch|scold|daant|pakda|caught|missed|cancelled)/i.test(
      lower
    )
  ) {
    return 'Failure';
  }

  // Achievement cues
  if (
    /(got promoted|promotion|placed|selected|cracked|cleared|topper|topped|won|award|hike|got a raise|got a bonus|offer letter|first salary|9[0-9]%|9\d\s*percent|scholarship|graduated|dream job|startup funded)/i.test(
      lower
    )
  ) {
    return 'Achievement';
  }

  // Uncertainty cues (questions/dilemmas take precedence over proposed options inside them)
  if (
    /(confused|confusing|don't know|dont know|whether i should|kya karu|kya karun|samajh nahi|unsure|stuck|not sure|dilemma|should i|kya sahi|pata nahi|\?)/i.test(
      lower
    )
  ) {
    return 'Uncertainty';
  }

  // Controversial opinion cues
  if (
    /\b(don't want to marry|do not want to get married|never marry|nahi karni|nahi karna|overrated|scam|unpopular|opinion|believe|shouldn't|should not|waste of|no kids|childfree|stop asking|none of their business|mind their own)\b/i.test(
      lower
    )
  ) {
    return 'Controversial opinion';
  }

  // Decision cues (explicit life actions)
  if (
    /\b(resign|resigned|quit|quitting|gap year|drop year|dropped out|moving out|moved out|shifted|switching jobs|starting a|started a|start kiya|start ki|khola|left my|leaving my|left the|chhod di|chhodi|rejected a rishta|rejecting a rishta|rejected an arranged|mana kar diya)\b/i.test(
      lower
    )
  ) {
    return 'Decision';
  }

  // Personal choice (habits, lifestyle, food, spending, preferences)
  return 'Personal choice';
}

function detectEmotionalContext(text, situationType) {
  const lower = text.toLowerCase();

  if (
    /\b(yay|excited|finally|happy|proud|thrilled|maza|achieved|cracked|promoted|dream|super happy|khush)\b/i.test(
      lower
    )
  ) {
    return 'Excitement';
  }

  if (
    /\b(annoyed|tired|fed up|pissed|frustrated|irritated|pak gaya|thak gaya|dimag kharab|bakwaas|hate|ugh|sick of|har baar)\b/i.test(
      lower
    )
  ) {
    return 'Frustration';
  }

  if (
    /\b(scared|nervous|dar|darr|tension|worried|anxious|anxiety|panic|stress|kya hoga|phat|caught|pakda)\b/i.test(
      lower
    )
  ) {
    return 'Anxiety';
  }

  if (
    /(confused|stuck|samajh nahi|kya karu|kya karun|unsure|dilemma|pata nahi|\?)/i.test(
      lower
    )
  ) {
    return 'Confusion';
  }

  if (situationType === 'Achievement') return 'Excitement';
  if (situationType === 'Uncertainty') return 'Confusion';
  if (situationType === 'Failure') return 'Anxiety';

  return 'Confidence';
}

function detectScenarioKey(text, topic, situationType) {
  const lower = text.toLowerCase();

  if (/\b(moving out|moved out|alag flat|separate flat|rented flat)\b/i.test(lower)) {
    return 'moving_out';
  }
  if (/\b(gap year|take a break|drop year|break le)\b/i.test(lower)) {
    return 'gap_year';
  }
  if (/\b(resign|resigned|quit|quitting|job chhod|job chhodi|naukri chhod|naukri chhodi|chhod di)\b/i.test(lower)) {
    return 'quit_job';
  }
  if (/\b(layoff|laid off|fired|job chali|retrenched)\b/i.test(lower)) {
    return 'layoff';
  }
  if (
    /\b(salary|ctc|package|kamai|kitna kamate)\b/i.test(lower) &&
    /\b(ask|asking|pooch|boundary|private|stop|none of their business)\b/i.test(lower)
  ) {
    return 'salary_privacy';
  }
  if (/\b(podcast|youtube|content|creator|startup|freelance|business|own business|side business|start kiya)\b/i.test(lower)) {
    return 'unconventional_career';
  }
  if (/\b(promoted|promotion|hike|got a raise|placed|offer|crore)\b/i.test(lower) && situationType === 'Achievement') {
    return 'career_achievement';
  }
  if (/(marks|percent|%|result|board|jee|neet|exam|cgpa)/i.test(lower)) {
    return situationType === 'Achievement' ? 'academic_achievement' : 'academic_setback';
  }
  if (/\b(never marry|no marriage|do not want to get married|don't want to get married|prefer staying single|shaadi nahi|shadi nahi|shaadi nhi|shadi nhi|childfree|no kids)\b/i.test(lower)) {
    return 'anti_marriage_stance';
  }
  if (/\b(rishta|biodata|arranged)\b/i.test(lower) && /\b(reject|rejected|mana|no|cancel)\b/i.test(lower)) {
    return 'reject_rishta';
  }
  if (/\b(breakup|broke up|ex)\b/i.test(lower)) {
    return 'breakup';
  }
  if (/\b(girlfriend|boyfriend|gf|bf|dating|date|live-in|live in|love marriage|crush)\b/i.test(lower)) {
    return 'dating_or_love';
  }
  if (/\b(iphone|macbook|bike|car|expensive|lakh|trip|goa|solo trip|concert)\b/i.test(lower)) {
    return 'big_spend_or_trip';
  }
  if (/\b(1 am|2 am|3 am|late night|midnight|zomato|swiggy|paneer|pizza|woke up|12 pm|1 pm)\b/i.test(lower)) {
    return 'late_night_habit';
  }
  if (/\b(tattoo|haircut|piercing|shorts|clothes|gym|dog|cat|pet)\b/i.test(lower)) {
    return 'appearance_or_pet';
  }
  if (/\b(whatsapp|aunty|balcony|neighbour|pados|bua|relative|taana|compare)\b/i.test(lower)) {
    return 'relative_clash';
  }

  // Topic + situationType fallbacks
  return `${topic.toLowerCase()}_${situationType.toLowerCase().replace(/\s+/g, '_')}`;
}

function buildMainConflict(topic, situationType, scenarioKey) {
  const conflicts = {
    moving_out:
      'Same city mein alag flat lena — elders isko independence nahi, ghar ke khane aur pyaar ka rejection samajhte hain.',
    gap_year:
      'Non-linear break lena — parivaar ke liye "mental rest" kuch nahi hota, unhe seedha resume gap aur shaadi ki tension dikhti hai.',
    quit_job:
      'Fixed monthly salary chhodna — bina agle offer letter ke resign karna khaandaan ki dictionary mein "bina parachute jump" hai.',
    layoff:
      'Job loss ke waqt fake sympathy vs asli comparison — log madad kam aur "maine bola tha stable field chuno" zyaada bolenge.',
    unconventional_career:
      'Traditional degree vs creator/startup path — jab tak TV ya akhbaar mein photo na aaye, elders isko sirf "timepass" maante hain.',
    career_achievement:
      'Goalpost shifting — khushi manane ke 5 minute baad hi "ab plot kab?" aur "cousin toh US mein hai" shuru ho jaata hai.',
    academic_achievement:
      'The 90% trap — ache marks pe bhi "bas 3% aur aa jaate" aur pados wale uncle ke bete se instant comparison.',
    academic_setback:
      'Marks ko family reputation se jodna — phone aur neend ko villian bana ke instant lecture mode activate.',
    anti_marriage_stance:
      'Shaadi ke sacred checklist ko seedha challenge — "aise kaise nahi karni?" panic in entire khaandaan.',
    reject_rishta:
      'Buzurgon ki pasand reject karna — log isko choice nahi, "zyaada padh-likh ke nakhre badhna" maante hain.',
    dating_or_love:
      'Secret romance vs sanskaar surveillance — padosi aur cousins pehle detective bante hain, phir witness.',
    breakup:
      'Personal heartbreak ko "distraction ka nateeja" aur instant arranged-marriage entry point bana dena.',
    salary_privacy:
      'Salary ko public property samajhna — boundary set karte hi log "ghamand aa gaya" tag laga dete hain.',
    big_spend_or_trip:
      'Apne paise kharch karna vs FD/plot mentality — har shock expense pe EMI aur savings ka audit.',
    late_night_habit:
      'Raat ki azaadi aur late routine — ghar mein 11 PM ke baad har cheez suspicious aur health-hazard ghoshit hoti hai.',
    appearance_or_pet:
      'Personal style ya pet choice — traditional expectations ke saamne har naya experiment "western hawa" lagta hai.',
    relative_clash:
      'Boundary rakhna vs "hum toh bas pooch rahe the" — sach bolte hi rude hone ka ilzaam lag jaata hai.',
  };

  if (conflicts[scenarioKey]) {
    return conflicts[scenarioKey];
  }

  const bySituation = {
    Achievement: `${topic} mein achi news aayi hai — par rishtedaar isko celebrate karne se pehle apne benchmark se compare karenge.`,
    Failure: `${topic} ka setback — log solution kam aur "pehle bataya hota toh aisa nahi hota" gyaan zyaada denge.`,
    Decision: `${topic} mein bada faisla — bina poori panchayat ki permission liye kadam uthane par full scrutiny.`,
    'Personal choice': `${topic} ki personal choice — "tumhari marzi" tab tak chalti hai jab tak 4 log dekh na lein.`,
    'Controversial opinion': `${topic} par seedha aur bold stand — traditional family group mein instant debate trigger.`,
    Uncertainty: `${topic} mein confusion — jahan tumhe clarity chahiye, wahan 6 log alag-alag life roadmap pakda denge.`,
  };

  return bySituation[situationType];
}

function mapToMemeCategory(topic, scenarioKey) {
  if (scenarioKey === 'late_night_habit' || scenarioKey === 'relative_clash' || scenarioKey === 'dating_or_love') {
    return 'gossip';
  }
  if (topic === 'Education') return 'education';
  if (topic === 'Career' || topic === 'Money') return 'career';
  if (topic === 'Marriage' || topic === 'Relationship') return 'marriage';
  if (topic === 'Lifestyle') return 'gossip';
  if (topic === 'Family') return 'family';
  return 'relatives';
}

function buildSituationSummary(text, topic, situationType, emotionalContext) {
  const clean = text.replace(/\s+/g, ' ').trim();
  const shortQuote = clean.length > 72 ? `${clean.slice(0, 71).trim()}…` : clean;

  const tonePhrases = {
    Excitement: 'khushi-khushi aur excitement mein',
    Frustration: 'kaafi pak ke aur frustration mein',
    Anxiety: 'thodi tension aur dar ke saath',
    Confusion: 'dilemma aur confusion mein',
    Confidence: 'full confidence ke saath',
  };

  const typePhrases = {
    Achievement: 'ek achievement share ki hai',
    Failure: 'ek setback ya mushkil situation batayi hai',
    Decision: 'ek bada faisla liya hai',
    'Personal choice': 'apni personal choice batayi hai',
    'Controversial opinion': 'ek bold aur controversial opinion rakha hai',
    Uncertainty: 'apna confusion aur sawaal saamne rakha hai',
  };

  return `Tumne ${topic} ke maamle mein ${tonePhrases[emotionalContext]} ${typePhrases[situationType]} ("${shortQuote}"). Ab dekho khaandaan ka radar kya pakadta hai.`;
}

export function extractCueSnippet(text) {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= 48) return clean;
  return `${clean.slice(0, 47).trim()}…`;
}

export function analyzeSituation(text, selectedTopic = 'auto') {
  const topic = detectTopic(text, selectedTopic);
  const situationType = detectSituationType(text);
  const emotionalContext = detectEmotionalContext(text, situationType);
  const scenarioKey = detectScenarioKey(text, topic, situationType);
  const mainConflict = buildMainConflict(topic, situationType, scenarioKey);
  const memeCategory = mapToMemeCategory(topic, scenarioKey);
  const summary = buildSituationSummary(
    text,
    topic,
    situationType,
    emotionalContext
  );

  return {
    topic,
    situationType,
    emotionalContext,
    scenarioKey,
    mainConflict,
    memeCategory,
    summary,
    cueSnippet: extractCueSnippet(text),
  };
}
