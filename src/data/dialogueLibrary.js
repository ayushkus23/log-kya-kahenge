// PHASE 2, 3, 4: Character Profiles, Generic Funny Titles & Short Punchy Hinglish Dialogue Library
// Zero specific surnames, zero caste/religion/community references — pure relatable family satire.

export const CHARACTER_META = {
  bua: {
    id: 'bua',
    name: 'Bua Ji',
    initials: 'BJ',
    role: 'Taana & Comparison Desk',
    tone: 'red',
  },
  mamaji: {
    id: 'mamaji',
    name: 'Mamaji',
    initials: 'MJ',
    role: 'Unsolicited Advice CEO',
    tone: 'orange',
  },
  dadi: {
    id: 'dadi',
    name: 'Dadi Ji',
    initials: 'DJ',
    role: 'Emotional Guilt-Trip Specialist',
    tone: 'yellow',
  },
  tauji: {
    id: 'tauji',
    name: 'Tau Ji',
    initials: 'TJ',
    role: 'Rishtedaar Sena Chief',
    tone: 'black',
  },
  aunty: {
    id: 'aunty',
    name: 'Pados Wali Aunty',
    initials: 'PA',
    role: 'Colony Gossip Bureau',
    tone: 'red',
  },
  cousin: {
    id: 'cousin',
    name: 'Cousin',
    initials: 'CZ',
    role: 'Sarcastic Reality Checker',
    tone: 'orange',
  },
};

// Non-boring fallback taana pool (used if no specific cue matches or anything falls back)
export const FALLBACK_TAANAS = [
  {
    speaker: 'Bua Ji',
    angle: 'Taana',
    text: '“Humne toh bas bhale ke liye poocha tha beta — ab sach sunke bura lag gaya kya? 🙄”',
  },
  {
    speaker: 'Mamaji',
    angle: 'Comparison',
    text: '“Pados wale uncle ka beta toh sab kuch time pe kar raha hai, tumhara plan abhi bhi loading pe hai?”',
  },
  {
    speaker: 'Tau Ji',
    angle: 'Pehle Hi Kaha Tha',
    text: '“Hum toh pehle hi keh rahe the seedhe raaste chalo, par tumne suna kab hamari baat? 😤”',
  },
  {
    speaker: 'Dadi Ji',
    angle: 'Guilt-Trip',
    text: '“Aajkal ke bachche apni marzi karte hain… hum buzurgon se kaun poochta hai beta!”',
  },
];

