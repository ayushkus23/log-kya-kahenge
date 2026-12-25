import { analyzeSituation } from './situationAnalyzer.js';
import { calculateLogicalRiskScore } from './riskScorer.js';
import {
  CHARACTER_META,
  FALLBACK_TAANAS,
  SCENARIO_TEMPLATES,
  buildGenericScenario,
} from '../data/dialogueLibrary.js';
import { MEME_CATALOG, getRelevantMemes } from '../data/memesCatalog.js';

// Unified Context-Aware Satire Engine (Phases 1–6)

function buildChecklistForSituation(situation) {
  const { topic, situationType } = situation;

  if (topic === 'Education' || topic === 'Career') {
    return [
      {
        id: 'future-plan',
        label: '“Next 6-month roadmap ready hai” bol ke Mamaji ko shaant karo',
        reduction: 14,
      },
      {
        id: 'nda-shield',
        label: 'Salary / marks detail pe “confidential / abhi review mein hai” use karo',
        reduction: 12,
      },
      {
        id: 'chai-respect',
        label: 'Subah uth ke sabko namaste + adrak wali chai serve karo',
        reduction: 11,
      },
      {
        id: 'mute-group',
        label: 'Family WhatsApp Group ko 8 hours ke liye mute kar do',
        reduction: 10,
      },
    ];
  }

  if (topic === 'Marriage' || topic === 'Relationship') {
    return [
      {
        id: 'astro-shield',
        label: '“Family Guru ne abhi 1 saal rukne ko bola hai” card khel do',
        reduction: 16,
      },
      {
        id: 'bua-compliment',
        label: 'Bua Ji ki saree ya khane ki tareef karke topic shift karo',
        reduction: 13,
      },
      {
        id: 'privacy-lock',
        label: 'Instagram stories se Pados Wali Aunty aur relatives ko hide karo',
        reduction: 12,
      },
      {
        id: 'dadi-tea',
        label: 'Dadi Ji ke paas 15 minute baith ke purane kisse sun lo',
        reduction: 14,
      },
    ];
  }

  if (situationType === 'Achievement') {
    return [
      {
        id: 'mithai',
        label: 'Kaju katli ka dabba sabke saamne rakh ke taane delay karo',
        reduction: 12,
      },
      {
        id: 'humble-deflect',
        label: '“Sab aapki dua aur chhota sa step hai” bol ke comparison roko',
        reduction: 10,
      },
    ];
  }

  return [
    {
      id: 'grey-rock',
      label: 'Har sawaal pe “Sab bhagwaan ki daya se theek hai” repeat karo',
      reduction: 14,
    },
    {
      id: 'cousin-backup',
      label: 'Cousin ko alert bhej ke group chat mein topic divert karwao',
      reduction: 11,
    },
    {
      id: 'morning-walk',
      label: 'Kal subah 7 baje walk pe jaake Tau Ji ko shock kar do',
      reduction: 15,
    },
    {
      id: 'mute-group',
      label: 'Family Group notifications band karke peace bachao',
      reduction: 10,
    },
  ];
}

