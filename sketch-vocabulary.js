import { threePools } from './three-round.js';

// A drawing-focused selection from the shared bilingual library. Each category
// is broad enough to help the bluffer without giving away the exact prompt.
const groups = {
 easy: {
  animals: 'cat|dog|elephant|monkey|rabbit|penguin|snake|frog|giraffe|panda',
  food: 'apple|banana|watermelon|carrot|pizza|hamburger|egg|cake|bread|ice cube',
  home: 'chair|sofa|bed|pillow|door|window|table|spoon|fork|cup',
  outdoors: 'tree|flower|sun|moon|rainbow|cloud|rain|snow|bridge|island',
  belongings: 'shoe|sock|shirt|coat|cap|crown|pencil|book|ball|kite',
  actions: 'swimming|running|dancing|singing|sleeping|fishing|brushing teeth|flying a kite|walking a dog|making a snowman'
 },
 medium: {
  food: 'hotpot|roast duck|dumpling|spring roll|sushi|taco|croissant|cheesecake|bubble tea|ice cream',
  travel: 'airport|railway station|ferry terminal|passport|suitcase|boarding pass|cable car|hot-air balloon|submarine|lighthouse',
  arts: 'violin|accordion|trumpet|harp|orchestra|choir|ballet|calligraphy|pottery|origami',
  tools: 'microwave|vacuum cleaner|rolling pin|whisk|stapler|hole punch|electric drill|projector|stethoscope|fire extinguisher',
  nature: 'waterfall|canyon|cliff|glacier|iceberg|geyser|coral reef|oasis|tornado|avalanche',
  activities: 'wedding|graduation ceremony|interview|hiking|surfing|diving|fencing|archery|ski jumping|street dance'
 },
 hard: {
  feelings: 'resentment|envy|jealousy|remorse|shame|awe|ambivalence|apprehension|melancholy|despair',
  character: 'integrity|honesty|loyalty|fairness|accountability|humility|altruism|self-discipline|vanity|arrogance',
  society: 'democracy|monarchy|bureaucracy|diplomacy|globalisation|urbanisation|industrialisation|segregation|solidarity|social mobility',
  science: 'inertia|momentum|buoyancy|surface tension|resonance|erosion|evaporation|condensation|natural selection|mutation',
  storytelling: 'metaphor|exaggeration|irony|foreshadowing|personification|flashback|symbolism|allegory|satire|unreliable narration',
  ideas: 'coincidence|fate|scarcity|opportunity cost|free-rider problem|sunk cost|tragedy of the commons|paradox|contradiction|innovation'
 }
};
const words = new Map(Object.values(threePools).flat().map(word => [word.en, word]));
export const sketchPools = Object.fromEntries(Object.entries(groups).map(([level, categories]) => [level,
 Object.entries(categories).flatMap(([category, entries]) => entries.split('|').map(entry => {
  const word = words.get(entry);
  if (!word) throw new Error(`Missing sketch prompt: ${entry}`);
  return {...word, category, id: `${level}:${word.en}`};
 }))
]));
