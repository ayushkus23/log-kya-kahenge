import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { generateVerdictReport } from '../utils/rishtedaarEngine.js';
import { MEME_CATALOG } from '../data/memesCatalog.js';

const TEST_SCENARIOS = [
  {
    name: 'Career Achievement (Promotion)',
    input: 'Finally got promoted at my tech job with a 35% hike, super excited!',
    expectedTopic: 'Career',
    expectedType: 'Achievement',
  },
  {
    name: 'Career Decision (Resign without offer)',
    input: 'I resigned from my corporate job today because my boss was toxic, taking time to recover.',
    expectedTopic: 'Career',
    expectedType: 'Decision',
  },
  {
    name: 'Career Layoff (Anxiety)',
    input: 'Got laid off in the company restructuring today and I am really stressed about telling parents.',
    expectedTopic: 'Career',
    expectedType: 'Failure',
  },
  {
    name: 'Unconventional Career (Podcast/YouTube)',
    input: 'Thinking of starting a Hindi tech YouTube channel and podcast instead of campus placement.',
    expectedTopic: 'Career',
    expectedType: 'Decision',
  },
  {
    name: 'Education Achievement (Board Marks)',
    input: 'Scored 94% in my 12th board exams after studying super hard!',
    expectedTopic: 'Education',
    expectedType: 'Achievement',
  },
  {
    name: 'Education Setback (Exam Failure)',
    input: 'Failed my semester maths exam and got a backlog, really anxious about ghar pe kya hoga.',
    expectedTopic: 'Education',
    expectedType: 'Failure',
  },
  {
    name: 'Education Gap Year (Uncertainty)',
    input: 'I am confused whether I should take a gap year to prepare for CAT exam or join a tier-3 college?',
    expectedTopic: 'Education',
    expectedType: 'Uncertainty',
  },
  {
    name: 'Marriage Controversial Opinion',
    input: 'I honestly do not want to get married ever and prefer staying single.',
    expectedTopic: 'Marriage',
    expectedType: 'Controversial opinion',
  },
  {
    name: 'Marriage Decision (Reject Rishta)',
    input: 'Rejected an arranged marriage rishta because our values did not match at all.',
    expectedTopic: 'Marriage',
    expectedType: 'Decision',
  },
  {
    name: 'Relationship Secret Dating',
    input: 'Started dating someone from office and hiding it from parents for now.',
    expectedTopic: 'Relationship',
    expectedType: 'Personal choice',
  },
  {
    name: 'Relationship Breakup',
    input: 'Had a bad breakup with my girlfriend yesterday, feeling totally drained.',
    expectedTopic: 'Relationship',
    expectedType: 'Failure',
  },
  {
    name: 'Money Controversial Boundary (Salary)',
    input: 'Fed up of relatives asking my exact salary package, told them it is none of their business.',
    expectedTopic: 'Money',
    expectedType: 'Controversial opinion',
  },
  {
    name: 'Money Big Purchase (iPhone/Bike)',
    input: 'Bought a new iPhone and planned a solo trip to Goa with my own bonus!',
    expectedTopic: 'Money',
    expectedType: 'Personal choice',
  },
  {
    name: 'Lifestyle Moving Out (Same City)',
    input: 'Moved out into a rented flat in the same city because living at home had zero privacy.',
    expectedTopic: 'Lifestyle',
    expectedType: 'Decision',
  },
  {
    name: 'Lifestyle Late Night Food',
    input: 'Ordered paneer butter masala at 1 AM and woke up at 12 PM on Sunday.',
    expectedTopic: 'Lifestyle',
    expectedType: 'Personal choice',
  },
  {
    name: 'Lifestyle Haircut / Tattoo',
    input: 'Got a bold buzz haircut and a small forearm tattoo yesterday.',
    expectedTopic: 'Lifestyle',
    expectedType: 'Personal choice',
  },
  {
    name: 'Family / Relative Clash',
    input: 'Left the family WhatsApp group because Pados Wali Aunty and Bua kept forwarding taane.',
    expectedTopic: 'Family',
    expectedType: 'Decision',
  },
  {
    name: 'Other General Dilemma',
    input: 'Not sure if I should adopt a rescued street puppy or wait until next year?',
    expectedTopic: 'Other',
    expectedType: 'Uncertainty',
  },
  {
    name: 'Hinglish Exact: Maine job chhod di hai',
    input: 'Maine job chhod di hai',
    expectedTopic: 'Career',
    expectedType: 'Decision',
  },
  {
    name: 'Hinglish Exact: Abhi shaadi nahi karni',
    input: 'Abhi shaadi nahi karni',
    expectedTopic: 'Marriage',
    expectedType: 'Controversial opinion',
  },
  {
    name: 'Hinglish Exact: Business start kiya hai',
    input: 'Business start kiya hai',
    expectedTopic: 'Career',
    expectedType: 'Decision',
  },
];

