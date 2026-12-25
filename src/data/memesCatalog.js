export const MEME_CATEGORIES = [
  { id: 'family', label: 'Family' },
  { id: 'relatives', label: 'Relatives' },
  { id: 'career', label: 'Career' },
  { id: 'education', label: 'Education' },
  { id: 'marriage', label: 'Marriage' },
  { id: 'gossip', label: 'Gossip' },
];

export const MEME_CATALOG = [
  // Family (3 real memes)
  {
    id: 'family-this-is-fine',
    category: 'family',
    templateName: 'This Is Fine',
    setupLine: 'Ghar pe bawaal aur Family Group mein 42 unread:',
    reactionCaption:
      'Main bas apni adrak wali chai peeke pretend kar raha hoon ki sab normal hai.',
    imagePath: '/memes/family/this-is-fine.jpg',
    expectedLocation: 'public/memes/family/this-is-fine.jpg',
    tone: 'orange',
  },
  {
    id: 'family-chopper-argument',
    category: 'family',
    templateName: 'American Chopper Argument',
    setupLine: 'Sunday lunch pe “Main alag flat le raha hoon” bolne ke 10 sec baad:',
    reactionCaption:
      '“Ghar ka khana bura lagta hai?” vs “Sirf office commute bachana hai!”',
    imagePath: '/memes/family/american-chopper-argument.jpg',
    expectedLocation: 'public/memes/family/american-chopper-argument.jpg',
    tone: 'red',
  },
  {
    id: 'family-grandma-internet',
    category: 'family',
    templateName: 'Grandma Finds The Internet',
    setupLine: 'Dadi Ji jab tumhara Instagram story ya YouTube channel pehli baar dekhein:',
    reactionCaption:
      '“Beta is chhote dabbe mein tu bol raha hai? Baal toh sahi kar leta!”',
    imagePath: '/memes/family/grandma-internet.jpg',
    expectedLocation: 'public/memes/family/grandma-internet.jpg',
    tone: 'yellow',
  },

  // Relatives (3 real memes)
  {
    id: 'relatives-woman-cat',
    category: 'relatives',
    templateName: 'Woman Yelling At Cat',
    setupLine: 'Bua Ji: “Chaar log kya kahenge?!”',
    reactionCaption:
      'Main (chup-chaap paneer khate hue): “Unhe jo kehna hai kehne do Bua Ji.”',
    imagePath: '/memes/relatives/woman-yelling-at-cat.jpg',
    expectedLocation: 'public/memes/relatives/woman-yelling-at-cat.jpg',
    tone: 'red',
  },
  {
    id: 'relatives-monkey-puppet',
    category: 'relatives',
    templateName: 'Monkey Puppet',
    setupLine: 'Jab Bua Ji poochein: “Beta naye job mein in-hand kitna milta hai?”',
    reactionCaption:
      'Me suddenly looking away aur chai mein biscuit dhoondhte hue.',
    imagePath: '/memes/relatives/monkey-puppet.jpg',
    expectedLocation: 'public/memes/relatives/monkey-puppet.jpg',
    tone: 'yellow',
  },
  {
    id: 'relatives-spiderman-pointing',
    category: 'relatives',
    templateName: 'Spider-Man Pointing',
    setupLine: 'Bua Ji aur Pados Wali Aunty when gossip leaks in the colony:',
    reactionCaption:
      '“Maine kisi ko nahi bataya!” — “Maine bhi bas apni behan ko bataya tha!”',
    imagePath: '/memes/relatives/spiderman-pointing.jpg',
    expectedLocation: 'public/memes/relatives/spiderman-pointing.jpg',
    tone: 'orange',
  },

  // Career (3 real memes)
  {
    id: 'career-uno-draw-25',
    category: 'career',
    templateName: 'UNO Draw 25 Cards',
    setupLine: 'Mamaji ko bina “fixed salary” bole apna startup/creator kaam samjhao:',
    reactionCaption:
      'Ya phir Draw 25 cards (aur 40-minute SIP lecture free mein suno).',
    imagePath: '/memes/career/uno-draw-25.jpg',
    expectedLocation: 'public/memes/career/uno-draw-25.jpg',
    tone: 'orange',
  },
  {
    id: 'career-harold',
    category: 'career',
    templateName: 'Hide the Pain Harold',
    setupLine: 'Promotion milne par smiling, jab Mamaji bolte hain:',
    reactionCaption:
      '“Bahut badhiya beta! Bas ab flat ki EMI aur onsite kab ja rahe ho?”',
    imagePath: '/memes/career/hide-the-pain-harold.jpg',
    expectedLocation: 'public/memes/career/hide-the-pain-harold.jpg',
    tone: 'yellow',
  },
  {
    id: 'career-two-buttons',
    category: 'career',
    templateName: 'Two Buttons',
    setupLine: 'Button 1: Apna Dream Career | Button 2: Rishtedaaron Ki Shanti',
    reactionCaption:
      'Har Indian youth on Sunday evening trying to explain resignation.',
    imagePath: '/memes/career/two-buttons.jpg',
    expectedLocation: 'public/memes/career/two-buttons.jpg',
    tone: 'red',
  },

  // Education (3 real memes)
  {
    id: 'education-panik-kalm',
    category: 'education',
    templateName: 'Panik Kalm Panik',
    setupLine: 'Result aaya (PANIK) → 92% aaye (KALM) → Bua: “Bas 3% aur?” (PANIK)',
    reactionCaption:
      'Goals kabhi khatam nahi hote jab tak pados wale uncle ke bete ke 98% aa rahe hain.',
    imagePath: '/memes/education/panik-kalm-panik.png',
    expectedLocation: 'public/memes/education/panik-kalm-panik.png',
    tone: 'red',
  },
  {
    id: 'education-anakin-padme',
    category: 'education',
    templateName: 'Anakin Padme 4 Panel',
    setupLine: 'Main: “I am taking a 1-year break.” | Tau Ji: “For UPSC prep, right?”',
    reactionCaption:
      'Main (staring silently): “Haan… haan bas clarity aur mental peace ke liye.”',
    imagePath: '/memes/education/anakin-padme.png',
    expectedLocation: 'public/memes/education/anakin-padme.png',
    tone: 'orange',
  },
  {
    id: 'education-sad-pablo',
    category: 'education',
    templateName: 'Sad Pablo Escobar',
    setupLine: 'Exam result / backlog aane ke baad ghar ka dining table:',
    reactionCaption:
      'Tau Ji bole “Phone chhod ke subah 4 baje utho” aur Wi-Fi band kar diya.',
    imagePath: '/memes/education/sad-pablo-escobar.jpg',
    expectedLocation: 'public/memes/education/sad-pablo-escobar.jpg',
    tone: 'yellow',
  },

  // Marriage (3 real memes)
  {
    id: 'marriage-waiting-skeleton',
    category: 'marriage',
    templateName: 'Waiting Skeleton',
    setupLine: 'Woh din jab relatives pooche bina chod dein:',
    reactionCaption:
      '“Beta shaadi kab kar rahe ho? Ab toh umar nikal rahi hai.”',
    imagePath: '/memes/marriage/waiting-skeleton.jpg',
    expectedLocation: 'public/memes/marriage/waiting-skeleton.jpg',
    tone: 'red',
  },
  {
    id: 'marriage-running-balloon',
    category: 'marriage',
    templateName: 'Running Away Balloon',
    setupLine: 'Tumhari peaceful single life vs Dadi Ji with 6 new kundalis:',
    reactionCaption:
      '“Bas ek baar photo dekh le beta, ladka/ladki bahut sanskaari hai!”',
    imagePath: '/memes/marriage/running-away-balloon.jpg',
    expectedLocation: 'public/memes/marriage/running-away-balloon.jpg',
    tone: 'orange',
  },
  {
    id: 'marriage-friendship-ended',
    category: 'marriage',
    templateName: 'Friendship Ended',
    setupLine: 'Ek arranged rishta reject karne ke 5 minute baad:',
    reactionCaption:
      'Friendship ended with Weekend Peace — now 7 PDF Biodatas are my best friend.',
    imagePath: '/memes/marriage/friendship-ended.jpg',
    expectedLocation: 'public/memes/marriage/friendship-ended.jpg',
    tone: 'yellow',
  },

  // Gossip (3 real memes)
  {
    id: 'gossip-squidward-window',
    category: 'gossip',
    templateName: 'Squidward Window',
    setupLine: 'Raat 11:45 PM pe gate khulne par Pados Wali Aunty:',
    reactionCaption:
      'Balcony ke parde ke peeche se 4K zoom on your late-night delivery.',
    imagePath: '/memes/gossip/squidward-window.jpg',
    expectedLocation: 'public/memes/gossip/squidward-window.jpg',
    tone: 'red',
  },
  {
    id: 'gossip-disaster-girl',
    category: 'gossip',
    templateName: 'Disaster Girl',
    setupLine: 'Cousin tumhara private screenshot Family Group mein daal ke:',
    reactionCaption:
      '“Mummy dekho bhaiya kya kar raha hai” — aur khud chupke se popcorn khate hue.',
    imagePath: '/memes/gossip/disaster-girl.jpg',
    expectedLocation: 'public/memes/gossip/disaster-girl.jpg',
    tone: 'orange',
  },
  {
    id: 'gossip-charlie-conspiracy',
    category: 'gossip',
    templateName: 'Charlie Conspiracy',
    setupLine: 'Bua Ji connecting your 2019 Instagram like to yesterday’s haircut:',
    reactionCaption:
      '“Sab samajh aa raha hai mujhe, koi chhota bachha nahi hoon main!”',
    imagePath: '/memes/gossip/charlie-conspiracy.jpg',
    expectedLocation: 'public/memes/gossip/charlie-conspiracy.jpg',
    tone: 'yellow',
  },
];