export const SCENARIO_TEMPLATES = {
  career_achievement: {
    relatives: ['bua', 'mamaji', 'cousin'],
    reasonForSelection:
      'Promotion sunte hi Bua Ji comparison laayengi, Mamaji EMI gyaan denge, aur Cousin goalpost shift pakdega.',
    heroReplies: [
      {
        speaker: 'Bua Ji',
        angle: 'Comparison',
        text: '“Promotion badhiya hai beta, par pados wale uncle ka beta toh 2 saal pehle hi VP ban gaya tha! 🙄”',
      },
      {
        speaker: 'Mamaji',
        angle: 'Unsolicited Advice',
        text: '“Salary badh gayi? Ab coffee mein mat udaana — kal se plot ya FD ki EMI shuru karo!”',
      },
      {
        speaker: 'Cousin',
        angle: 'Sarcasm',
        text: '“Bhai 5 minute ki taali baj gayi, ab agle 5 minute mein ‘shaadi kab’ wala sawaal incoming hai 💅”',
      },
    ],
    dialogues: {
      bua: {
        badge: 'GOALPOST SHIFT',
        dialogue:
          '“Promotion toh theek hai beta, par pados wale uncle ka beta toh 2 saal pehle hi VP ban gaya tha! 🙄”',
        tag: 'Next question: Exact CTC?',
      },
      mamaji: {
        badge: 'EMI GYAAN',
        dialogue:
          '“Salary badhi hai toh show-off mat karna — kal se plot ki EMI chalu karo, tabhi settlement maani jaati hai!”',
        tag: 'Unsolicited finance plan',
      },
      cousin: {
        badge: 'REALITY CHECK',
        dialogue:
          '“Bhai 4 minute ki tareef enjoy kar le, abhi Bua ‘toh shaadi kab?’ bolke mood reset karne wali hain 💅”',
        tag: 'Certified sibling warning',
      },
    },
    whatsapp: [
      { sender: 'cousin', text: 'Guys good news! Mithai mangwao aaj toh 🎉' },
      { sender: 'bua', text: 'Mubarak ho beta!! Waise exact hike kitna mila aur abroad kab ja rahe ho?' },
      { sender: 'mamaji', text: 'Shabaash! Ab tax aur investment plan ke liye shaam ko call karna.' },
    ],
    quickReplies: [
      {
        id: 'humble',
        userLabel: 'Bas chhota sa milestone hai 🙏',
        userMessage: 'Bas sabki dua hai, chhota sa step hai abhi.',
        replySender: 'mamaji',
        replyText: '“Chhota step nahi, ab agle 6 mahine mein double jump maarna hai!”',
      },
      {
        id: 'treat',
        userLabel: 'Chalo sabko kaju katli khilata hoon!',
        userMessage: 'Sabke liye mithai bhej raha hoon ghar pe!',
        replySender: 'cousin',
        replyText: '“Smart move bro, mithai se taane 2 ghante delay kar diye 😂”',
      },
    ],
    finalPunchline:
      'Desi families mein success ki expiry date 10 minute hoti hai — uske baad seedha “ab aage kya?” shuru ho jaata hai.',
    comebacks: [
      {
        strategy: 'Tactical Underreport',
        text: '“Bas dal-roti chal jaati hai ji, mehangai mein kya hi bachta hai!”',
      },
      {
        strategy: 'Grey Rock',
        text: '“HR policy ke hisaab se exact figures share karna mana hai.”',
      },
      {
        strategy: 'Topic Flip',
        text: '“Mera chhodo, aap batao aapke bete ka naya package kab lag raha hai?”',
      },
    ],
  },

  academic_achievement: {
    relatives: ['bua', 'dadi', 'cousin'],
    reasonForSelection:
      'Ache marks pe Bua Ji 3% aur maangengi, Dadi emotional care dikhayengi, aur Cousin comparison expose karega.',
    heroReplies: [
      {
        speaker: 'Bua Ji',
        angle: 'Comparison',
        text: '“Itne ache marks aaye hain? Bas 3% aur aa jaate toh colony topper ban jaate beta! 🙄”',
      },
      {
        speaker: 'Dadi Ji',
        angle: 'Guilt-Trip Care',
        text: '“First aaye ho par shakal dekho kitni utri hui hai — aaj besan ke laddoo kha ke hi sona!”',
      },
      {
        speaker: 'Cousin',
        angle: 'Sarcasm',
        text: '“90+ laake bhi ghar pe aisa lag raha hai jaise grace marks se pass hue hon 💀”',
      },
    ],
    dialogues: {
      bua: {
        badge: 'THE 3% GAP',
        dialogue:
          '“Wah beta, bahut badhiya! Bas 3% aur aa jaate toh pados wale uncle ke bete jitne ho jaate na 🙄”',
        tag: 'Never quite enough',
      },
      dadi: {
        badge: 'SWEET WORRY',
        dialogue:
          '“Mera bachha pass ho gaya! Par padhai mein itna patla ho gaya hai, aaj double ghee ke paranthe khaana!”',
        tag: 'Celebration = Force-feeding',
      },
      cousin: {
        badge: 'REALITY CHECK',
        dialogue:
          '“90+ laake bhi ghar pe aisa sannata hai jaise fail ho gaya ho — bhai tu apna celebration khud kar le 💅”',
        tag: 'Sibling truth',
      },
    },
    whatsapp: [
      { sender: 'dadi', text: 'Bhagwan ka shukar hai! Mera bachha bahut mehnat karta hai ❤️' },
      { sender: 'bua', text: 'Congrats beta! Waise colony topper ke kitne aaye is baar? 98% suna hai?' },
      { sender: 'cousin', text: 'Bua aapka calculator kharab hai kya, iske marks already top 5% mein hain 🙄' },
    ],
    quickReplies: [
      {
        id: 'tough',
        userLabel: 'Board aur marking alag thi Bua Ji',
        userMessage: 'Is baar paper bahut tough tha, cutoff clear ho gaya!',
        replySender: 'bua',
        replyText: '“Haan beta sab aisa hi bolte hain, ab entrance pe focus karo.”',
      },
    ],
    finalPunchline:
      'Chahe 94% aaye ya 98%, Rishtedaar Sena ke liye “bas thoda sa aur” hamesha baaki rehta hai.',
    comebacks: [
      {
        strategy: 'Polite Deflect',
        text: '“Cutoff aaram se clear hai ji, ab next entrance pe focus hai.”',
      },
      {
        strategy: 'Reverse Card',
        text: '“Haan Bua, aapke time pe toh 60% pe bhi mithai batti thi na?”',
      },
    ],
  },

  academic_setback: {
    relatives: ['mamaji', 'tauji', 'dadi', 'cousin'],
    reasonForSelection:
      'Exam setback pe Tau Ji phone ko dosh denge, Mamaji backup exam bhejenge, Dadi dilasa dengi, aur Cousin saath khada rahega.',
    heroReplies: [
      {
        speaker: 'Tau Ji',
        angle: 'Pehle Hi Kaha Tha',
        text: '“Hum toh pehle hi keh rahe the raat bhar phone chalane se yahi hoga — par tumne suna kab hamari baat? 😤”',
      },
      {
        speaker: 'Mamaji',
        angle: 'Unsolicited Advice',
        text: '“Koi nahi beta, ek exam se kya hota hai — maine 5 government job ke form bheje hain, bhar do!”',
      },
      {
        speaker: 'Dadi Ji',
        angle: 'Emotional Shield',
        text: '“Sab chup ho jaao! Mera bachha machine thodi hai jo har baar first aaye? Kal phir try kar beta.”',
      },
    ],
    dialogues: {
      tauji: {
        badge: 'PHONE IS VILLAIN',
        dialogue:
          '“Hum toh pehle hi keh rahe the raat ko phone chhodo, par tumne suna kab hamari baat? 😤”',
        tag: 'Diagnosis: Too much mobile',
      },
      mamaji: {
        badge: 'PLAN B OVERLOAD',
        dialogue:
          '“Koi baat nahi! Par ab private line chhodo — bank aur sarkari exam ke 6 form bheje hain, woh bhar do.”',
        tag: 'Instant career redirect',
      },
      dadi: {
        badge: 'SOFT SHIELD',
        dialogue:
          '“Mera bachha machine thodi hai jo har baar top kare? Tension mat le, garam doodh pi aur kal phir lag ja!”',
        tag: 'Wholesome Dadi shield',
      },
      cousin: {
        badge: 'SOLIDARITY',
        dialogue:
          '“Bro inke lectures mute kar — 2 saal baad kisi ko teri marksheet ka colour bhi yaad nahi hoga 💅”',
        tag: 'Moral rescue',
      },
    },
    whatsapp: [
      { sender: 'tauji', text: 'Result dekha. Phone aur neend kam karo, tabhi number aayenge.' },
      { sender: 'mamaji', text: '4 backup exam links bheje hain, shaam ko dekh lena.' },
      { sender: 'dadi', text: 'Koi bachhe pe pressure mat daalo! Sab theek karega mera bachha.' },
    ],
    quickReplies: [
      {
        id: 'plan',
        userLabel: 'Next attempt ka plan ready hai',
        userMessage: 'Galti samajh aa gayi hai, next attempt mein improve karunga.',
        replySender: 'tauji',
        replyText: '“Good. Timetable follow karo, hum sab saath hain.”',
      },
    ],
    finalPunchline:
      'Ek paper kharab hone pe 4 log tumhe bina maange 12 naye career plans samjhane aa jaate hain.',
    comebacks: [
      {
        strategy: 'Calm Boundary',
        text: '“Maine mistake analyze kar li hai, next attempt ka plan clear hai.”',
      },
      {
        strategy: 'Grey Rock',
        text: '“Ji bilkul, abhi improvement pe hi kaam chal raha hai.”',
      },
    ],
  },

  quit_job: {
    relatives: ['mamaji', 'tauji', 'bua', 'cousin'],
    reasonForSelection:
      'Naukri chhodne par Mamaji padosi comparison laayenge, Tau Ji stability lecture denge, Bua reason khodengi, aur Cousin peace support karega.',
    heroReplies: [
      {
        speaker: 'Mamaji',
        angle: 'Comparison',
        text: '“Arre beta, pados wale uncle ka beta toh CEO ban gaya, tum naukri hi chhod rahe ho? 🙄”',
      },
      {
        speaker: 'Tau Ji',
        angle: 'Pehle Hi Kaha Tha',
        text: '“Hum toh pehle hi keh rahe the stable job mat chhodo — bina parachute ke koodna koi bahaduri hai? 😤”',
      },
      {
        speaker: 'Bua Ji',
        angle: 'Taana',
        text: '“Achi khaasi salary chhod ke ghar baith gaye? Ab log kya kahenge beta!”',
      },
    ],
    dialogues: {
      mamaji: {
        badge: 'PADOSI COMPARISON',
        dialogue:
          '“Arre beta, pados wale uncle ka beta toh CEO ban gaya, tum naukri hi chhod rahe ho? 🙄”',
        tag: 'Instant comparison sting',
      },
      tauji: {
        badge: 'PEHLE HI KAHA THA',
        dialogue:
          '“Hum toh keh rahe the bina dusre offer ke resign mat karo — par tumne suna kab hamari baat? 😤”',
        tag: 'Security panic',
      },
      bua: {
        badge: 'CURIOUS TAANA',
        dialogue:
          '“Boss se jhagda hua ya khud hi mann bhar gaya? Achi-khaasi MNC job koi aise hi chhodta hai kya!”',
        tag: 'Hunting for masala',
      },
      cousin: {
        badge: 'MENTAL PEACE',
        dialogue:
          '“Toxic boss se bhaagna inko samajh nahi aayega bro — tu chill kar aur 2 din relatives ke calls mute rakh 💅”',
        tag: 'Real sibling support',
      },
    },
    whatsapp: [
      { sender: 'bua', text: 'Suna hai job chhod di? Sab theek toh hai na? Kya hua office mein?' },
      { sender: 'mamaji', text: 'Pados wale uncle ka beta dekho kitna stable hai — turant dusri jagah apply karo!' },
      { sender: 'tauji', text: 'Ghar baithne se pehle humse ek baar pooch toh liya hota.' },
      { sender: 'cousin', text: 'Let them breathe guys, mental peace bhi koi cheez hoti hai 🙄' },
    ],
    quickReplies: [
      {
        id: 'interviews',
        userLabel: 'Interviews already chal rahe hain!',
        userMessage: 'Tension mat lo, 3 interviews already pipeline mein hain.',
        replySender: 'mamaji',
        replyText: '“Chalo yeh sunke thoda chain mila — offer aaye toh pehle dikhana!”',
      },
    ],
    finalPunchline:
      'Rishtedaar Sena ke hisaab se toxic job bhi “kam se kam 1 tarikh ko salary toh aati thi” category mein aati hai.',
    comebacks: [
      {
        strategy: 'Confident Reassure',
        text: '“Better offer aur mental peace ke liye switch kar raha hoon, savings sorted hain.”',
      },
      {
        strategy: 'Reverse Card',
        text: '“Aajkal ek company mein 30 saal koi nahi baithta Mamaji, switch se hi growth hoti hai!”',
      },
    ],
  },

  gap_year: {
    relatives: ['mamaji', 'tauji', 'bua', 'dadi'],
    reasonForSelection:
      'Gap year sunte hi Rishtedaar Sena ko career gap aur shaadi timeline ki chinta lag jaati hai.',
    heroReplies: [
      {
        speaker: 'Bua Ji',
        angle: 'Guilt-Trip',
        text: '“Ek saal ghar baith ke kya karoge beta? Tumhare saath wale toh sab settle ho jayenge! 🙄”',
      },
      {
        speaker: 'Tau Ji',
        angle: 'Pehle Hi Kaha Tha',
        text: '“Aajkal ‘break’ ka fashion chal gaya hai — humare time mein toh bina ruke kaam karte the! 😤”',
      },
    ],
    dialogues: {
      bua: {
        badge: 'CLOCK TICKING',
        dialogue:
          '“Ek saal ghar baithoge toh log kya kahenge? Tumhare saath wale toh sab aage nikal jayenge! 🙄”',
        tag: 'Timeline anxiety',
      },
      mamaji: {
        badge: 'CV GAP FEAR',
        dialogue:
          '“HR ko 1 saal ka gap pasand nahi aata beta — kam se kam koi certificate toh saath mein kar lo!”',
        tag: 'LinkedIn panic',
      },
      tauji: {
        badge: 'DISCIPLINE LECTURE',
        dialogue:
          '“15 din ghoom aao par poora saal break? Bina daily target ke aadat kharab ho jayegi 😤”',
        tag: 'Strict routine order',
      },
      dadi: {
        badge: 'WARM CARE',
        dialogue:
          '“Chalo koi nahi, ek saal ghar ka taja khana toh khayega — bas din bhar kamre mein band mat rehna!”',
        tag: 'Dadi comfort',
      },
    },
    whatsapp: [
      { sender: 'bua', text: 'Gap year matlab poora saal chutti pe rehna hota hai kya?' },
      { sender: 'mamaji', text: 'Maine ek online course bheja hai, gap mein kam se kam yeh kar lo.' },
      { sender: 'dadi', text: 'Thak gaya hoga bachha, thoda aaram karne do!' },
    ],
    quickReplies: [
      {
        id: 'prep',
        userLabel: 'Focused prep ke liye break hai!',
        userMessage: 'Timepass nahi, proper prep aur skill upgrade ka roadmap ready hai.',
        replySender: 'tauji',
        replyText: '“Proper plan hai toh theek hai, bas mahine ka hisaab rakhna.”',
      },
    ],
    finalPunchline:
      'Tum isko “clarity aur mental reset” bolte ho, rishtedaar isko “ek saal barbaad” naam dete hain.',
    comebacks: [
      {
        strategy: 'Reframe as Prep',
        text: '“Gap nahi hai ji, dedicated exam aur portfolio prep chal rahi hai.”',
      },
      {
        strategy: 'Grey Rock',
        text: '“6-month structured plan pe kaam chal raha hai, result ke baad batata hoon.”',
      },
    ],
  },

  layoff: {
    relatives: ['mamaji', 'dadi', 'cousin'],
    reasonForSelection:
      'Layoff mein unnecessary taana chhod ke Mamaji advice, Dadi support, aur Cousin practical hack dete hain.',
    heroReplies: [
      {
        speaker: 'Mamaji',
        angle: 'Pehle Hi Kaha Tha',
        text: '“Isliye kehte the private chhod ke sarkari ya stable kaam karo — khair CV bhejo, dekhta hoon.”',
      },
      {
        speaker: 'Cousin',
        angle: 'Survival Hack',
        text: '“Bro company ne cost-cutting ki hai, teri galti nahi — bas Bua ko mat batana warna sympathy lecture shuru ho jayega 💅”',
      },
    ],
    dialogues: {
      mamaji: {
        badge: 'STABILITY LECTURE',
        dialogue:
          '“Private sector mein yahi risk hota hai beta — khair ghabrao mat, apna resume bhejo main 2 contacts mein dekhta hoon.”',
        tag: 'Half lecture, half help',
      },
      dadi: {
        badge: 'PURE COMFORT',
        dialogue:
          '“Naukri aaj gayi toh kal dusri mil jayegi beta — apna dil chhota mat kar, ghar mein sab saath hain.”',
        tag: 'Zero judgement',
      },
      cousin: {
        badge: 'REAL BACKUP',
        dialogue:
          '“Company ki restructuring thi bro, teri galti nahi! Bua ko sirf ‘project switch ho raha hai’ bol dena 💅”',
        tag: 'Smart privacy hack',
      },
    },
    whatsapp: [
      { sender: 'dadi', text: 'Bilkul ghabrana mat beta, sabke saath ups-downs aate hain ❤️' },
      { sender: 'mamaji', text: 'Resume update karke bhejo, main apne circle mein forward karta hoon.' },
      { sender: 'cousin', text: 'Mera referral link le le bhai, kal hi apply kar de!' },
    ],
    quickReplies: [
      {
        id: 'thanks',
        userLabel: 'Thanks, updated CV bhej raha hoon',
        userMessage: 'Thanks Dadi aur Mamaji, updated CV shaam tak bhejta hoon.',
        replySender: 'mamaji',
        replyText: '“Bilkul, roz apply karte raho — jaldi set ho jayega.”',
      },
    ],
    finalPunchline:
      'Global market crash ho tab bhi relatives poochte hain: “Waise tumne manager ko kuch ulta toh nahi bola tha?”',
    comebacks: [
      {
        strategy: 'Corporate Spin',
        text: '“Team restructure hui hai with severance — naye interviews already schedule ho rahe hain.”',
      },
      {
        strategy: 'Grey Rock',
        text: '“Transition phase chal raha hai, kuch achi companies se baat chal rahi hai.”',
      },
    ],
  },

  unconventional_career: {
    relatives: ['tauji', 'mamaji', 'dadi', 'cousin'],
    reasonForSelection:
      'Business, startup ya creator path pe Tau Ji aur Mamaji shock mein aate hain, Dadi confuse hoti hain, aur Cousin sach bolta hai.',
    heroReplies: [
      {
        speaker: 'Tau Ji',
        angle: 'Pehle Hi Kaha Tha',
        text: '“Business?! Hum toh keh rahe the stable naukri karo, par tumne suna kab hamari baat? 😤”',
      },
      {
        speaker: 'Mamaji',
        angle: 'Comparison',
        text: '“Pados wale uncle ka beta mahine ki fixed salary laata hai — tum yeh naya experiment kyun kar rahe ho? 🙄”',
      },
      {
        speaker: 'Cousin',
        angle: 'Sarcasm',
        text: '“Jab tak pehla ₹1 lakh profit ghar nahi aata tab tak inke liye yeh ‘phone pe timepass’ hi rahega bro 💅”',
      },
    ],
    dialogues: {
      tauji: {
        badge: 'STABLE NAUKRI?!',
        dialogue:
          '“Business?! Hum toh keh rahe the stable naukri karo, par tumne suna kab hamari baat? 😤”',
        tag: 'Risk intolerance: 100%',
      },
      mamaji: {
        badge: 'PROFIT AUDIT',
        dialogue:
          '“Shauk theek hai beta, par pados wale uncle ke bete ki tarah har mahine fixed salary kaise aayegi? 🙄”',
        tag: 'Wants monthly guarantee',
      },
      dadi: {
        badge: 'SWEET CONFUSION',
        dialogue:
          '“Achha kaam hai beta, bas jab TV ya akhbaar mein photo aaye toh padosiyon ko zaroor dikhana!”',
        tag: 'Wholesome Dadi logic',
      },
      cousin: {
        badge: 'REALITY CHECK',
        dialogue:
          '“Jab tak pehla bada cheque nahi dikhega, tab tak elders isko ‘hobby’ hi bolenge — tu laga reh! 💅”',
        tag: 'Gen-Z ally',
      },
    },
    whatsapp: [
      { sender: 'tauji', text: 'Business?! Hum toh keh rahe the achi naukri karo — bina soche kood gaye?' },
      { sender: 'mamaji', text: 'Backup mein ek part-time job toh rakho kam se kam!' },
      { sender: 'dadi', text: 'Kaam chhota ho ya bada, bas mehnat aur time pe khana mat bhoolna beta.' },
    ],
    quickReplies: [
      {
        id: 'clients',
        userLabel: 'Proper clients aur revenue model ready hai!',
        userMessage: 'Hawa mein nahi kiya Tau Ji, proper business plan aur clients ready hain!',
        replySender: 'tauji',
        replyText: '“Plan aur hisaab pakka hai toh theek hai — ab result dikha ke sabko chup karao.”',
      },
    ],
    finalPunchline:
      'Jab tak rishtedaaron ko tumhara business samajh nahi aata, tab tak woh usse “naya shauk” hi kehte hain.',
    comebacks: [
      {
        strategy: 'Boring Translation',
        text: '“Digital consulting aur B2B services ka kaam hai Ji, proper GST aur clients ke saath.”',
      },
      {
        strategy: 'Reverse Card',
        text: '“Aaj har badi company aise hi shuru hui thi Uncle — thoda risk toh lena padta hai!”',
      },
    ],
  },

  moving_out: {
    relatives: ['dadi', 'bua', 'tauji', 'cousin'],
    reasonForSelection:
      'Alag flat lene par Dadi emotional hoti hain, Bua drama dhoondhti hain, Tau Ji rent calculate karte hain, aur Cousin jealous hota hai.',
    heroReplies: [
      {
        speaker: 'Dadi Ji',
        angle: 'Guilt-Trip',
        text: '“Ghar mein kya kami thi beta jo rent pe rehna hai — kya ab ghar ka khana bura lagne laga? 🥺”',
      },
      {
        speaker: 'Bua Ji',
        angle: 'Taana',
        text: '“Same city mein alag flat?! Ghar mein kisi se jhagda hua hai kya… ya koi raaz hai? 🙄”',
      },
    ],
    dialogues: {
      dadi: {
        badge: 'EMOTIONAL GUILT',
        dialogue:
          '“Ghar mein kya kami thi beta jo kiraye pe rehna hai — kya humara pyaar aur ghar ka khana kam pad gaya?”',
        tag: 'Guilt level: Max',
      },
      bua: {
        badge: 'DRAMA RADAR',
        dialogue:
          '“Same city mein alag flat?! Log kya kahenge — ghar mein koi baat hui hai kya? 🙄”',
        tag: 'Suspecting secret life',
      },
      tauji: {
        badge: 'RENT MATH',
        dialogue:
          '“Har mahine ₹25,000 kiraya phookna samajhdaari nahi hai — wahi paisa ghar pe bacha ke rakho 😤”',
        tag: 'Pure math logic',
      },
      cousin: {
        badge: 'PURE ENVY',
        dialogue:
          '“Bhai tu toh azaad ho gaya! Mujhe bhi weekend pe chhupne ke liye ek spare key de dena 💅”',
        tag: 'Wants weekend asylum',
      },
    },
    whatsapp: [
      { sender: 'bua', text: 'Alag flat le liya? Arre mummy-papa ke saath rehne mein kya problem thi?' },
      { sender: 'tauji', text: 'Same sheher mein rent dena fizool kharchi hai!' },
      { sender: 'dadi', text: 'Har Sunday toh ghar aa jaana beta, tiffin bhej diya karungi.' },
    ],
    quickReplies: [
      {
        id: 'commute',
        userLabel: 'Office paas hai, 3 ghante travel bachta hai!',
        userMessage: 'Sirf office commute bachane ke liye paas shift hua hoon, weekend ghar pe hi rahunga.',
        replySender: 'dadi',
        replyText: '“Chalo weekend pe aate rehna, ghar ki sabzi-roti le jaana!”',
      },
    ],
    finalPunchline:
      'Same city mein alag flat lena “adulting” nahi, balki 3-month emotional negotiation project hota hai.',
    comebacks: [
      {
        strategy: 'Traffic Alibi',
        text: '“Roz 3 ghante traffic se back pain ho raha tha, office ke paas shift hona zaroori tha.”',
      },
      {
        strategy: 'Sweet Reassurance',
        text: '“Saturday-Sunday toh ghar pe hi milenge, bas weekdays mein time bacha raha hoon.”',
      },
    ],
  },

  anti_marriage_stance: {
    relatives: ['bua', 'dadi', 'tauji', 'cousin'],
    reasonForSelection:
      'Shaadi na karne ki baat par poori Rishtedaar Sena alarm baja deti hai — comparison, guilt-trip aur sarcasm sab ek saath!',
    heroReplies: [
      {
        speaker: 'Bua Ji',
        angle: 'Taana',
        text: '“Log kya kahenge beta — umar nikli ja rahi hai, biodata bhi purana ho raha hai! 🙄”',
      },
      {
        speaker: 'Dadi Ji',
        angle: 'Guilt-Trip',
        text: '“Abhi jawaani mein sab theek lagta hai, budhape mein paani ka gilaas kaun dega beta? 🤔”',
      },
      {
        speaker: 'Tau Ji',
        angle: 'Pehle Hi Kaha Tha',
        text: '“Har cheez ka sahi waqt hota hai — baad mein ache rishte milna band ho jaate hain 😤”',
      },
    ],
    dialogues: {
      bua: {
        badge: 'BIODATA ALERT',
        dialogue:
          '“Log kya kahenge beta — umar nikli ja rahi hai, biodata bhi purana ho raha hai! 🙄”',
        tag: 'Clock countdown active',
      },
      dadi: {
        badge: 'CLASSIC GUILT',
        dialogue:
          '“Abhi jawaani mein akele rehna acha lagta hai, budhape mein chai ka cup kaun dega beta?”',
        tag: 'Classic emotion card',
      },
      tauji: {
        badge: 'SOCIETY RULE',
        dialogue:
          '“Har kaam waqt pe hota hai — abhi mana karoge toh 35 ke baad sirf pachtana padega 😤”',
        tag: 'Age clock warning',
      },
      cousin: {
        badge: 'SURVIVAL TIP',
        dialogue:
          '“Inke aage ‘abhi career set kar raha hoon’ bol ke bhaag le, varna Sunday ko tera profile live banega 💅”',
        tag: 'Pro evasion hack',
      },
    },
    whatsapp: [
      { sender: 'bua', text: 'Log kya kahenge beta — umar nikli ja rahi hai, ab toh haan bol do!' },
      { sender: 'dadi', text: 'Koi achi si photo dikhao isko, dekhte hi maan jayega!' },
      { sender: 'cousin', text: 'Bhai tu phone off kar de aaj ke liye, warning de raha hoon 😂' },
    ],
    quickReplies: [
      {
        id: 'delay',
        userLabel: 'Abhi 2 saal sirf career pe focus hai',
        userMessage: 'Abhi mana nahi, bas pehle thoda aur settle ho jaaun!',
        replySender: 'bua',
        replyText: '“Haan toh tab tak main 2-3 ache options save karke rakhti hoon!”',
      },
    ],
    finalPunchline:
      'Indian family mein “shaadi nahi karni” option nahi hota — sirf “thoda settle ho ke karta hoon” bol ke 6 mahine ki shanti milti hai.',
    comebacks: [
      {
        strategy: 'Delay Tactic',
        text: '“Mana nahi hai ji, bas pehle thoda aur financially stable ho jaaun.”',
      },
      {
        strategy: 'Reverse Card',
        text: '“Jab aapki tarah perfect jodi milegi tab sochunga — abhi toh sab ladte hi dikhte hain!”',
      },
    ],
  },

  reject_rishta: {
    relatives: ['bua', 'mamaji', 'dadi'],
    reasonForSelection:
      'Rishta reject karne par matchmakers (Bua, Mamaji) hurt hote hain aur Dadi expectations check karti hain.',
    heroReplies: [
      {
        speaker: 'Bua Ji',
        angle: 'Taana',
        text: '“Itna acha rishta thukra diya? Zyada padh-likh ke nakhre badh gaye hain kya beta! 🙄”',
      },
      {
        speaker: 'Mamaji',
        angle: 'Unsolicited Advice',
        text: '“Sirf ek mulaqat mein mana nahi karte — ruko mere paas 5 aur biodata hain, kal bhejta hoon!”',
      },
    ],
    dialogues: {
      bua: {
        badge: 'TOO PICKY?',
        dialogue:
          '“Itna acha ghar tha, phir bhi kami nikaal di? Itne nakhre ache nahi hote beta 🙄”',
        tag: 'Feels personally offended',
      },
      mamaji: {
        badge: 'ENDLESS PIPELINE',
        dialogue:
          '“100% perfect koi nahi hota — koi nahi, kal subah 4 naye biodata bhej raha hoon dekh lena!”',
        tag: 'Matchmaker mode ON',
      },
      dadi: {
        badge: 'FAIR AT LAST',
        dialogue:
          '“Thoda adjust karna seekho beta… par chalo agar dil nahi maana toh zabardasti bhi nahi.”',
        tag: 'Secretly supportive',
      },
    },
    whatsapp: [
      { sender: 'bua', text: 'Unhone kya bola jab mana kiya? Mujhe toh badi sharm aayi!' },
      { sender: 'mamaji', text: 'Koi baat nahi, criteria thoda flexible rakho — next week ek aur dekhte hain.' },
      { sender: 'dadi', text: 'Jahan dil aur izzat ho wahin hona chahiye, jaldbaazi mat karo.' },
    ],
    quickReplies: [
      {
        id: 'vibe',
        userLabel: 'Hamari thinking match nahi hui',
        userMessage: 'Family achi thi, bas hamari values aur mindset match nahi hue.',
        replySender: 'bua',
        replyText: '“Chalo koi nahi, par ab jaldi final karo beta!”',
      },
    ],
    finalPunchline:
      'Ek rishta mana karne ka matlab hai ki kal subah WhatsApp pe 6 naye PDF biodata girne wale hain.',
    comebacks: [
      {
        strategy: 'Polite Boundary',
        text: '“Family bahut achi thi, bas future goals aur compatibility match nahi hui.”',
      },
      {
        strategy: 'Grey Rock',
        text: '“Abhi thoda time chahiye ji, sahi match aane par khud batayenge.”',
      },
    ],
  },

  dating_or_love: {
    relatives: ['aunty', 'bua', 'cousin'],
    reasonForSelection:
      'Dating news par sabse pehle Pados Wali Aunty aur Bua Ji radar chalati hain, jabki Cousin warning deta hai.',
    heroReplies: [
      {
        speaker: 'Pados Wali Aunty',
        angle: 'Colony Gossip',
        text: '“Maine toh tabhi samajh liya tha jab gate pe muskura ke call chal rahi thi — kab milwa rahe ho? 💅”',
      },
      {
        speaker: 'Bua Ji',
        angle: 'Investigative Taana',
        text: '“Humein koi problem nahi beta, bas background, job aur salary pakki honi chahiye… photo dikhao zara! 🙄”',
      },
    ],
    dialogues: {
      aunty: {
        badge: '4K BALCONY CCTV',
        dialogue:
          '“Maine toh tabhi pakad liya tha jab gate pe smile kar ke phone pe baat ho rahi thi! Kab bata rahe ho ghar pe? 💅”',
        tag: 'Already told 3 neighbours',
      },
      bua: {
        badge: 'BACKGROUND AUDIT',
        dialogue:
          '“Dekho aajkal sab chalta hai humein koi problem nahi — bas family background aur package kaisa hai yeh batao 🙄”',
        tag: 'Says chill, checks everything',
      },
      cousin: {
        badge: 'WINGMAN ALERT',
        dialogue:
          '“Bro Sunday lunch se pehle phone lock kar lena — Aunty ke paas 4K telescope hai, bina filter sab dekh leti hain!”',
        tag: 'Tactical warning',
      },
    },
    whatsapp: [
      { sender: 'aunty', text: 'Aajkal badi smile aa rahi hai phone pe… koi good news hai kya? 👀' },
      { sender: 'bua', text: 'Humein bhi batao bhai, ab apno se kya chhupana!' },
      { sender: 'cousin', text: 'Abort abort!! Aunty radar locked on target 🚨' },
    ],
    quickReplies: [
      {
        id: 'friend',
        userLabel: 'Sirf office/college friend hai ji!',
        userMessage: 'Arre Aunty woh sirf project/office ka dost hai!',
        replySender: 'aunty',
        replyText: '“Haan haan aajkal ‘just friend’ hi bolte hain sab, samajh gayi main 💅”',
      },
    ],
    finalPunchline:
      'Tumhare relationship ki official announcement se pehle Pados Wali Aunty ke paas 3 theories ready hoti hain.',
    comebacks: [
      {
        strategy: 'Grey Rock',
        text: '“Sirf colleague hai ji, project ka kaam discuss ho raha tha.”',
      },
      {
        strategy: 'Reverse Card',
        text: '“Jab kuch pakka hoga toh sabse pehle mithai aapke hi ghar aayegi Aunty!”',
      },
    ],
  },

  breakup: {
    relatives: ['dadi', 'cousin'],
    reasonForSelection:
      'Breakup jaise personal waqt mein sirf caring Dadi aur sarcastic Cousin fit baithte hain — koi forced gossip nahi.',
    heroReplies: [
      {
        speaker: 'Cousin',
        angle: 'Sarcastic Rescue',
        text: '“Rona band kar aur block maar — ghar pe mat batana warna Bua agle hafte shaadi ka pandal book kar dengi 💅”',
      },
      {
        speaker: 'Dadi Ji',
        angle: 'Pure Comfort',
        text: '“Jo tera dil dukhaye woh tere layak hi nahi tha beta — aaj teri pasand ka rajma-chawal banwati hoon.”',
      },
    ],
    dialogues: {
      dadi: {
        badge: 'PURE COMFORT',
        dialogue:
          '“Jo tera dil dukhaye woh tere layak hi nahi tha beta — aankh poch aur aaj garma-garam rajma-chawal kha!”',
        tag: '100% unconditional Dadi',
      },
      cousin: {
        badge: 'RISHTA TRAP ALERT',
        dialogue:
          '“Ghar pe mat batana warna Bua isko ‘arranged marriage ka shubh mauka’ samajh ke biodata khol dengi 💅”',
        tag: 'Saves you from next drama',
      },
    },
    whatsapp: [
      { sender: 'cousin', text: 'Bro ice cream leke aa raha hoon, gate khol. Phone side rakh thodi der.' },
      { sender: 'dadi', text: 'Kya hua mere bache ko? Aaj shaam ko mere paas baithna ❤️' },
    ],
    quickReplies: [
      {
        id: 'rajma',
        userLabel: 'Dadi rajma-chawal bana do bas ❤️',
        userMessage: 'Bas Dadi ke haath ka khana mil jaaye toh sab theek ho jayega.',
        replySender: 'dadi',
        replyText: '“Abhi banwati hoon beta, zyada mat soch — sab acha hoga.”',
      },
    ],
    finalPunchline:
      'Breakup se bada darr yeh hota hai ki gharwalon ko pata chalte hi turant shaadi ki file khul jayegi.',
    comebacks: [
      {
        strategy: 'Privacy Shield',
        text: '“Dono ke goals alag the, peacefully move on karne ka decide kiya.”',
      },
      {
        strategy: 'Grey Rock',
        text: '“Bas abhi kaam aur khud pe focus kar raha hoon, sab badhiya hai.”',
      },
    ],
  },

  salary_privacy: {
    relatives: ['bua', 'mamaji', 'cousin'],
    reasonForSelection:
      'Salary poochne pe Bua Ji curious hoti hain, Mamaji status check karte hain, aur Cousin smart defence batata hai.',
    heroReplies: [
      {
        speaker: 'Bua Ji',
        angle: 'Sneaky Taana',
        text: '“Humse kya chhupana beta? Bas yeh bata do pados wale uncle ke bete jitna mil jaata hai na? 🙄”',
      },
      {
        speaker: 'Cousin',
        angle: 'Survival Hack',
        text: '“Jitni kam salary bologe utni kam udhaar requests aayengi — ‘bas metro aur chai nikal jaati hai’ bol de! 💅”',
      },
    ],
    dialogues: {
      bua: {
        badge: 'SNEAKY PROBE',
        dialogue:
          '“Apno se kya sharm beta? Bas yeh batao pados wale uncle ke bete se zyaada milta hai ya kam? 🙄”',
        tag: 'Reverse-engineering your CTC',
      },
      mamaji: {
        badge: 'TAX AUDIT',
        dialogue:
          '“Package chhupane se kuch nahi hota — batao, main check karta hoon PF aur tax sahi kat raha hai ya nahi!”',
        tag: 'Claims it is for your good',
      },
      cousin: {
        badge: 'SMART DEFENCE',
        dialogue:
          '“Bol do ‘HR NDA signed hai, batane pe fine lagta hai’ — ek second mein saare sawaal band ho jayenge 💅”',
        tag: 'Tested survival move',
      },
    },
    whatsapp: [
      { sender: 'bua', text: 'Waise naye job mein in-hand kitna milta hai? Sirf idea ke liye pooch rahi hoon!' },
      { sender: 'mamaji', text: 'CTC split bhejo, main tax saving bata dunga.' },
      { sender: 'cousin', text: 'Bolo “bas Metro card recharge ho jaata hai ji” 😂' },
    ],
    quickReplies: [
      {
        id: 'nda',
        userLabel: 'Company NDA mein mana hai ji!',
        userMessage: 'Offer letter mein strict NDA hai, package batana allowed nahi hai.',
        replySender: 'bua',
        replyText: '“Acha acha badi companies mein aisa hota hoga… bas khush raho.”',
      },
    ],
    finalPunchline:
      'Relatives seedha salary nahi poochte — woh bas “tax slab” aur “flat EMI” ke zariye tumhara package calculate karte hain.',
    comebacks: [
      {
        strategy: 'NDA Excuse',
        text: '“Company policy mein compensation share karna strictly prohibited hai ji.”',
      },
      {
        strategy: 'Grey Rock',
        text: '“Guzara aaram se chal jaata hai, aap batao ghar mein sab kaise hain?”',
      },
    ],
  },

  big_spend_or_trip: {
    relatives: ['mamaji', 'aunty', 'cousin'],
    reasonForSelection:
      'Mehenge purchase ya trip pe Mamaji FD math lagate hain, Aunty EMI check karti hain, aur Cousin maze leta hai.',
    heroReplies: [
      {
        speaker: 'Mamaji',
        angle: 'Unsolicited Advice',
        text: '“Itna paisa trip aur phone pe uda diya? Yahi FD mein daala hota toh 10 saal mein double ho jaata! 😤”',
      },
      {
        speaker: 'Pados Wali Aunty',
        angle: 'Taana',
        text: '“Badi shauqeen lifestyle hai! Waise cash mein liya ya zero-cost EMI chal rahi hai? 🙄”',
      },
    ],
    dialogues: {
      mamaji: {
        badge: 'COMPOUND INTEREST',
        dialogue:
          '“Itna paisa trip/phone pe uda diya? Agar yahi SIP mein daalte toh aaj double ho jaata 😤”',
        tag: 'Turns joy into math',
      },
      aunty: {
        badge: 'EMI DETECTIVE',
        dialogue:
          '“Waah! Cash mein liya ya 24-month EMI chal rahi hai? Mummy ke liye bhi kuch laaye kya? 🙄”',
        tag: 'Priority audit',
      },
      cousin: {
        badge: 'CLOSE FRIENDS TIP',
        dialogue:
          '“Mamaji ke hisaab se 60 ki umar mein Goa jaana chahiye jab ghutne jawab de dein — tu story hide rakh bas 💅”',
        tag: 'Instagram safety tip',
      },
    },
    whatsapp: [
      { sender: 'aunty', text: 'Photo dekhi! Badi mehengi lifestyle chal rahi hai aajkal 😉' },
      { sender: 'mamaji', text: 'Ghoomna theek hai, par savings 50% se kam nahi honi chahiye!' },
      { sender: 'cousin', text: 'Aunty ko Close Friends se hatana bhool gaya kya bro? 💀' },
    ],
    quickReplies: [
      {
        id: 'perk',
        userLabel: 'Office reward points pe mila!',
        userMessage: 'Arre festive discount aur office reward points mein sasta mil gaya!',
        replySender: 'mamaji',
        replyText: '“Phir theek hai! Sasti deal mili ho toh bura nahi hai.”',
      },
    ],
    finalPunchline:
      'Tum apni kamai se kuch khareedo, rishtedaar usko bhi “20-year FD return” mein convert kar dete hain.',
    comebacks: [
      {
        strategy: 'Company Perk Spin',
        text: '“Office points aur card discount mein bahut sasta mila hai ji!”',
      },
      {
        strategy: 'Grey Rock',
        text: '“Savings alag rakhi hain, yeh planned budget se hi liya hai.”',
      },
    ],
  },

  late_night_habit: {
    relatives: ['aunty', 'tauji', 'dadi'],
    reasonForSelection:
      'Raat 1 AM Zomato ya late wakeup par Aunty, Tau Ji aur Dadi ka classic trio active hota hai.',
    heroReplies: [
      {
        speaker: 'Pados Wali Aunty',
        angle: 'Colony Surveillance',
        text: '“Raat 1 baje gate pe delivery boy aaya tha… sab theek hai na, ya koi party chal rahi thi? 🙄”',
      },
      {
        speaker: 'Tau Ji',
        angle: 'Pehle Hi Kaha Tha',
        text: '“Raat 1 baje khana aur dopahar 12 baje uthna — kal se subah 6 baje utho, aadhi tension wahin khatam! 😤”',
      },
    ],
    dialogues: {
      aunty: {
        badge: 'MIDNIGHT RADAR',
        dialogue:
          '“Raat 1 baje gate pe delivery wala aaya tha… main toh bas paani peene uthi thi, par koi emergency toh nahi? 🙄”',
        tag: 'Logs every bell ring',
      },
      tauji: {
        badge: 'CURFEW ORDER',
        dialogue:
          '“Raat 1 baje khana aur dopahar mein good morning? Kal se 6 baje uthna shuru karo 😤”',
        tag: 'Routine lecture',
      },
      dadi: {
        badge: 'CARE MODE',
        dialogue:
          '“Bahar ka masala pet kharab karega beta — mujhe jagaa deta toh 10 minute mein garam khichdi bana deti!”',
        tag: 'Genuinely sweet',
      },
    },
    whatsapp: [
      { sender: 'aunty', text: 'Sab theek hai na? Raat 1:10 AM pe aapki bell baji thi!' },
      { sender: 'tauji', text: 'Raat ko kaam hai ya phone chal raha hai? Routine sudhaaro!' },
      { sender: 'dadi', text: 'Bhook lagi thi toh ghar ka khaana kha leta beta!' },
    ],
    quickReplies: [
      {
        id: 'client',
        userLabel: 'US client call chal rahi thi!',
        userMessage: 'Raat ko international client call thi, isliye kaam ke beech order kiya.',
        replySender: 'tauji',
        replyText: '“Kaam ke liye tha toh alag baat hai, par sehat ka dhyan rakho.”',
      },
    ],
    finalPunchline:
      'Colony mein CCTV baad mein lage — Pados Wali Aunty ne raat 12 baje ke orders pehle se note kar rakhe hain.',
    comebacks: [
      {
        strategy: 'US Timezone Alibi',
        text: '“Client US timezone mein hai Aunty, kaam ke chakkar mein late jagna pada.”',
      },
      {
        strategy: 'Sweet Deflect',
        text: '“Aapko neend disturb nahi karni thi Dadi, bas chhoti si bhook lag gayi thi!”',
      },
    ],
  },

  appearance_or_pet: {
    relatives: ['dadi', 'aunty', 'cousin'],
    reasonForSelection:
      'Naya haircut, tattoo ya pet choice pe Dadi shock hoti hain, Aunty shaadi photos se jodti hain, aur Cousin hype karta hai.',
    heroReplies: [
      {
        speaker: 'Pados Wali Aunty',
        angle: 'Taana',
        text: '“Aajkal yeh fashion chalta hai na… par shaadi ke album mein thoda simple look hi acha lagta hai! 💅”',
      },
      {
        speaker: 'Dadi Ji',
        angle: 'Guilt-Trip Care',
        text: '“Acha lag raha hai beta, par itna dard kyun saha — nazar na lag jaaye mere bachhe ko!”',
      },
    ],
    dialogues: {
      dadi: {
        badge: 'TRADITIONAL SHOCK',
        dialogue:
          '“Arre yeh naya look badhiya hai par itne chhote baal kyun karwaye? Sardi lag jayegi beta!”',
        tag: 'Half shocked, half protective',
      },
      aunty: {
        badge: 'WEDDING ALBUM CRITIC',
        dialogue:
          '“Aajkal sab modern ho gaya hai… par rishte ki photo mein simple look hi chalta hai na! 💅”',
        tag: 'Links haircut to marriage',
      },
      cousin: {
        badge: 'VIBE CHECK',
        dialogue:
          '“Mast lag raha hai bhai! Bas Bua ke aage full sleeves pehen lena jab tak unka shock digest na ho 😂”',
        tag: 'Wardrobe survival tip',
      },
    },
    whatsapp: [
      { sender: 'aunty', text: 'Naya look dekha! Bade modern ho gaye ho aajkal 😉' },
      { sender: 'dadi', text: 'Bas time pe naha-dho ke saaf suthra raha karo beta.' },
      { sender: 'cousin', text: 'Fire lag raha hai bro 🔥 (Bua abhi tak photo zoom kar rahi hain)' },
    ],
    quickReplies: [
      {
        id: 'temp',
        userLabel: 'Naya experiment hai, wapas grow ho jayega!',
        userMessage: 'Bas naya try kiya tha, kuch time mein normal ho jayega!',
        replySender: 'dadi',
        replyText: '“Haan koi baat nahi, jawaani mein shauk poore kar lene chahiye.”',
      },
    ],
    finalPunchline:
      'Tumhare haircut se kisi ki life pe farq nahi padta, par Aunty ko agle shaadi album ki chinta abhi se lag jaati hai.',
    comebacks: [
      {
        strategy: 'Temporary Spin',
        text: '“Bas thoda change try kiya hai ji, agle mahine tak wapas classic look mein aa jaunga.”',
      },
      {
        strategy: 'Polite Smile',
        text: '“Thank you Aunty, office mein sab yahi casual look rakhte hain!”',
      },
    ],
  },

  relative_clash: {
    relatives: ['bua', 'aunty', 'cousin'],
    reasonForSelection:
      'Rishtedaaron ki gossip pe boundary rakhne se Bua bura maan jaati hain, Aunty aag lagati hain, aur Cousin taali bajata hai.',
    heroReplies: [
      {
        speaker: 'Bua Ji',
        angle: 'Guilt-Trip',
        text: '“Lo ab hum kuch pooch bhi nahi sakte? Bade ho gaye ho toh hamari baatein hi buri lagne lagin! 🙄”',
      },
      {
        speaker: 'Cousin',
        angle: 'Sarcasm',
        text: '“Finally kisi ne toh bola! Group mein pinnaata chha gaya hai — main toh popcorn leke baitha hoon 💅”',
      },
    ],
    dialogues: {
      bua: {
        badge: 'VICTIM CARD',
        dialogue:
          '“Lo ab apno se kuch pooch bhi nahi sakte? Bade ho gaye toh hamari baat hi chubhne lagi… theek hai! 🙄”',
        tag: 'Silent treatment loading',
      },
      aunty: {
        badge: 'DRAMA AMPLIFIER',
        dialogue:
          '“Arre aap dil pe mat lo, aajkal ke bachche thode tez bol dete hain — hum toh apnapan dikha rahe the!”',
        tag: 'Pretends calm, fuels fire',
      },
      cousin: {
        badge: 'STANDING OVATION',
        dialogue:
          '“10/10 boundary setting bro! Bas ab 3 din family call mat uthana varna guilt-trip marathon chalegi 💅”',
        tag: 'Unofficial hero',
      },
    },
    whatsapp: [
      { sender: 'bua', text: 'Humne toh hamesha apna samajh ke poocha, aage se dhyan rakhenge 🙏' },
      { sender: 'aunty', text: 'Chhodo na, aajkal ke bachche thode sensitive hote hain.' },
      { sender: 'cousin', text: 'Legend move bhai 😂 ab phone silent pe daal de!' },
    ],
    quickReplies: [
      {
        id: 'respect',
        userLabel: 'Disrespect nahi, bas privacy chahiye',
        userMessage: 'Izzat poori hai Bua Ji, bas personal baatein private rakhna chahta hoon.',
        replySender: 'bua',
        replyText: '“Chalo theek hai beta, jab mann ho tab khud bata dena.”',
      },
    ],
    finalPunchline:
      'Jab aap politely boundary set karte ho tab Rishtedaar Sena aise react karti hai jaise unka fundamental right chhin gaya ho.',
    comebacks: [
      {
        strategy: 'Respect + Boundary',
        text: '“Aap sabki poori izzat hai ji, bas kuch decisions hum khud handle kar rahe hain.”',
      },
      {
        strategy: 'Calm Reset',
        text: '“Dil dukhane ka matlab nahi tha, bas is topic pe abhi baat nahi karni.”',
      },
    ],
  },
};

