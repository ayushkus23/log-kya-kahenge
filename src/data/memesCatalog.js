export const MEME_CATEGORIES = [
  { id: 'family', label: 'Family' },
  { id: 'relatives', label: 'Relatives' },
  { id: 'career', label: 'Career' },
  { id: 'education', label: 'Education' },
  { id: 'marriage', label: 'Marriage' },
  { id: 'gossip', label: 'Gossip' },
];

export const MEME_CATALOG = [
  // Family (2 slots)
  {
    id: 'family-control-uday',
    category: 'family',
    templateName: 'Welcome – Control Uday, Control',
    reactionCaption:
      'Jab poore drawing room mein bawaal macha ho aur tum bas apni chai bacha rahe ho.',
    imagePath: '/memes/family/family-drama-control-uday.jpg',
    expectedLocation: 'public/memes/family/family-drama-control-uday.jpg',
    tone: 'orange',
  },
  {
    id: 'family-khatam-tata',
    category: 'family',
    templateName: 'Khatam, Tata, Bye-Bye',
    reactionCaption:
      'Tumhari weekend shanti jab Papa bolein: "Aaj ghar pe baith ke hisaab hoga."',
    imagePath: '/memes/family/khatam-tata-bye-bye.jpg',
    expectedLocation: 'public/memes/family/khatam-tata-bye-bye.jpg',
    tone: 'red',
  },

  // Relatives (2 slots)
  {
    id: 'relatives-gajab-beizzati',
    category: 'relatives',
    templateName: 'Panchayat – Gajab Beizzati Hai',
    reactionCaption:
      'Jab Bua Ji 15 mehmaanon ke saamne tumhara 2016 wala scorecard nikaal dein.',
    imagePath: '/memes/relatives/gajab-beizzati-hai.jpg',
    expectedLocation: 'public/memes/relatives/gajab-beizzati-hai.jpg',
    tone: 'red',
  },
  {
    id: 'relatives-dekh-raha-binod',
    category: 'relatives',
    templateName: 'Panchayat – Dekh Raha Hai Binod',
    reactionCaption:
      'Dekh raha hai Binod, kaise bina pooche poora khaandaan jury ban ke baith gaya.',
    imagePath: '/memes/relatives/dekh-raha-hai-binod.jpg',
    expectedLocation: 'public/memes/relatives/dekh-raha-hai-binod.jpg',
    tone: 'yellow',
  },

  // Career (2 slots)
  {
    id: 'career-paisa-hi-paisa',
    category: 'career',
    templateName: 'Hera Pheri – Paisa Hi Paisa Hoga',
    reactionCaption:
      'Mamaji jab tumhari pehli salary sunne ke agle hi minute 3 plot dikhane lag jayein.',
    imagePath: '/memes/career/hera-pheri-paisa-hi-paisa.jpg',
    expectedLocation: 'public/memes/career/hera-pheri-paisa-hi-paisa.jpg',
    tone: 'yellow',
  },
  {
    id: 'career-abhi-maza-aayega',
    category: 'career',
    templateName: 'Hera Pheri – Abhi Maza Aayega Na Bhidu',
    reactionCaption:
      'Cousin ka face jab tum bolo "Main job chhod ke podcast shuru kar raha hoon."',
    imagePath: '/memes/career/abhi-maza-aayega-na-bhidu.jpg',
    expectedLocation: 'public/memes/career/abhi-maza-aayega-na-bhidu.jpg',
    tone: 'orange',
  },

  // Education (2 slots)
  {
    id: 'education-all-izz-well',
    category: 'education',
    templateName: '3 Idiots – All Izz Well',
    reactionCaption:
      'Result wale din jab Tau Ji gate pe khade ho ke poochein: "Kitne percent aaye?"',
    imagePath: '/memes/education/3-idiots-all-izz-well.jpg',
    expectedLocation: 'public/memes/education/3-idiots-all-izz-well.jpg',
    tone: 'orange',
  },
  {
    id: 'education-tension-nahi',
    category: 'education',
    templateName: 'Munna Bhai – Bole Toh Tension Nahi Lene Ka',
    reactionCaption:
      'Sharma ji ke bete ke 99.4% sunne ke baad ghar mein chhaaya sannata.',
    imagePath: '/memes/education/munna-bhai-nahi-padhna.jpg',
    expectedLocation: 'public/memes/education/munna-bhai-nahi-padhna.jpg',
    tone: 'yellow',
  },

  // Marriage (2 slots)
  {
    id: 'marriage-chhoti-bacchi',
    category: 'marriage',
    templateName: 'Heropanti – Chhoti Bacchi Ho Kya',
    reactionCaption:
      'Jab 24 ki umar mein Bua Ji bol dein: "Ab toh shaadi ki age nikal rahi hai."',
    imagePath: '/memes/marriage/chhoti-bacchi-ho-kya.jpg',
    expectedLocation: 'public/memes/marriage/chhoti-bacchi-ho-kya.jpg',
    tone: 'red',
  },
  {
    id: 'marriage-seh-lenge-thoda',
    category: 'marriage',
    templateName: 'Welcome – Seh Lenge Thoda',
    reactionCaption:
      'Dadi Ji jab roz subah chai ke saath 4 naye biodata aur kundali pakda dein.',
    imagePath: '/memes/marriage/seh-lenge-thoda.jpg',
    expectedLocation: 'public/memes/marriage/seh-lenge-thoda.jpg',
    tone: 'orange',
  },

  // Gossip (2 slots)
  {
    id: 'gossip-kuch-toh-gadbad',
    category: 'gossip',
    templateName: 'CID – Kuch Toh Gadbad Hai Daya',
    reactionCaption:
      'Raat 11:45 PM pe main gate khulne par Pados Wali Aunty at her balcony:',
    imagePath: '/memes/gossip/cid-kuch-toh-gadbad-hai.jpg',
    expectedLocation: 'public/memes/gossip/cid-kuch-toh-gadbad-hai.jpg',
    tone: 'red',
  },
  {
    id: 'gossip-latest-news',
    category: 'gossip',
    templateName: 'Ye Toh Latest News Hai',
    reactionCaption:
      'Poore sector mein breaking news jab tum naye haircut ya late-night Zomato ke saath pakde jao.',
    imagePath: '/memes/gossip/ye-toh-latest-news-hai.jpg',
    expectedLocation: 'public/memes/gossip/ye-toh-latest-news-hai.jpg',
    tone: 'yellow',
  },
];

export function getRelevantMemes(category) {
  const primary = MEME_CATALOG.filter((meme) => meme.category === category);
  // Pair matched category memes with complementary relatives/family/gossip memes for a rich 4-card feed
  const secondaryCategory =
    category === 'relatives' ? 'family' : category === 'family' ? 'relatives' : 'relatives';
  const secondary = MEME_CATALOG.filter(
    (meme) => meme.category === secondaryCategory
  );
  return [...primary, ...secondary];
}
