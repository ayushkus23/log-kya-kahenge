import { analyzeSituation } from './situationAnalyzer.js';
import { calculateLogicalRiskScore } from './riskScorer.js';
import {
  CHARACTER_META,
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
        id: 'kundali-shield',
        label: '“Pandit ji ne abhi 1 saal rukne ko bola hai” card khel do',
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
  // Phase 1: Analyze user input
  const situation = analyzeSituation(confessionText, selectedTopic);

  // Phase 2 & 3: Select 2–4 relevant relatives + Reddit-grounded Hinglish dialogues
  const template =
    SCENARIO_TEMPLATES[situation.scenarioKey] ||
    buildGenericScenario(situation, confessionText);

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

  // Phase 5: Logical Social Risk Score + funny transparent explanation
  const risk = calculateLogicalRiskScore(confessionText, situation);

  // Phase 6: Believable WhatsApp chat using only relevant/selected characters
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
}