export function buildGenericScenario(situation) {
  const { topic, situationType, cueSnippet } = situation;

  let relatives = ['bua', 'mamaji', 'cousin'];
  if (topic === 'Education') {
    relatives =
      situationType === 'Achievement'
        ? ['bua', 'dadi', 'cousin']
        : ['mamaji', 'tauji', 'dadi'];
  } else if (topic === 'Career' || topic === 'Money') {
    relatives =
      situationType === 'Uncertainty'
        ? ['mamaji', 'tauji', 'cousin']
        : ['mamaji', 'bua', 'tauji'];
  } else if (topic === 'Marriage' || topic === 'Relationship') {
    relatives = ['bua', 'dadi', 'aunty'];
  } else if (topic === 'Lifestyle') {
    relatives = ['aunty', 'dadi', 'cousin'];
  } else if (topic === 'Family') {
    relatives = ['bua', 'dadi', 'tauji', 'cousin'];
  } else {
    relatives =
      situationType === 'Controversial opinion'
        ? ['tauji', 'bua', 'cousin']
        : ['bua', 'dadi', 'cousin'];
  }

  const heroReplies = [
    {
      speaker: 'Bua Ji',
      angle: situationType === 'Achievement' ? 'Comparison' : 'Taana',
      text:
        situationType === 'Achievement'
          ? `“‘${cueSnippet}’ acha hai beta, par pados wale uncle ka beta toh isse bhi aage nikal gaya na! 🙄”`
          : `“Beta ‘${cueSnippet}’ sunkar sab pooch rahe hain — aage ka kya socha hai, ya bas aise hi chalega? 🤔”`,
    },
    {
      speaker: 'Tau Ji',
      angle: 'Pehle Hi Kaha Tha',
      text: `“Hum toh pehle hi keh rahe the thoda soch ke chalo — par tumne suna kab hamari baat? 😤”`,
    },
    {
      speaker: 'Cousin',
      angle: 'Sarcasm',
      text: `“Bro ‘${cueSnippet}’ bolte hi 3 rishtedaar expert ban ke aa jayenge — tu sirf haan bol ke nikal le 💅”`,
    },
  ];

  const dialogues = {
    bua: {
      badge: 'CURIOUS PROBE',
      dialogue: heroReplies[0].text,
      tag: 'Investigative follow-up',
    },
    mamaji: {
      badge: 'UNSOLICITED PLAN',
      dialogue: `“‘${cueSnippet}’ suna — dekho bina backup ke mat chalna, shaam ko call karo main sahi plan batata hoon!”`,
      tag: 'Advice mode active',
    },
    dadi: {
      badge: 'EMOTIONAL HEART',
      dialogue:
        situationType === 'Failure' || situationType === 'Uncertainty'
          ? `“Itna mat soch mere bache, zindagi mein sab theek ho jaata hai — bas time pe khaana kha lena.”`
          : `“Mujhe bharosa hai tum sahi karoge beta, bas apni sehat aur gharwalon ka dhyan rakhna!”`,
      tag: 'Warm Dadi care',
    },
    tauji: {
      badge: 'PEHLE HI KAHA THA',
      dialogue: heroReplies[1].text,
      tag: 'Authority verdict',
    },
    aunty: {
      badge: 'COLONY UPDATE',
      dialogue: `“Main toh kuch bolti nahi beta, par ‘${cueSnippet}’ jaisi baat colony mein bahut jaldi phailti hai! 🙄”`,
      tag: 'Concerned gossip',
    },
    cousin: {
      badge: 'GEN-Z DECODE',
      dialogue: heroReplies[2].text,
      tag: 'Silent ally',
    },
  };

  const whatsapp = [
    {
      sender: relatives[0],
      text: `Sabne dekha kya? "${cueSnippet}" — ab ispe charcha toh hogi!`,
    },
    {
      sender: relatives[1],
      text:
        situationType === 'Achievement'
          ? 'Bahut badhiya! Bas aage aur bada target rakhna.'
          : 'Aaram se soch ke kadam uthana, hum toh pehle hi samjha rahe the.',
    },
    ...(relatives[2]
      ? [
          {
            sender: relatives[2],
            text:
              relatives[2] === 'cousin'
                ? 'Guys relax, unko apni life khud figure out karne do 🙄'
                : 'Bilkul sahi baat, parivaar se pooch ke chalna chahiye.',
          },
        ]
      : []),
  ];

  return {
    relatives,
    heroReplies,
    dialogues,
    whatsapp,
    quickReplies: [
      {
        id: 'handled',
        userLabel: 'Sab sorted hai, tension mat lo',
        userMessage: 'Tension mat lo sab log, maine sab plan kar rakha hai.',
        replySender: relatives[0],
        replyText: '“Chalo agar tumne soch liya hai toh badhiya, touch mein rehna.”',
      },
    ],
    finalPunchline:
      situationType === 'Achievement'
        ? 'Rishtedaar Sena mein khushi pe taali kam aur “ab next kya?” zyaada bajta hai.'
        : 'Situation koi bhi ho, 2–3 rishtedaar hamesha aise ready rehte hain jaise aapki life unka weekend project ho.',
    comebacks: [
      {
        strategy: 'Grey Rock',
        text: '“Haan ji bilkul, sab control mein hai — dheere-dheere sab set ho raha hai.”',
      },
      {
        strategy: 'Polite Deflect',
        text: '“Aapki salah note kar li hai ji, update aane pe zaroor bataunga!”',
      },
    ],
  };
}
