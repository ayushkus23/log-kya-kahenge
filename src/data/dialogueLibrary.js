// PHASE 2, 3, 4: Character Profiles, Reddit-Inspired Scenario Templates & Hinglish Dialogue Library

export const CHARACTER_META = {
  bua: {
    id: 'bua',
    name: 'Bua Ji',
    initials: 'BJ',
    role: 'Investigative Comparison Desk',
    tone: 'red',
  },
  mamaji: {
    id: 'mamaji',
    name: 'Mamaji',
    initials: 'MJ',
    role: 'Unsolicited Finance & Career Guru',
    tone: 'orange',
  },
  dadi: {
    id: 'dadi',
    name: 'Dadi Ji',
    initials: 'DJ',
    role: 'Emotional & Traditional Caretaker',
    tone: 'yellow',
  },
  tauji: {
    id: 'tauji',
    name: 'Tau Ji',
    initials: 'TJ',
    role: 'Khaandaan Reputation Authority',
    tone: 'black',
  },
  aunty: {
    id: 'aunty',
    name: 'Pados Wali Aunty',
    initials: 'PA',
    role: 'Balcony Gossip Bureau',
    tone: 'red',
  },
  cousin: {
    id: 'cousin',
    name: 'Cousin (Rohan)',
    initials: 'CR',
    role: 'Sarcastic Reality Checker',
    tone: 'orange',
  },
};