const results = [];
const allDialogues = new Set();

for (const scenario of TEST_SCENARIOS) {
  const report = generateVerdictReport(scenario.input, 'auto');

  assert.equal(
    report.situation.topic,
    scenario.expectedTopic,
    `${scenario.name}: expected topic ${scenario.expectedTopic}, got ${report.situation.topic}`
  );
  assert.equal(
    report.situation.situationType,
    scenario.expectedType,
    `${scenario.name}: expected type ${scenario.expectedType}, got ${report.situation.situationType}`
  );
  assert.ok(
    report.verdicts.length >= 2 && report.verdicts.length <= 4,
    `${scenario.name}: expected 2-4 relatives, got ${report.verdicts.length}`
  );
  assert.ok(report.situation.mainConflict.length > 15, 'Missing mainConflict');
  assert.ok(report.scoreReason.length > 15, 'Missing scoreReason');
  assert.equal(report.scoreFactors.length, 4, 'Expected 4 logical score factors');
  assert.ok(report.whatsappMessages.length >= 2, 'Expected believable WhatsApp thread');
  assert.ok(report.featuredMeme && report.featuredMeme.imagePath, 'Expected featured meme slot');
  assert.ok(report.finalPunchline.length > 15, 'Expected memorable final punchline');
  assert.ok(report.heroReplies.length >= 1, 'Expected at least 1 hero punchline reply');
  assert.ok(report.survivalComebacks.length >= 2, 'Expected context-specific comebacks');

  // Ensure no banned surname/caste words appear in output
  for (const v of report.verdicts) {
    assert.ok(
      !/(sharma|verma|pandit|biradari|gotra|caste)/i.test(v.dialogue),
      `${scenario.name}: banned surname/community term in ${v.dialogue}`
    );
  }

  // Ensure no duplicate dialogues within the same report
  const uniqueInReport = new Set(report.verdicts.map((v) => v.dialogue));
  assert.equal(
    uniqueInReport.size,
    report.verdicts.length,
    `${scenario.name}: duplicate dialogue inside report`
  );

  for (const v of report.verdicts) {
    allDialogues.add(`${v.id}:${v.dialogue}`);
  }

  results.push({
    name: scenario.name,
    topic: report.situation.topic,
    type: report.situation.situationType,
    emotion: report.situation.emotionalContext,
    score: report.riskScore,
    relatives: report.verdicts.map((v) => v.name).join(', '),
  });
}

// Verify logical risk score differentiation
const careerAch = results.find((r) => r.name.includes('Career Achievement'));
const eduAch = results.find((r) => r.name.includes('Education Achievement'));
const antiMarriage = results.find((r) => r.name.includes('Marriage Controversial'));
const quitJob = results.find((r) => r.name.includes('Resign without offer'));

assert.ok(
  careerAch.score < quitJob.score,
  `Expected achievement (${careerAch.score}) < risky resign (${quitJob.score})`
);
assert.ok(
  eduAch.score < antiMarriage.score,
  `Expected 94% board marks (${eduAch.score}) < refusing marriage (${antiMarriage.score})`
);

// Verify distinct relative subsets across scenarios (not forcing all 6 every time)
const relativeSets = new Set(results.map((r) => r.relatives));
assert.ok(
  relativeSets.size >= 8,
  `Expected varied relative selections, got only ${relativeSets.size} unique sets`
);

// Verify every meme image in catalog exists locally in public/memes/
for (const meme of MEME_CATALOG) {
  const filePath = path.resolve(process.cwd(), 'public', meme.imagePath.replace(/^\//, ''));
  assert.ok(fs.existsSync(filePath), `Missing meme image on disk: ${filePath}`);
  const stats = fs.statSync(filePath);
  assert.ok(stats.size > 5000, `Meme image unexpectedly tiny (${stats.size}B): ${filePath}`);
}

console.log(`PASSED ${results.length} scenarios + ${MEME_CATALOG.length} real meme image checks! Unique dialogues: ${allDialogues.size}, Unique relative combinations: ${relativeSets.size}`);
for (const r of results) {
  console.log(
    `- [${r.score}/100] ${r.name} => ${r.topic} | ${r.type} | ${r.emotion} | Relatives: ${r.relatives}`
  );
}