const SCENARIO_TO_MEME_ID = {
  moving_out: 'family-chopper-argument',
  gap_year: 'education-anakin-padme',
  quit_job: 'career-two-buttons',
  layoff: 'family-this-is-fine',
  unconventional_career: 'career-uno-draw-25',
  career_achievement: 'career-harold',
  academic_achievement: 'education-panik-kalm',
  academic_setback: 'education-sad-pablo',
  anti_marriage_stance: 'marriage-waiting-skeleton',
  reject_rishta: 'marriage-friendship-ended',
  dating_or_love: 'gossip-squidward-window',
  breakup: 'family-this-is-fine',
  salary_privacy: 'relatives-monkey-puppet',
  big_spend_or_trip: 'relatives-woman-cat',
  late_night_habit: 'gossip-squidward-window',
  appearance_or_pet: 'family-grandma-internet',
  relative_clash: 'gossip-disaster-girl',
};

export function getRelevantMemes(category, scenarioKey = '') {
  const primary = MEME_CATALOG.filter((meme) => meme.category === category);
  const secondaryCategory = category === 'relatives' ? 'family' : 'relatives';
  const secondary = MEME_CATALOG.filter(
    (meme) => meme.category === secondaryCategory
  );

  const combined = [...primary, ...secondary];
  const preferredId = SCENARIO_TO_MEME_ID[scenarioKey];
  if (preferredId) {
    const preferred = MEME_CATALOG.find((m) => m.id === preferredId);
    if (preferred) {
      return [preferred, ...combined.filter((m) => m.id !== preferred.id)];
    }
  }

  return combined;
}