export function generateVerdictReport(confessionText, selectedTopic = 'auto') {
  try {
    const situation = analyzeSituation(confessionText, selectedTopic);
    const template =
      SCENARIO_TEMPLATES[situation.scenarioKey] ||
      buildGenericScenario(situation);

    const activeRelativeIds = template.relatives.slice(0, 4);

    const verdicts = activeRelativeIds.map((relId) => {
      const meta = CHARACTER_META[relId];
      const line = template.dialogues[relId];
      return {
        ...meta,
        badge: line.badge,
        dialogue: line.dialogue,
        tag: line.tag,
      };
    });

    const heroReplies =
      template.heroReplies && template.heroReplies.length > 0
        ? template.heroReplies
        : FALLBACK_TAANAS;

    const risk = calculateLogicalRiskScore(confessionText, situation);

    const whatsappMessages = template.whatsapp.map((item, idx) => {
      const meta = CHARACTER_META[item.sender];
      return {
        id: idx + 1,
        sender: meta.name,
        tone: meta.tone,
        time: `10:${41 + idx} PM`,
        replyTo: null,
        text: item.text,
        forwarded: Boolean(item.forwarded),
      };
    });

    const whatsappReplies = (template.quickReplies || []).map((reply) => {
      const meta = CHARACTER_META[reply.replySender] || CHARACTER_META.bua;
      return {
        id: reply.id,
        userLabel: reply.userLabel,
        userMessage: reply.userMessage,
        replySender: meta.name,
        replyTone: meta.tone,
        replyText: reply.replyText,
      };
    });

    const matchedMemes = getRelevantMemes(
      situation.memeCategory,
      situation.scenarioKey
    );
    const featuredMeme = matchedMemes[0] || MEME_CATALOG[0];

    return {
      category: situation.memeCategory,
      situation,
      selectionReason:
        template.reasonForSelection ||
        `Is ${situation.topic.toLowerCase()} situation ke liye ${activeRelativeIds.length} sabse relevant rishtedaar activate hue hain.`,
      heroReplies,
      riskScore: risk.score,
      tier: risk.tier,
      scoreReason: risk.reason,
      scoreFactors: risk.factors,
      metrics: risk.metrics,
      verdicts,
      whatsappMessages,
      whatsappReplies,
      featuredMeme,
      matchedMemes,
      allMemes: MEME_CATALOG,
      finalPunchline: template.finalPunchline,
      survivalComebacks: template.comebacks,
      survivalChecklist: buildChecklistForSituation(situation),
    };
  } catch {
    // Zero-error funny fallback: never show a boring/broken error state
    const fallbackVerdicts = ['bua', 'mamaji', 'cousin'].map((id, idx) => ({
      ...CHARACTER_META[id],
      badge: FALLBACK_TAANAS[idx].angle.toUpperCase(),
      dialogue: FALLBACK_TAANAS[idx].text,
      tag: 'Rishtedaar Sena Standby',
    }));

    return {
      category: 'relatives',
      situation: {
        topic: 'Other',
        situationType: 'Personal choice',
        emotionalContext: 'Confidence',
        mainConflict: 'Khaandaan bina pooche comment karne ko ready hai.',
        memeCategory: 'relatives',
        summary: `Tumne "${confessionText}" bataya aur Rishtedaar Sena turant active ho gayi.`,
        cueSnippet: confessionText.slice(0, 45),
      },
      selectionReason: 'Rishtedaar Sena ke 3 sabse active members standby par the.',
      heroReplies: FALLBACK_TAANAS,
      riskScore: 72,
      tier: {
        label: 'TEEKHI CHAI GOSSIP',
        badge: 'LIVE DRAMA',
        summary: 'Bua Ji aur Mamaji dono apni opinion ready rakh ke baithe hain.',
      },
      scoreReason: 'Koi bhi update aaye, pados wale uncle ka beta comparison mein ready rehta hai.',
      scoreFactors: [
        { id: 'controversy', label: 'Family Controversy', points: 18, max: 28 },
        { id: 'tradition', label: 'Parampara Challenge', points: 18, max: 27 },
        { id: 'comparison', label: 'Comparison & Advice Bait', points: 20, max: 25 },
        { id: 'visibility', label: 'Gossip / Shock Value', points: 16, max: 20 },
      ],
      metrics: [
        { label: 'Chai Pe Charcha', value: '25 mins' },
        { label: 'Taana Intensity', value: 'Teekhi Mirchi' },
        { label: 'Comparison Chance', value: '80%' },
      ],
      verdicts: fallbackVerdicts,
      whatsappMessages: [
        {
          id: 1,
          sender: 'Bua Ji',
          tone: 'red',
          time: '10:41 PM',
          replyTo: null,
          text: FALLBACK_TAANAS[0].text,
          forwarded: false,
        },
        {
          id: 2,
          sender: 'Mamaji',
          tone: 'orange',
          time: '10:42 PM',
          replyTo: null,
          text: FALLBACK_TAANAS[1].text,
          forwarded: false,
        },
      ],
      whatsappReplies: [],
      featuredMeme: MEME_CATALOG[3],
      matchedMemes: MEME_CATALOG.slice(3, 6),
      allMemes: MEME_CATALOG,
      finalPunchline:
        'Koi bhi decision lo — Rishtedaar Sena ko usmein ek kami toh mil hi jaati hai!',
      survivalComebacks: [
        {
          strategy: 'Grey Rock',
          text: '“Sab bhagwaan ki daya se theek chal raha hai ji!”',
        },
      ],
      survivalChecklist: [
        {
          id: 'grey-rock',
          label: 'Smile karke “Ji bilkul” bol ke chai le aao',
          reduction: 14,
        },
      ],
    };
  }
}