export const SCENARIO_TEMPLATES = {
  career_achievement: {
    relatives: ['bua', 'mamaji', 'cousin'],
    reasonForSelection:
      'Achievement sunte hi Bua Ji comparison nikaalengi, Mamaji tax/plot gyaan denge, aur Cousin family ka goalpost shift expose karega.',
    dialogues: {
      bua: {
        badge: 'GOALPOST SHIFT',
        dialogue:
          '“Bahut badhiya beta, sunkar dil khush hua! Waise yeh salary fixed hai ya variable… aur abhi toh US/onsite wale options bhi dekh rahe hoge na?”',
        tag: 'Next question: Exact CTC please',
      },
      mamaji: {
        badge: 'TAX & PLOT GYAAN',
        dialogue:
          '“Congrats beta! Ab yeh paisa rent aur coffee mein mat udaana — agle mahine se ek flat ya plot ki EMI chalu kar do, tabhi asli settlement maani jaati hai.”',
        tag: 'Unsolicited investment plan',
      },
      cousin: {
        badge: 'HYPOCRISY CHECK',
        dialogue:
          '“Bro 10 minute pehle sab proud the, ab Bua pooch rahi hain ‘Google kab ja rahe ho’. Enjoy the 4-minute applause before the next target drops.”',
        tag: 'Realest sibling note',
      },
    },
    whatsapp: [
      { sender: 'cousin', text: 'Guys good news! Party banti hai aaj toh 🎉' },
      {
        sender: 'bua',
        text: 'Mubarak ho beta!! Waise company kaunsi hai aur WFH hai ya proper office?',
      },
      {
        sender: 'mamaji',
        text: 'Shabaash! Ab tax bachane ke liye mujhe call karna shaam ko, galat jagah paisa mat phansana.',
      },
      {
        sender: 'bua',
        text: 'Haan aur ab jab sab settle ho gaya hai toh shaadi ke baare mein bhi soch hi sakte ho 😊',
      },
    ],
    quickReplies: [
      {
        id: 'humble',
        userLabel: 'Bas sab aapki dua hai 🙏',
        userMessage: 'Bas sab aap logon ki dua hai, chhota sa milestone hai.',
        replySender: 'mamaji',
        replyText:
          '“Dua toh hai hi, par mere bataye hue mutual fund mein SIP shuru kar do toh double dua lagegi.”',
      },
      {
        id: 'treat',
        userLabel: 'Chalo sabko mithai khilata hoon!',
        userMessage: 'Sabke liye kaju katli aayi hai ghar pe!',
        replySender: 'cousin',
        replyText:
          '“Smart move bro, sabka muh meetha karwa ke taane 2 ghante delay kar diye 😂”',
      },
    ],
    finalPunchline:
      'Indian families mein success ki expiry date 12 minute hoti hai — uske baad seedha “ab aage kya?” shuru ho jaata hai.',
    comebacks: [
      {
        strategy: 'Tactical Underreport',
        text: '“Bas dal-roti nikal jaati hai ji, aajkal mehangai mein kya hi bachta hai!”',
      },
      {
        strategy: 'Grey Rock',
        text: '“Company ki policy mein package share karna mana hai, HR ka rule hai.”',
      },
      {
        strategy: 'Topic Flip',
        text: '“Mera chhodo, aap batao aapke bete ka naya promotion kab aa raha hai?”',
      },
    ],
  },

  academic_achievement: {
    relatives: ['bua', 'dadi', 'cousin'],
    reasonForSelection:
      'Marks sunte hi Bua Ji 2% aur maangengi, Dadi sweet tension lengi, aur Cousin Sharma-ji comparison pe roast maarega.',
    dialogues: {
      bua: {
        badge: 'THE 2% GAP',
        dialogue:
          '“Wah beta, itne ache marks aaye hain! Bas 2–3 percent aur aa jaate toh woh top government college bhi mil jaata na… koi baat nahi, agli baar sahi.”',
        tag: 'Comparing with neighbour topper',
      },
      dadi: {
        badge: 'SWEET WORRY',
        dialogue:
          '“Mera bachha first aaya hai! Par beta result ke chakkar mein chehra kitna utar gaya hai, aaj shaam ko besan ke laddoo kha ke hi sona.”',
        tag: 'Celebration = Force-feeding',
      },
      cousin: {
        badge: 'REALITY CHECK',
        dialogue:
          '“90+ laake bhi ghar mein aisa lag raha hai jaise grace marks se pass hua ho. Bhai tu party kar, main tera percentile fake karke apni izzat bacha raha hoon.”',
        tag: 'Certified sibling sarcasm',
      },
    },
    whatsapp: [
      { sender: 'dadi', text: 'Bhagwan ka lakh shukar hai! Mera bachha bahut mehnat karta hai ❤️' },
      {
        sender: 'bua',
        text: 'Congratulations!! Waise Verma ji ke bete ke kitne aaye is baar? Sunne mein aaya 98% hai?',
      },
      {
        sender: 'cousin',
        text: 'Bua aapka calculator kharab hai kya, iske marks already top 5% mein hain 💀',
      },
    ],
    quickReplies: [
      {
        id: 'verma',
        userLabel: 'Verma ji ka beta alag board se hai',
        userMessage: 'Bua, unka paper aur hamara difficulty level alag tha!',
        replySender: 'bua',
        replyText:
          '“Haan beta, sab apne hisaab se bolte hain. Tum bas entrance pe dhyan do ab.”',
      },
      {
        id: 'laddoo',
        userLabel: 'Dadi aapke laddoo best hain ❤️',
        userMessage: 'Thanks Dadi! Shaam ko aapke haath ke laddoo hi khaunga.',
        replySender: 'dadi',
        replyText:
          '“Jeete raho beta! Ek dabba pados mein bhi bhijwa dena, unhe bhi pata chale.”',
      },
    ],
    finalPunchline:
      'Chahe 94% aaye ya 99%, Indian relatives ke liye “bas thoda sa aur” hamesha pending rehta hai.',
    comebacks: [
      {
        strategy: 'Polite Deflect',
        text: '“Cutoff clear ho gaya hai ji, ab bas aage ke skills pe focus hai.”',
      },
      {
        strategy: 'Reverse Card',
        text: '“Haan Bua, aapke zamane mein toh 60% pe bhi gold medal milta tha na?”',
      },
      {
        strategy: 'Grey Rock',
        text: '“Sab bhagwaan aur mehnat se ho gaya, ab agle semester ki taiyari hai.”',
      },
    ],
  },

  academic_setback: {
    relatives: ['mamaji', 'tauji', 'dadi', 'cousin'],
    reasonForSelection:
      'Exam setback mein Tau Ji phone ko dosh denge, Mamaji alternate exam syllabus bhejenge, Dadi dilasa dengi, aur Cousin stand lega.',
    dialogues: {
      tauji: {
        badge: 'PHONE IS VILLAIN',
        dialogue:
          '“Main toh pehle se keh raha tha — yeh raat ko 1 baje tak screen dekhne se dimaag thak jaata hai. Ek hafte phone side rakh ke dekho, sab track pe aayega.”',
        tag: 'Diagnosis: Too much mobile',
      },
      mamaji: {
        badge: 'PLAN B SYNDROME',
        dialogue:
          '“Koi baat nahi, ek exam se life khatam nahi hoti. Par ab private college mein paisa waste mat karo — ek kaam karo, bank PO aur SSC dono ke form bhar do.”',
        tag: 'Unsolicited career pivot',
      },
      dadi: {
        badge: 'SOFT SHIELD',
        dialogue:
          '“Sab chup ho jaao! Mera bachha machine thodi hai jo har baar first aaye? Tu tension mat le beta, garam doodh pi aur kal phir koshish kar.”',
        tag: 'Unexpectedly wholesome',
      },
      cousin: {
        badge: 'SOLIDARITY',
        dialogue:
          '“Bro inke lectures mute kar, 2 saal baad kisi ko teri marksheet ka colour bhi yaad nahi hoga. Chal momos khaane chalte hain.”',
        tag: 'Emergency mental rescue',
      },
    },
    whatsapp: [
      { sender: 'tauji', text: 'Result dekha. Is baar thodi laaparwahi toh hui hai, maanna padega.' },
      { sender: 'mamaji', text: 'Maine 4 alternative career options ki PDF bheji hai, shaam ko padh lena.' },
      { sender: 'dadi', text: 'Koi bachhe pe pressure mat daalo! Sab theek kar lega mera pota/poti.' },
      { sender: 'cousin', text: 'Dadi carrying the whole family emotional intelligence right now 🙌' },
    ],
    quickReplies: [
      {
        id: 'plan',
        userLabel: 'Next attempt ka plan ready hai',
        userMessage: 'Haan, galti samajh aa gayi hai — next attempt mein improve karunga.',
        replySender: 'tauji',
        replyText:
          '“Good. Baat kam aur timetable follow zyaada. Hum sab tumhare saath hain.”',
      },
      {
        id: 'momos',
        userLabel: 'Dadi best hain, baaki log chill karo',
        userMessage: 'Thanks Dadi ❤️ baaki gyaan abhi hold pe rakho please.',
        replySender: 'mamaji',
        replyText:
          '“Hum toh tumhare bhale ke liye hi bolte hain beta, jab samajh aaye tab call kar lena.”',
      },
    ],
    finalPunchline:
      'Ek paper kharab hone pe 4 log tumhe UPSC se lekar MBA tak ke 12 backup plan samjhane aa jaate hain.',
    comebacks: [
      {
        strategy: 'Calm Boundary',
        text: '“Maine apna review kar liya hai, next attempt ki strategy clear hai.”',
      },
      {
        strategy: 'Cousin Shield',
        text: '“Ek exam se capacity decide nahi hoti, kaafi toppers bhi second try mein nikle hain.”',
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
      'Bina backup resign karne par Mamaji EMI ginwayenge, Tau Ji security ki baat karenge, Bua reason khodengi, aur Cousin mental peace support karega.',
    dialogues: {
      mamaji: {
        badge: 'NO BACKUP PANIC',
        dialogue:
          '“Beta, gussa mein resign nahi karte! Pehle dusra offer haath mein hona chahiye — bina parachute ke koodna bravery nahi, risk hota hai.”',
        tag: 'Financial anxiety triggered',
      },
      bua: {
        badge: 'INVESTIGATION MODE',
        dialogue:
          '“Achha toh boss se kuch bigad gayi kya, ya company hi band ho rahi thi? Achi-khaasi MNC job toh koi aise hi nahi chhodta na…”',
        tag: 'Hunting for hidden drama',
      },
      tauji: {
        badge: 'STABILITY CHECK',
        dialogue:
          '“Dekho kaam har jagah mushkil hota hai. Aajkal market tight hai — jab tak naya lag na jaaye, ghar mein sabko chinta toh rahegi hi.”',
        tag: 'Practical pressure',
      },
      cousin: {
        badge: 'REAL SUPPORT',
        dialogue:
          '“Toxic boss se mental peace bachana elders ko samajh nahi aayega kyunki unhone 35 saal ek hi desk pe nikale hain. Proud of you, par LinkedIn update rakhna.”',
        tag: 'Modern perspective',
      },
    },
    whatsapp: [
      { sender: 'bua', text: 'Suna hai job chhod di? Sab theek toh hai na? Kisi ne kuch bola kya office mein?' },
      { sender: 'mamaji', text: 'Notice period mein hi 10 jagah apply kar do, gap mat aane dena CV mein!' },
      { sender: 'tauji', text: 'Acha decision hai ya jaldi-baazi — yeh agle 2 mahine mein pata chalega.' },
      { sender: 'cousin', text: 'Let them breathe guys, toxic job mein rehne se acha break lena hai.' },
    ],
    quickReplies: [
      {
        id: 'interviews',
        userLabel: 'Interviews already line up hain',
        userMessage: 'Tension mat lo, 2-3 interviews already chal rahe hain.',
        replySender: 'mamaji',
        replyText:
          '“Chalo yeh sunke thoda sukoon mila! Offer letter aaye toh pehle mujhe dikhana.”',
      },
      {
        id: 'mental',
        userLabel: 'Mental health bhi zaroori hai',
        userMessage: 'Work environment bahut toxic tha, health pehle aati hai.',
        replySender: 'bua',
        replyText:
          '“Haan beta aajkal stress bahut badh gaya hai, par naya job jaldi mil jaaye bas yahi prarthana hai.”',
      },
    ],
    finalPunchline:
      'Gharwalon ke hisaab se toxic job bhi “kam se kam 1 tarikh ko salary toh aati thi” category mein aati hai.',
    comebacks: [
      {
        strategy: 'Confident Reassure',
        text: '“Maine savings aur interviews plan karke hi step liya hai, tension ki baat nahi.”',
      },
      {
        strategy: 'Grey Rock',
        text: '“Better opportunity ke liye switch kar raha hoon, upgrade chal raha hai.”',
      },
      {
        strategy: 'Reverse Card',
        text: '“Aap batao aapke time pe toh ek hi company mein 30 saal lag jaate the, aajkal switch normal hai.”',
      },
    ],
  },

  gap_year: {
    relatives: ['mamaji', 'tauji', 'bua', 'dadi'],
    reasonForSelection:
      'Gap year sunte hi elders ko "wasted year" aur shaadi timeline ki chinta lag jaati hai.',
    dialogues: {
      bua: {
        badge: 'YEAR COUNTDOWN',
        dialogue:
          '“Ek saal ghar baith ke kya karoge beta? Tumhare saath wale toh sab aage nikal jayenge, phir shaadi ke time log poochenge ek saal kya kiya.”',
        tag: 'Timeline anxiety',
      },
      mamaji: {
        badge: 'RESUME GAP FEAR',
        dialogue:
          '“Corporate mein 1 saal ka gap HR ko pasand nahi aata. Kam se kam saath mein koi diploma ya certificate toh kar lo taaki khali na dikhe.”',
        tag: 'LinkedIn panic',
      },
      tauji: {
        badge: 'ROUTINE CONCERN',
        dialogue:
          '“Break lena hai toh 15 din ghoom aao, poora saal ghar baithne se aadat kharab hoti hai. Ek proper target set karke hi rukna.”',
        tag: 'Discipline lecture',
      },
      dadi: {
        badge: 'WARM CARE',
        dialogue:
          '“Chalo koi baat nahi, ek saal ghar ka taja khana toh khayega! Bas din bhar kamre mein band mat rehna, shaam ko dhoop mein baitha kar.”',
        tag: 'Dadi being Dadi',
      },
    },
    whatsapp: [
      { sender: 'bua', text: 'Gap year matlab exactly kya hota hai? Chutti le rahe hain kya 1 saal ki?' },
      { sender: 'mamaji', text: 'Maine ek online certification link bheja hai, gap mein kam se kam yeh kar lo.' },
      { sender: 'dadi', text: 'Bahut thak gaya hoga bechara, thoda aaram karne do usse!' },
    ],
    quickReplies: [
      {
        id: 'upskill',
        userLabel: 'Skill upgrade + prep ke liye break hai',
        userMessage: 'Khali nahi baithunga, proper prep aur upskilling ka plan hai.',
        replySender: 'tauji',
        replyText:
          '“Agar proper roadmap hai toh theek hai. Bas mahine-mahine ka check rakho.”',
      },
      {
        id: 'dadi_win',
        userLabel: 'Dadi samajh gayi ❤️',
        userMessage: 'Sirf Dadi samajhti hain ghar mein!',
        replySender: 'bua',
        replyText:
          '“Hum bhi samajhte hain beta, bas duniya badi tez hai isliye bol rahe hain.”',
      },
    ],
    finalPunchline:
      'Tum isko “mental reset aur clarity” bolte ho, rishtedaar isko “ek saal barbaad” naam dete hain.',
    comebacks: [
      {
        strategy: 'Reframe as Prep',
        text: '“Gap nahi hai ji, focused preparation aur portfolio building ka time hai.”',
      },
      {
        strategy: 'Grey Rock',
        text: '“Ek structured 6-month plan pe kaam chal raha hai, result ke baad batata hoon.”',
      },
      {
        strategy: 'Polite Deflect',
        text: '“Aajkal sab top log 1 saal career break leke double jump maarte hain.”',
      },
    ],
  },

  layoff: {
    relatives: ['mamaji', 'dadi', 'cousin'],
    reasonForSelection:
      'Layoff mein unnecessary gossip villains ko chhod ke sirf relevant advisors (Mamaji), emotional support (Dadi), aur honest Cousin active hote hain.',
    dialogues: {
      mamaji: {
        badge: 'MARKET ANALYST',
        dialogue:
          '“Aajkal IT/private mein yahi problem hai — isliye toh hum government sector ya stable business ki baat karte hain. Apna CV bhejo, main 2 contacts ko forward karta hoon.”',
        tag: 'Half lecture, half help',
      },
      dadi: {
        badge: 'PURE COMFORT',
        dialogue:
          '“Naukri toh aaj gayi hai, kal dusri lag jayegi beta. Apna dil chhota mat kar, jab tak ghar hai tujhe kisi cheez ki kami nahi aane denge.”',
        tag: 'Zero judgement from Dadi',
      },
      cousin: {
        badge: 'NO BS BACKUP',
        dialogue:
          '“Bhai company ka stock bachane ke liye layoff hua hai, teri galti nahi hai. Gharwalon ko ‘project end hua’ bol de taaki unnecessary panic na ho.”',
        tag: 'Solid survival hack',
      },
    },
    whatsapp: [
      { sender: 'dadi', text: 'Bilkul ghabrana mat beta, sabke saath ups and downs aate hain ❤️' },
      { sender: 'mamaji', text: 'Resume update karke bhejo mujhe, main apne circle mein dekhta hoon.' },
      { sender: 'cousin', text: 'Bhai mera referral link le le, kal hi apply kar de 3 openings hain.' },
    ],
    quickReplies: [
      {
        id: 'thanks',
        userLabel: 'Thanks guys, resume bhej raha hoon',
        userMessage: 'Thanks Dadi aur Mamaji, updated CV shaam tak bhejta hoon.',
        replySender: 'mamaji',
        replyText:
          '“Bilkul, bas roz 10 applications daalte raho. Jaldi ho jayega.”',
      },
    ],
    finalPunchline:
      'Jab global economy crash hoti hai tab bhi relatives poochte hain: “Waise tumne kuch bola tha kya manager ko?”',
    comebacks: [
      {
        strategy: 'Corporate Spin',
        text: '“Poori team restructure hui hai, 3 months severance + naye offers dekh raha hoon.”',
      },
      {
        strategy: 'Grey Rock',
        text: '“Notice/transition period chal raha hai, naye interviews scheduled hain.”',
      },
    ],
  },

  unconventional_career: {
    relatives: ['mamaji', 'tauji', 'dadi', 'cousin'],
    reasonForSelection:
      'Creator/startup/freelance path pe Mamaji income model poochenge, Tau Ji stability, Dadi sweetly confuse hongi, aur Cousin support karega.',
    dialogues: {
      mamaji: {
        badge: 'REVENUE AUDIT',
        dialogue:
          '“Yeh podcast aur content creation shauk ke liye badhiya hai beta, par isse har mahine regular paisa kaise aata hai? Ek steady side job toh rakho.”',
        tag: 'Wants predictable monthly salary',
      },
      tauji: {
        badge: 'REPUTATION CHECK',
        dialogue:
          '“Jab koi poochta hai beta kya karta hai, toh ‘engineering/bank’ bolna aasaan hota hai. Ab main kya bolunga — ‘internet pe video banata hai’?”',
        tag: 'Rishtedaar intro problem',
      },
      dadi: {
        badge: 'INNOCENT CONFUSION',
        dialogue:
          '“Beta yeh ‘YouTube’ mein kya TV pe aate hain? Achha hai, bas camera ke saamne baal sahi karke baitha kar, sab log dekhte hain!”',
        tag: 'Wholesome Dadi moment',
      },
      cousin: {
        badge: 'GEN-Z ALLY',
        dialogue:
          '“Bro jab tak tera pehla ₹1 lakh sponsor cheque ghar pe nahi aayega, inko lagega tu timepass kar raha hai. Link bhej, main subscribe karta hoon.”',
        tag: 'Respect after monetization',
      },
    },
    whatsapp: [
      { sender: 'tauji', text: 'Samajh nahi aaya — yeh proper company hai ya khud se hi shuru kar rahe ho?' },
      { sender: 'mamaji', text: 'Pehle 6 mahine part-time try kar lo, seedha full-time mat koodo.' },
      { sender: 'dadi', text: 'TV pe aaye toh mujhe channel number bata dena beta!' },
      { sender: 'cousin', text: 'Dadi waiting for Prime Time broadcast 😂😂' },
    ],
    quickReplies: [
      {
        id: 'business',
        userLabel: 'Digital media business hai Tau Ji',
        userMessage: 'Tau Ji yeh proper digital media & consulting business hai, clients hote hain.',
        replySender: 'tauji',
        replyText:
          '“Achha, clients aur billing hoti hai toh theek hai. Bas accounts clear rakhna.”',
      },
      {
        id: 'dadi_channel',
        userLabel: 'Dadi phone pe dikhaunga aapko!',
        userMessage: 'Dadi TV pe nahi, aapke phone pe dikhaunga pehla episode!',
        replySender: 'dadi',
        replyText:
          '“Haan wahin dikha dena, bhajan bhi daalna ek aadha beech mein.”',
      },
    ],
    finalPunchline:
      'Jab tak rishtedaaron ko samajh nahi aata tum kya karte ho, tab tak woh usse “phone chalana” hi kehte hain.',
    comebacks: [
      {
        strategy: 'Boring Corporate Translation',
        text: '“Main Digital Media & Brand Consulting mein hoon Ji — international clients ke saath kaam hota hai.”',
      },
      {
        strategy: 'Reverse Card',
        text: '“Aajkal sab badi companies online creators ko hire karti hain, TV ads se zyaada budget yahan hai.”',
      },
    ],
  },

  moving_out: {
    relatives: ['dadi', 'bua', 'tauji', 'cousin'],
    reasonForSelection:
      'Same city mein alag shift hone ko Dadi emotional leti hain, Bua drama dhoondhti hain, Tau Ji paise ki barbadi maante hain, aur Cousin jealous hota hai.',
    dialogues: {
      dadi: {
        badge: 'PERSONAL INSULT?',
        dialogue:
          '“Ghar mein kya kami pad gayi beta jo rent de ke bahar rehna hai? Kya ghar ka khana aur hamara saath ab bojh lagne laga?”',
        tag: 'Emotional guilt level: 100',
      },
      bua: {
        badge: 'DRAMA RADAR',
        dialogue:
          '“Same city mein hoke bhi alag flat? Ghar mein kisi se kuch kaha-suni hui hai kya… ya akele rehne ki koi khaas wajah hai?”',
        tag: 'Suspecting secret life',
      },
      tauji: {
        badge: 'RENT MATH',
        dialogue:
          '“₹25,000 har mahine kisi aur ke makaan ka kiraya bharna samajhdaari nahi hai. Wahi paisa bacha ke apne ghar pe lagao.”',
        tag: 'Pure math logic',
      },
      cousin: {
        badge: 'ENVY + TRUTH',
        dialogue:
          '“Bhai tu toh azaad ho gaya! Yahan Sunday ko 9 baje tak sone pe bhi ‘hostel bana rakha hai’ sunna padta hai. Mujhe weekend pe chhupne dena.”',
        tag: 'Wants spare key',
      },
    },
    whatsapp: [
      { sender: 'bua', text: 'Alag flat le liya? Arre mummy-papa ke saath rehne mein kya problem thi?' },
      { sender: 'tauji', text: 'Same sheher mein rent dena fizool kharchi hai, baaki tumhari marzi.' },
      { sender: 'dadi', text: 'Kam se kam har Sunday toh ghar aa jaana, tiffin bhej diya karungi.' },
      { sender: 'cousin', text: 'Party at the new flat!! (Oops wrong group)' },
    ],
    quickReplies: [
      {
        id: 'commute',
        userLabel: 'Office paas padta hai, 2 ghante bachte hain',
        userMessage: 'Office bilkul paas hai, roz 3 ghante traffic mein nahi phansna.',
        replySender: 'tauji',
        replyText:
          '“Time bach raha hai toh theek hai, par bahar ka khana kam aur ghar aana-jaana barkaraar rakhna.”',
      },
      {
        id: 'tiffin',
        userLabel: 'Dadi aapka tiffin toh fix hai ❤️',
        userMessage: 'Dadi har weekend ghar aayenge, aapke haath ka khana chhod sakta hoon kya!',
        replySender: 'dadi',
        replyText:
          '“Haan badiya, parathe aur achaar rakhwa dungi tere liye.”',
      },
    ],
    finalPunchline:
      'India mein same city mein alag flat lena “adulting” nahi, balki 3-month emotional negotiation project hota hai.',
    comebacks: [
      {
        strategy: 'Traffic Alibi',
        text: '“Roz 3 ghante travel se health kharab ho rahi thi, office ke paas shift hona zaroori tha.”',
      },
      {
        strategy: 'Sweet Reassurance',
        text: '“Weekend toh ghar pe hi beetega ji, bas weekdays mein kaam ke paas reh raha hoon.”',
      },
    ],
  },

  anti_marriage_stance: {
    relatives: ['bua', 'dadi', 'tauji', 'cousin'],
    reasonForSelection:
      'Shaadi na karne ki baat par poora parampara department active hota hai: Bua, Dadi, Tau Ji, aur sarcastic Cousin.',
    dialogues: {
      bua: {
        badge: 'SYSTEM ERROR',
        dialogue:
          '“Aise kaise ‘shaadi nahi karni’? Koi bura experience raha hai kya, ya tumhe lagta hai akele poori zindagi kat jayegi? Log kya bolenge!”',
        tag: 'Cannot process choice',
      },
      dadi: {
        badge: 'CLASSIC EMOTION',
        dialogue:
          '“Abhi jawaani mein sab acha lagta hai beta, budhape mein kaun paani ka gilaas dega? Mere jaane se pehle bas ek baar ghar basa le.”',
        tag: 'Glass of water argument',
      },
      tauji: {
        badge: 'SOCIETY RULEBOOK',
        dialogue:
          '“Har cheez ka ek sahi waqt hota hai. Aaj mana kar doge, phir 35 ke baad ache rishte milna band ho jaate hain.”',
        tag: 'Age clock lecture',
      },
      cousin: {
        badge: 'REVERSE ROAST',
        dialogue:
          '“Bhai inke saamne haan-haan bol ke ‘abhi career focus hai’ bol de, varna har festival pe tera Shaadi.com profile live edit hoga.”',
        tag: 'Survival tip from inside',
      },
    },
    whatsapp: [
      { sender: 'bua', text: 'Yeh aajkal ke bacche kya bolne lage hain — bina shaadi ke kaise chalega?' },
      { sender: 'dadi', text: 'Koi achi si ladki/ladka dikhao isko, milte hi khud maan jayega!' },
      { sender: 'tauji', text: 'Jab tak zimmedari nahi aati tab tak aisi hi baatein aati hain.' },
      { sender: 'cousin', text: 'Wait till they find out marriage isn’t mandatory in the Constitution 💀' },
    ],
    quickReplies: [
      {
        id: 'water',
        userLabel: 'Paani toh Blinkit se bhi aa jaata hai Dadi',
        userMessage: 'Dadi budhape ke liye nurse aur Blinkit dono honge, tension mat lo!',
        replySender: 'dadi',
        replyText:
          '“Chup badmaash! Har baat mein mazaak mat uda, parivaar parivaar hota hai.”',
      },
      {
        id: 'delay',
        userLabel: 'Abhi 2-3 saal career pe focus hai',
        userMessage: 'Abhi thoda settle ho jaaun, phir dekhenge.',
        replySender: 'bua',
        replyText:
          '“Haan dekhna toh padega hi! Main tab tak 2-3 ache contacts save karke rakhti hoon.”',
      },
    ],
    finalPunchline:
      'Indian family mein shaadi optional nahi hoti — sirf “abhi nahi, baad mein” bol ke aap 6 mahine ki peace kharid sakte ho.',
    comebacks: [
      {
        strategy: 'Delay Tactic',
        text: '“Abhi bilkul mana nahi hai ji, bas pehle financially rock-solid ho jaaun.”',
      },
      {
        strategy: 'Reverse Card',
        text: '“Jab aapke jaise happy couple milenge tab sochunga — aap hi toh bolte ho shaadi mein bahut adjustments hain!”',
      },
    ],
  },

  reject_rishta: {
    relatives: ['bua', 'mamaji', 'dadi'],
    reasonForSelection:
      'Rishta reject karne par matchmakers (Bua, Mamaji) hurt hote hain aur Dadi expectations samjhati hain.',
    dialogues: {
      bua: {
        badge: 'TOO PICKY?',
        dialogue:
          '“Itna padha-likha, sanskaari parivaar tha — phir bhi kya kami nikaal di? Har kisi mein 100% perfection dhoondhoge toh kaise chalega?”',
        tag: 'Feels personally rejected',
      },
      mamaji: {
        badge: 'BIODATA PORTFOLIO',
        dialogue:
          '“Arre reject karne se pehle ek baar mil toh lete! Sirf photo aur ek line dekh ke mana nahi karte — ruko mere paas 4 aur contacts hain.”',
        tag: 'Has endless pipeline',
      },
      dadi: {
        badge: 'OLD SCHOOL LOGIC',
        dialogue:
          '“Thoda adjust karna seekho beta. Humare time pe toh shaadi ke baad pasand aata tha — par chalo agar dil nahi maana toh zabardasti bhi nahi.”',
        tag: 'Surprisingly fair at the end',
      },
    },
    whatsapp: [
      { sender: 'bua', text: 'Unhone kya bola phir jab humne mana kiya? Mujhe toh badi sharm aayi.' },
      { sender: 'mamaji', text: 'Koi baat nahi, criteria thoda flexible rakho — next week ek aur dekhte hain.' },
      { sender: 'dadi', text: 'Jahan bacche ki marzi aur izzat ho wahin hona chahiye, jaldbaazi mat karo.' },
    ],
    quickReplies: [
      {
        id: 'vibe',
        userLabel: 'Compatibility match nahi hui',
        userMessage: 'Family achi thi, bas hamari thinking aur values match nahi hui.',
        replySender: 'bua',
        replyText:
          '“Theek hai beta, par thoda jaldi final karo — ache log zyaada wait nahi karte.”',
      },
    ],
    finalPunchline:
      'Ek rishta mana karne ka matlab hota hai ki ab agle din aapke phone pe 7 naye PDF biodata girne wale hain.',
    comebacks: [
      {
        strategy: 'Kundali Card',
        text: '“Pandit ji ne bola tha gunn nahi mil rahe aur thoda dosh hai, isliye aage nahi badh sakte.”',
      },
      {
        strategy: 'Polite Boundary',
        text: '“Parivaar bahut acha tha, bas hum dono ko laga ki humari compatibility nahi banegi.”',
      },
    ],
  },

  dating_or_love: {
    relatives: ['aunty', 'bua', 'cousin'],
    reasonForSelection:
      'Dating/love news sabse pehle Pados Wali Aunty aur Bua ke radar pe aati hai, jabki Cousin cover deta hai.',
    dialogues: {
      aunty: {
        badge: 'NEIGHBOUR SCOOP',
        dialogue:
          '“Maine toh tabhi socha tha jab us din gate pe haste hue phone pe baat chal rahi thi! Waise kahan ke rehne wale hain, aur parents ko pata hai?”',
        tag: 'Already told 3 neighbours',
      },
      bua: {
        badge: 'BACKGROUND CHECK',
        dialogue:
          '“Dekho aajkal sab modern hai, humein koi problem nahi — bas family background, job aur cast-gotra sab theek hai na? Photo toh dikhao zara!”',
        tag: 'Says no problem, checks everything',
      },
      cousin: {
        badge: 'WINGMAN MODE',
        dialogue:
          '“Bro delete chat history and hide Hinge notifications before Sunday lunch! Aunty ke paas 4K telescope hai, bina filter sab dekh leti hain.”',
        tag: 'Tactical warning',
      },
    },
    whatsapp: [
      { sender: 'aunty', text: 'Namaste didi! Aajkal beta/beti bada khush rehta hai phone pe… koi good news hai kya? 😉' },
      { sender: 'bua', text: 'Kya baat hai humein bhi batao! Ab humse kya chhupana?' },
      { sender: 'cousin', text: 'Abort abort!! Aunty has entered the surveillance mode 🚨' },
    ],
    quickReplies: [
      {
        id: 'friend',
        userLabel: 'Sirf college/office friend hai!',
        userMessage: 'Arre Aunty woh sirf office/project ka dost hai!',
        replySender: 'aunty',
        replyText:
          '“Haan haan aajkal ‘just friend’ hi bolte hain sab, samajh gayi main 😊”',
      },
    ],
    finalPunchline:
      'Tumhare relationship ki official announcement se pehle Pados Wali Aunty ke paas already 3 theories ready hoti hain.',
    comebacks: [
      {
        strategy: 'Grey Rock',
        text: '“Sirf colleague hai ji, project deadline chal rahi hai isliye calls hoti hain.”',
      },
      {
        strategy: 'Reverse Card',
        text: '“Jab kuch official hoga toh sabse pehle card aapke hi ghar aayega Aunty!”',
      },
    ],
  },

  breakup: {
    relatives: ['dadi', 'cousin'],
    reasonForSelection:
      'Breakup jaise personal moment mein sirf 2 genuine characters fit hote hain: caring Dadi aur relatable Cousin (no forced Aunty/Tau drama).',
    dialogues: {
      dadi: {
        badge: 'UNFILTERED CARE',
        dialogue:
          '“Jo tera dil dukhaye woh tere layak hi nahi tha beta. Aansoo mat baha, aaj teri pasand ka rajma-chawal banwati hoon — duniya mein log kam nahi hain.”',
        tag: '100% pure Dadi comfort',
      },
      cousin: {
        badge: 'NO MERCY ON EX',
        dialogue:
          '“Bhai dekh, sad gaane sunna band kar aur block maar. Ghar pe mat batana warna Bua agle hafte hi ‘ab hamari pasand se shaadi kar lo’ leke aa jayengi.”',
        tag: 'Saves you from rishta trap',
      },
    },
    whatsapp: [
      { sender: 'cousin', text: 'Bro ice cream leke aa raha hoon, gate khol. Phone band kar thodi der.' },
      { sender: 'dadi', text: 'Kya hua mere bache ko? Thik toh hai na? Aaj shaam ko mere paas baithna.' },
    ],
    quickReplies: [
      {
        id: 'rajma',
        userLabel: 'Dadi rajma-chawal bana do bas ❤️',
        userMessage: 'Bas Dadi ke haath ka rajma-chawal mil jaaye toh sab theek ho jayega.',
        replySender: 'dadi',
        replyText:
          '“Abhi bana deti hoon beta, par zyada mat soch — bhagwan sab acha karega.”',
      },
    ],
    finalPunchline:
      'Dil tootne ka sabse bada darr breakup nahi hota — balki yeh ki gharwalon ko pata chalte hi shaadi ki file khul jayegi.',
    comebacks: [
      {
        strategy: 'Privacy Shield',
        text: '“Personal priorities alag thin, dono ne mutually decide kiya move on karne ka.”',
      },
      {
        strategy: 'Cousin Shield',
        text: '“Bas thoda busy hoon kaam mein, sab badhiya chal raha hai.”',
      },
    ],
  },

  salary_privacy: {
    relatives: ['bua', 'mamaji', 'cousin'],
    reasonForSelection:
      'Salary poochne wale boundary issue pe Bua Ji curious hoti hain, Mamaji status check karte hain, aur Cousin Reddit-style evasion tip deta hai.',
    dialogues: {
      bua: {
        badge: 'NOSEY CURIOSITY',
        dialogue:
          '“Arre hum toh apne hi hain, humse kya sharm? Bas yehi jaanna tha ki kharcha-paani aaram se chal jaata hai na… waise tax slab kaunsa lagta hai?”',
        tag: 'Sneaky indirect calculation',
      },
      mamaji: {
        badge: 'BENCHMARKING',
        dialogue:
          '“Dekho package chhupane se kuch nahi hota, humein bas check karna hota hai ki market ke hisaab se sahi mil raha hai ya tumhe kam de rahe hain.”',
        tag: 'Claims it is for your good',
      },
      cousin: {
        badge: 'PRO TIP',
        dialogue:
          '“Jitni kam salary bologe utni kam loan requests aur comparisons aayenge. Bol do ‘bas PG aur Metro ka kharcha nikal jaata hai’ — instant peace!”',
        tag: 'Reddit-certified survival',
      },
    },
    whatsapp: [
      { sender: 'bua', text: 'Waise naye job mein in-hand kitna mil jaata hai? Sirf idea lene ke liye pooch rahi hoon!' },
      { sender: 'mamaji', text: 'Basic aur HRA split batao, main check karta hoon PF sahi kat raha hai ya nahi.' },
      { sender: 'cousin', text: 'Tell them “HR NDA signed hai, ₹10 lakh fine lagta hai batane pe” 😂' },
    ],
    quickReplies: [
      {
        id: 'nda',
        userLabel: 'Company policy mein mana hai ji',
        userMessage: 'Company NDA hai, salary disclose karna allowed nahi hai.',
        replySender: 'bua',
        replyText:
          '“Acha acha, badi companies mein aisa hota hoga… bas kam se kam apna khayal rakhna.”',
      },
    ],
    finalPunchline:
      'India mein relatives aapse salary poochte nahi — woh bas “tax slab” aur “flat EMI” ke zariye reverse-engineer karte hain.',
    comebacks: [
      {
        strategy: 'NDA Excuse',
        text: '“Offer letter mein strict confidentiality clause hai ji, salary share karna mana hai.”',
      },
      {
        strategy: 'Grey Rock',
        text: '“Bhagwaan ki daya se guzara chal jaata hai aaram se, aap batao aapki tabiyat kaisi hai?”',
      },
    ],
  },

  big_spend_or_trip: {
    relatives: ['mamaji', 'aunty', 'cousin'],
    reasonForSelection:
      'Mehenge purchase ya Goa/solo trip pe Mamaji FD math lagate hain, Aunty show-off/paisa track karti hain, aur Cousin trip photo maangta hai.',
    dialogues: {
      mamaji: {
        badge: 'FD CALCULATOR',
        dialogue:
          '“Itna paisa ek phone ya 4 din ki trip pe uda diya? Agar yahi paisa 15 saal index fund mein rakha hota toh aaj double-triple ho jaata!”',
        tag: 'Converts joy into compound interest',
      },
      aunty: {
        badge: 'EMI DETECTIVE',
        dialogue:
          '“Bada shauqeen ladka/ladki hai! Waise cash mein liya ya zero-cost EMI pe? Hamare yahan toh pehle ghar ke liye fridge aaya tha.”',
        tag: 'Tracking household priorities',
      },
      cousin: {
        badge: 'PRIORITIES RIGHT',
        dialogue:
          '“Mamaji ke hisaab se insaan 60 saal ki umar mein Goa jaaye jab ghutne jawab de dein. Tu enjoy kar, bas story ‘Close Friends’ pe daalna.”',
        tag: 'Classic Close Friends tip',
      },
    },
    whatsapp: [
      { sender: 'aunty', text: 'Instagram pe beach photo dekhi! Badi mehngi trip lag rahi hai 😉' },
      { sender: 'mamaji', text: 'Ghoomna theek hai, par mahine ki savings 50% se kam nahi honi chahiye.' },
      { sender: 'cousin', text: 'Aunty ko Close Friends se hatana bhool gaya kya bhai? 💀' },
    ],
    quickReplies: [
      {
        id: 'discount',
        userLabel: 'Company reward / heavy discount pe mila!',
        userMessage: 'Arre office points aur festive discount mein sasta pad gaya!',
        replySender: 'mamaji',
        replyText:
          '“Phir theek hai! Deal achi mili ho toh bura nahi hai.”',
      },
    ],
    finalPunchline:
      'Tum apni mehnat ki kamai se kuch khareedo, par rishtedaar usko bhi “50% down payment + mummy ke liye kangan” mein convert kar dete hain.',
    comebacks: [
      {
        strategy: 'Company Perk Spin',
        text: '“Office reimbursement aur credit card reward points mein mila hai ji, pocket se bahut kam laga!”',
      },
      {
        strategy: 'Grey Rock',
        text: '“Budget plan karke hi liya hai, savings bilkul safe hain.”',
      },
    ],
  },

  late_night_habit: {
    relatives: ['aunty', 'tauji', 'dadi'],
    reasonForSelection:
      'Late night delivery, late wakeup, ya midnight outing mein Aunty, Tau Ji aur Dadi ka exact combo trigger hota hai.',
    dialogues: {
      aunty: {
        badge: 'MIDNIGHT RADAR',
        dialogue:
          '“Raat ke 1 baje gate pe kaun aaya tha beta? Main toh bas paani peene uthi thi, par red bag wale ladke ko dekh ke laga koi emergency toh nahi!”',
        tag: 'Knows your Swiggy history',
      },
      tauji: {
        badge: 'CURFEW ORDER',
        dialogue:
          '“Raat ko 1 baje khana aur dopahar 12 baje uthna — yeh koi insaani routine nahi hai. Kal se 7 baje utho, aadhi bimari waise hi khatam.”',
        tag: 'Blames routine for everything',
      },
      dadi: {
        badge: 'HEALTH WORRY',
        dialogue:
          '“Bahar ka masala kha ke pet kharab kar lega beta! Mujhe bol deta toh main 10 minute mein garam khichdi aur papad bana deti.”',
        tag: 'Genuinely caring',
      },
    },
    whatsapp: [
      { sender: 'aunty', text: 'Sab theek hai na? Kal raat 1:10 AM pe aapki light jal rahi thi aur bell baji!' },
      { sender: 'tauji', text: 'Raat ko kaam hai ya phone chal raha hai? Routine sudhaaro!' },
      { sender: 'dadi', text: 'Raat ko bhook lagi thi toh mujhe jagaa deta beta, bahar ka kyun mangwaya?' },
    ],
    quickReplies: [
      {
        id: 'shift',
        userLabel: 'US client call chal rahi thi!',
        userMessage: 'Raat ko US client meeting chal rahi thi, isliye kaam ke beech khana mangwaya.',
        replySender: 'tauji',
        replyText:
          '“Achha, kaam ke chakkar mein tha toh alag baat hai. Par sehet ka dhyan rakho.”',
      },
    ],
    finalPunchline:
      'Mohalle mein CCTV cameras baad mein lage — Pados Wali Aunty ne raat 12 baje ki deliveries pehle se log kar rakhi hain.',
    comebacks: [
      {
        strategy: 'US Timezone Alibi',
        text: '“Client US timezone mein hai Aunty, raat ko kaam chal raha tha isliye late jagna pada.”',
      },
      {
        strategy: 'Sweet Deflect',
        text: '“Aapko neend kharab nahi karni thi Dadi, bas ek chhoti si bhook lag gayi thi.”',
      },
    ],
  },

  appearance_or_pet: {
    relatives: ['dadi', 'aunty', 'cousin'],
    reasonForSelection:
      'Naya haircut, tattoo, fashion ya pet adopt karne par Dadi traditions yaad karti hain, Aunty gossip karti hain, aur Cousin hype karta hai.',
    dialogues: {
      dadi: {
        badge: 'TRADITIONAL SHOCK',
        dialogue:
          '“Arre yeh haath pe kya likhwa liya / baal itne chhote kyun karwa liye? Acha toh lag raha hai par dard nahi hua kya mere bache ko?”',
        tag: 'Half shocked, half protective',
      },
      aunty: {
        badge: 'FASHION CRITIC',
        dialogue:
          '“Aajkal toh yahi fashion chal raha hai na… par shaadi ke photo mein thoda simple look hi acha lagta hai. Mummy ne kuch bola nahi?”',
        tag: 'Connects haircut to wedding album',
      },
      cousin: {
        badge: 'VIBE CHECK',
        dialogue:
          '“Mast lag raha hai bhai! Bas Bua ke aage full sleeves pehen lena jab tak unka shock digest na ho jaaye 😂”',
        tag: 'Practical wardrobe tip',
      },
    },
    whatsapp: [
      { sender: 'aunty', text: 'Naya look dekha! Bade modern ho gaye ho bhai 😄' },
      { sender: 'dadi', text: 'Jo bhi karo bas naha-dho ke saaf suthra raha karo aur time pe khao.' },
      { sender: 'cousin', text: 'Looks fire tbh 🔥 (Bua abhi tak zoom karke dekh rahi hain)' },
    ],
    quickReplies: [
      {
        id: 'trend',
        userLabel: 'Naya experiment hai, wapas grow ho jayega!',
        userMessage: 'Bas naya try kiya tha, kuch time mein normal ho jayega!',
        replySender: 'dadi',
        replyText:
          '“Haan koi baat nahi, jawaani mein shauk poore kar lene chahiye.”',
      },
    ],
    finalPunchline:
      'Tumhare baal ya tattoo se kisi ki life pe farq nahi padta, par Aunty ko agle shaadi album ki chinta abhi se lag jaati hai.',
    comebacks: [
      {
        strategy: 'Temporary Spin',
        text: '“Bas thoda change try kiya hai ji, agle mahine tak wapas classic look mein aa jaunga.”',
      },
      {
        strategy: 'Polite Smile',
        text: '“Thank you Aunty, aajkal office mein sab yahi casual style rakhte hain!”',
      },
    ],
  },

  relative_clash: {
    relatives: ['bua', 'aunty', 'cousin'],
    reasonForSelection:
      'Rishtedaaron ki taana-bazi ya gossip ke khilaaf bolne par Bua bura maan jaati hain, Aunty mirch-masala lagati hain, aur Cousin cheer karta hai.',
    dialogues: {
      bua: {
        badge: 'VICTIM CARD',
        dialogue:
          '“Lo ab hum kuch pooch bhi nahi sakte? Bade ho gaye ho toh ab hamari baatein hi buri lagne lagin… theek hai, aaj se kuch nahi bolungi.”',
        tag: 'Silent treatment until next event',
      },
      aunty: {
        badge: 'FUEL TO FIRE',
        dialogue:
          '“Arre didi aap dil pe mat lo, aajkal ke bacche thode sensitive hote hain. Hum toh bas apnapan dikha rahe the na!”',
        tag: 'Pretends to calm, increases drama',
      },
      cousin: {
        badge: 'STANDING OVATION',
        dialogue:
          '“Finally kisi ne toh bola! Group mein pinnaata chha gaya hai — main toh popcorn leke baitha hoon, bas ab mummy ko thoda pyaar se mana lena.”',
        tag: 'Unofficial hero',
      },
    },
    whatsapp: [
      { sender: 'bua', text: 'Humne toh hamesha apna samajh ke poocha, aage se dhyan rakhenge 🙏' },
      { sender: 'aunty', text: 'Arre chhodo na, bacche kabhi kabhi gusse mein bol dete hain.' },
      { sender: 'cousin', text: '10/10 boundary setting, bas ab 3 din family call avoid karna 😂' },
    ],
    quickReplies: [
      {
        id: 'respect',
        userLabel: 'Disrespect nahi, bas privacy chahiye',
        userMessage: 'Izzat poori hai Bua Ji, bas personal matters private rakhna chahta hoon.',
        replySender: 'bua',
        replyText:
          '“Chalo theek hai beta, jab tumhara mann ho tab khud bata dena.”',
      },
    ],
    finalPunchline:
      'Jab aap politely boundary set karte ho tab relatives aise react karte hain jaise aapne unka fundamental right cheen liya ho.',
    comebacks: [
      {
        strategy: 'Respect + Boundary',
        text: '“Aap sabki izzat hai ji, bas kuch decisions hum khud handle kar rahe hain.”',
      },
      {
        strategy: 'Calm Reset',
        text: '“Mera matlab hurt karne ka nahi tha, bas abhi us topic pe baat nahi karni.”',
      },
    ],
  },
};

// Dynamic fallback builder for scenarios not matching one of the 14 dedicated templates above
export function buildGenericScenario(situation, rawText) {
  const { topic, situationType, cueSnippet } = situation;

  // Pick 2-4 relevant characters logically by topic + situationType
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

  const dialogues = {
    bua: {
      badge: 'CURIOUS PROBE',
      dialogue:
        situationType === 'Achievement'
          ? `“Wah, '${cueSnippet}' sunkar acha laga! Waise ab aage ka next step kya socha hai — log toh ab aur badi umeed laga rahe hain.”`
          : `“Beta '${cueSnippet}' ke baare mein suna… yeh achanak hua ya kaafi time se chal raha tha? Ghar mein sabne kaise liya?”`,
      tag: 'Investigative follow-up',
    },
    mamaji: {
      badge: 'PRACTICAL PLAN',
      dialogue:
        situationType === 'Uncertainty'
          ? `“Confusion mein galat step mat uthana. Mere paas 2-3 solid options hain is ${topic.toLowerCase()} matter ke liye — shaam ko 15 minute call kar lena.”`
          : `“Dekho '${cueSnippet}' theek hai, par iske saath long-term financial aur career safety bhi dekhni padti hai. Ek backup hamesha rakho.”`,
      tag: 'Advice mode active',
    },
    dadi: {
      badge: 'EMOTIONAL HEART',
      dialogue:
        situationType === 'Failure' || situationType === 'Uncertainty'
          ? `“Itna mat soch mere bache, zindagi mein sab aata-jaata rehta hai. Aaj time pe khana kha lena aur bhagwan pe bharosa rakh.”`
          : `“Mujhe poora bharosa hai tum jo bhi karoge soch-samajh ke karoge, bas apni sehat aur gharwalon ka dhyan rakhna beta.”`,
      tag: 'Warm traditional wisdom',
    },
    tauji: {
      badge: 'STATUS & ORDER',
      dialogue:
        `“Dekho personal choice apni jagah hai, par '${cueSnippet}' jaise maamlon mein parivaar ki izzat aur practical stability dono dekhni chahiye.”`,
      tag: 'Bench authority',
    },
    aunty: {
      badge: 'COLONY UPDATE',
      dialogue:
        `“Arre waise main toh kisi ke kaam mein bolti nahi, par '${cueSnippet}' jaise baat colony mein bahut jaldi phail jaati hai — socha bata doon!”`,
      tag: 'Concerned gossip alert',
    },
    cousin: {
      badge: 'GEN-Z DECODE',
      dialogue:
        `“Bro '${cueSnippet}' sunke abhi 3 log gyaan dene aayenge — tu sirf haan mein sir hila ke apna kaam karta reh, sab chill ho jayega.”`,
      tag: 'Silent survival ally',
    },
  };

  const whatsapp = [
    {
      sender: relatives[0],
      text: `Sabne dekha kya? "${cueSnippet}" — thoda discuss toh karna padega ispe.`,
    },
    {
      sender: relatives[1],
      text:
        situationType === 'Achievement'
          ? 'Bahut badhiya hai! Bas aage ki planning bhi strong rakhni chahiye.'
          : 'Koi jaldi-baazi nahi karni chahiye, aaram se soch ke kadam uthana.',
    },
    ...(relatives[2]
      ? [
          {
            sender: relatives[2],
            text:
              relatives[2] === 'cousin'
                ? 'Guys relax, unko apni pace pe figure out karne do!'
                : 'Bilkul sahi baat, parivaar saath ho toh sab hal nikal aata hai.',
          },
        ]
      : []),
  ];

  const finalPunchline =
    situationType === 'Achievement'
      ? 'Khaandaan mein acchi khabar par taali kam aur “ab aage ka kya plan hai?” zyaada bajta hai.'
      : `Chaahe situation koi bhi ho, 2–3 rishtedaar hamesha aise ready rehte hain jaise aapki life unka weekend project ho.`;

  const comebacks = [
    {
      strategy: 'Grey Rock',
      text: '“Haan ji bilkul, sab control mein hai — dheere-dheere sab set ho raha hai.”',
    },
    {
      strategy: 'Polite Deflect',
      text: '“Aapki salah note kar li hai ji, waqt aane pe zaroor update dunga!”',
    },
    {
      strategy: 'Topic Flip',
      text: '“Mera toh chal raha hai, aap batao ghar pe sab log kaise hain aajkal?”',
    },
  ];

  return {
    relatives,
    dialogues,
    whatsapp,
    quickReplies: [
      {
        id: 'handled',
        userLabel: 'Sab sorted hai, tension mat lo',
        userMessage: 'Tension mat lo sab log, maine sab soch-samajh ke plan kiya hai.',
        replySender: relatives[0],
        replyText:
          '“Chalo agar tumne sab soch liya hai toh bahut badhiya, bas humse touch mein rehna.”',
      },
    ],
    finalPunchline,
    comebacks,
  };
}
