// Contenu de la fiche pédagogique M03 v1.1. Ces données ne modifient pas les
// banques des missions 1 et 2 et ne rendent pas les prérequis automatiquement acquis.
export const MISSION_03 = Object.freeze({
  id: 'mission.03.zoo',
  title: 'Les animaux se sont échappés',
  introductionImage: './mission-03-introduction.webp',
  puzzleImage: './mission-03-puzzle.webp',
  story: [
    'Le Docteur Panne rêve d’avoir plein d’animaux pour admirer ses inventions.',
    'Il a donc bricolé une télécommande pour ouvrir les portes du zoo.',
    'Mais il a appuyé sur le mauvais bouton : toutes les portes se sont ouvertes en même temps !',
    'Les animaux se promènent partout et le Docteur Panne ne sait plus comment les faire rentrer.',
  ],
  invitation: 'Aide Captain Milo à retrouver les animaux et à les ramener dans leurs enclos !',
  challenges: [
    { id: 'M03.D01', title: 'Réactiver les portes du zoo' },
    { id: 'M03.D02', title: 'Retrouver les animaux' },
    { id: 'M03.D03', title: 'Réparer les serrures' },
    { id: 'M03.D04', title: 'Suivre les traces' },
    { id: 'M03.D05', title: 'Ouvrir les enclos' },
    { id: 'M03.D06', title: 'Reconstruire les pancartes' },
    { id: 'M03.D07', title: 'Ramener les animaux chez eux' },
  ],
});

const makeCards = (words, expected, presentation = 'word') => words.map((word, i) => ({
  id: `${i}-${word.toLowerCase()}`, word, presentation, expected: expected.includes(word),
}));

// Préfixes réguliers uniquement : « maison », « lampe » et « lion » ne
// doivent pas servir de cibles de lecture des deux premiers phonèmes.
const prefixRows = [
  ['ECR9', 'ma', ['MAMAN','MICRO','LAPIN','MALADE','LIT','MAGIE'], ['MAMAN','MALADE','MAGIE']],
  ['ECR10', 'mi', ['MINUTE','LICORNE','MAGIE','MICRO','LAPIN','MITAINE'], ['MINUTE','MICRO','MITAINE']],
  ['ECR11', 'la', ['LAVABO','LIT','MAMAN','LAPIN','MICRO','LIMACE'], ['LAVABO','LAPIN']],
  ['ECR12', 'li', ['LIMACE','LAPIN','MICRO','LICORNE','MALADE','LIT'], ['LIMACE','LICORNE','LIT']],
  ['ECR13', 'ma', ['mardi','limace','micro','marin','lavabo','mitaine'], ['mardi','marin']],
  ['ECR14', 'mi', ['madame','minute','lilas','micro','lacet','mitaine'], ['minute','micro','mitaine']],
  ['ECR15', 'la', ['lacet','licorne','magie','lavabo','libellule','minute'], ['lacet','lavabo']],
  ['ECR16', 'li', ['lilas','lavabo','minute','libellule','maman','lapin'], ['lilas','libellule']],
  ['ECR17', 'ma', ['MAMAN','MICRO','MALADE','MINUTE','MAGIE','AMI'], ['MAMAN','MALADE','MAGIE']],
  ['ECR18', 'mi', ['minute','magie','micro','maman','mitaine','ami'], ['minute','micro','mitaine']],
];

export const M03_WRITTEN_PREFIX_ITEMS = prefixRows.map(([id, target, words, expected]) => ({
  id: `M03-${id}`, mechanic: 'card_multiselect', objective: 'WORD_PREFIX.code',
  target, requiredGraphs: id === 'ECR17' || id === 'ECR18' ? ['a','m','i'] : ['a','m','i','l'],
  mode: 'automatic', cards: makeCards(words, expected),
}));

const mixedPrefixRows = [
  ['ECR5','ma',[['marteau','image'],['MAMAN','word'],['micro','image'],['MALADE','word'],['limace','image'],['MINUTE','word']],['marteau','MAMAN','MALADE']],
  ['ECR6','mi',[['micro','image'],['MAGIE','word'],['lapin','image'],['MITAINE','word'],['lit','image'],['MINUTE','word']],['micro','MITAINE','MINUTE']],
  ['ECR7','la',[['lapin','image'],['LAVABO','word'],['limace','image'],['MAMAN','word'],['micro','image'],['LICORNE','word']],['lapin','LAVABO']],
  ['ECR8','li',[['licorne','image'],['LIMACE','word'],['maman','image'],['LAPIN','word'],['micro','image'],['LIT','word']],['licorne','LIMACE','LIT']],
  ['ECR5B','ma',[['malade','image'],['MAMAN','word'],['micro','image'],['MAGIE','word'],['limace','image'],['MINUTE','word']],['malade','MAMAN','MAGIE']],
  ['ECR6B','mi',[['mitaine','image'],['MICRO','word'],['malade','image'],['MINUTE','word'],['lapin','image'],['MAGIE','word']],['mitaine','MICRO','MINUTE']],
  ['ECR7B','la',[['lama','image'],['LAPIN','word'],['micro','image'],['LAVABO','word'],['maman','image'],['LIMACE','word']],['lama','LAPIN','LAVABO']],
  ['ECR8B','li',[['lit','image'],['LICORNE','word'],['lapin','image'],['LIMACE','word'],['micro','image'],['MAMAN','word']],['lit','LICORNE','LIMACE']],
];

export const M03_MIXED_PREFIX_ITEMS = mixedPrefixRows.map(([id, target, rows, expected]) => ({
  id: `M03-${id}`, mechanic: 'card_multiselect', objective: 'WORD_PREFIX.code', target,
  requiredGraphs: ['a','m','i','l'], mode: 'automatic',
  cards: rows.map(([word, presentation], index) => ({ id:`${index}-${word.toLowerCase()}`, word, presentation, expected:expected.includes(word) })),
}));

const imagePrefixRows = [
  ['ECR1','ma',['marteau','micro','malade','lapin','limace','maman'],['marteau','malade','maman']],
  ['ECR2','mi',['micro','magie','limace','minute','lapin','maman'],['micro','minute']],
  ['ECR3','la',['lapin','limace','maman','lavabo','micro','lit'],['lapin','lavabo']],
  ['ECR4','li',['lapin','lit','micro','magie','licorne','limace'],['lit','licorne','limace']],
  ['ECR1B','ma',['maman','minute','malade','lit','magie','limace'],['maman','malade','magie']],
  ['ECR2B','mi',['minute','malade','micro','lapin','limace','mitaine'],['minute','micro','mitaine']],
  ['ECR3B','la',['lama','limace','maman','lavabo','micro','lit'],['lama','lavabo']],
  ['ECR4B','li',['lapin','lit','minute','magie','licorne','limace'],['lit','licorne','limace']],
];

export const M03_LABELLED_PREFIX_ITEMS = imagePrefixRows.map(([id, target, words, expected]) => ({
  id: `M03-${id}`, mechanic:'card_multiselect', objective:'WORD_PREFIX.code', target,
  requiredGraphs:['a','m','i','l'], mode:'automatic', cards:makeCards(words, expected, 'image_word'),
}));

const oralTraceRows = [
  ['TRACE1','la',['lama','limace','maman','micro','lune','lapin'],['lama','lapin']],
  ['TRACE2','li',['lit','lama','micro','magie','limace','lion'],['lit','limace']],
  ['TRACE3','ma',['maman','lama','micro','maison','lit','magie'],['maman','magie']],
  ['TRACE4','mi',['micro','malade','limace','lapin','maman'],['micro']],
  ['TRACE5','la',['lapin','licorne','micro','lampe','maman','lune'],['lapin']],
  ['TRACE6','li',['licorne','lion','lama','micro','magie','lampe'],['licorne']],
  ['TRACE7','mi',['micro','mitaine','lit','lama','maman','lune'],['micro','mitaine']],
];

export const M03_ORAL_TRACE_ITEMS = oralTraceRows.map(([id, target, words, expected]) => ({
  id:`M03-${id}`, mechanic:'card_multiselect', objective:'OR_SYL_INIT.match', target,
  requiredGraphs:['a','m','i','l'], mode:'automatic', cards:makeCards(words, expected, 'image'),
}));

const phonemeRows = [
  ['PORTE1','l','L',['A','M','L','I','N'],'encode'],
  ['PORTE2','m','m',['a','m','l','i','n'],'encode'],
  ['PORTE3','i','I',['M','L','I','A','O'],'encode'],
  ['PORTE4','a','a',['l','i','m','a','o'],'encode'],
  ['PORTE5','l','L',[],'decode'], ['PORTE6','m','m',[],'decode'],
  ['PORTE7','i','i',[],'decode'], ['PORTE8','a','a',[],'decode'],
];

export const M03_PHONEME_ITEMS = phonemeRows.map(([id, target, graph, choices, direction]) => ({
  id:`M03-${id}`, mechanic:direction === 'encode' ? 'sound_to_graph' : 'graph_to_sound',
  objective:`GP_${direction === 'encode' ? 'ENC' : 'DEC'}.gp.${target}.${target}`,
  target, graph, choices, expected:graph, direction,
  mode:direction === 'encode' ? 'automatic' : 'parent_oral',
}));

const initialHuntRows = [
  ['CHA1','l',['lapin','igloo','maison','avion','micro'],['lapin']],
  ['CHA2','m',['lion','lune','micro','image','iguane'],['micro']],
  ['CHA3','i',['iguane','lit','pirate','micro','lama','arbre'],['iguane']],
  ['CHA4','l',['lama','lune','igloo','malade','ananas','micro'],['lama','lune']],
  ['CHA5','m',['maison','mouton','lion','iguane','avion','lapin'],['maison','mouton']],
  ['CHA6','a',['arbre','lune','igloo','avion','lapin','maison'],['arbre','avion']],
  ['CHA7','i',['igloo','micro','avion','pirate','moto'],['igloo']],
  ['CHA8','a',['maison','ananas','igloo','micro','mouton'],['ananas']],
  ['CHA9','l',['lama','lune','malade','ananas','moto','iguane'],['lama','lune']],
  ['CHA10','m',['maison','mouton','avion','arbre','igloo','lapin'],['maison','mouton']],
  ['CHA11','i',['igloo','avion','maison','mouton','ananas'],['igloo']],
  ['CHA12','a',['ananas','micro','moto','mouton','iguane'],['ananas']],
];

export const M03_INITIAL_HUNTS = initialHuntRows.map(([id, target, words, expected]) => ({
  id:`M03-${id}`, mechanic:'card_multiselect', objective:`PH_INIT.${target}`, target,
  requiredGraphs:[target], mode:'automatic', cards:makeCards(words, expected, 'image'),
}));

export const M03_INITIAL_WRITTEN_ITEMS = [
  {id:'M03-INIT-E1',target:'l',cards:makeCards(['lapin','micro','lune','igloo','moto','lit'],['lapin','lune','lit'],'image_word')},
  {id:'M03-INIT-E2',target:'m',cards:[['maison','image'],['MICRO','word'],['lune','image'],['LAPIN','word'],['iguane','image'],['MOTO','word']].map(([word,presentation],i)=>({id:`${i}-${word}`,word,presentation,expected:['maison','MICRO','MOTO'].includes(word)}))},
  {id:'M03-INIT-E3',target:'l',cards:makeCards(['LAPIN','MICRO','LIT','MAMAN','IGLOO','LUNE'],['LAPIN','LIT','LUNE'])},
  {id:'M03-INIT-E4',target:'m',cards:makeCards(['micro','lit','maman','iguane','moto','lapin'],['micro','maman','moto'])},
  {id:'M03-INIT-E1B',target:'l',cards:makeCards(['lama','maman','lion','avion','micro','lune'],['lama','lion','lune'],'image_word')},
  {id:'M03-INIT-E2B',target:'m',cards:[['mouton','image'],['MAMAN','word'],['lapin','image'],['LUNE','word'],['arbre','image'],['MICRO','word']].map(([word,presentation],i)=>({id:`${i}-${word}`,word,presentation,expected:['mouton','MAMAN','MICRO'].includes(word)}))},
  {id:'M03-INIT-E3B',target:'l',cards:makeCards(['LAMA','MAMAN','LION','IGUANE','LUNE','MICRO'],['LAMA','LION','LUNE'])},
  {id:'M03-INIT-E4B',target:'m',cards:makeCards(['mouton','lune','maman','igloo','micro','lama'],['mouton','maman','micro'])},
].map(item=>({...item,mechanic:'card_multiselect',objective:'WORD_PREFIX.phoneme',requiredGraphs:['a','m','i','l'],mode:'automatic'}));

const wordRows = [
  ['MOT1','lama',['LA','MA','LI','MI','A','I'],['LA','MA']],
  ['MOT2','ami',['MA','MI','LA','LI','A','I'],['A','MI']],
  ['MOT3','lama',['l','a','m','a','i','n'],['l','a','m','a']],
  ['MOT4','ami',['a','m','i','l','n','o'],['a','m','i']],
];

export const M03_WORD_BUILD_ITEMS = wordRows.map(([id, target, values, expected]) => ({
  id:`M03-${id}`, mechanic:'word_builder', objective:'WORD_BUILD.2syl', target,
  secondary:[`word.${target}.build`], requiredGraphs:id === 'MOT1' || id === 'MOT2' ? ['l','a','m','i'] : target === 'lama' ? ['l','a','m'] : ['a','m','i'],
  tiles:values.map((value, index) => ({ id:`${id}-${index}`, value })), expected, mode:'automatic',
}));

const sequenceRows = [
  ['SEQ1','LA–MI',['LA–MI','LI–MI','MA–MI','LA–MA','MI–LA','LA–LI']],
  ['SEQ2','MI–LA',['MI–LI','MA–LA','MI–LA','LI–LA','LA–MI','MI–MA']],
  ['SEQ3','LI–MA',['LI–MA','LA–MA','MI–MA','LI–MI','MA–LI','LI–LA']],
  ['SEQ4','MA–LI',['MA–MI','LA–LI','LI–MA','MA–LI','MI–LI','MA–LA']],
  ['SEQ5','LA–LA',['LI–LA','LA–LI','MA–LA','LA–MA','LA–LA','LI–LI']],
  ['SEQ6','MI–MI',['MA–MI','MI–MA','LI–MI','MI–LI','MA–MA','MI–MI']],
];

export const M03_SEQUENCE_ITEMS = sequenceRows.map(([id, target, choices]) => ({
  id: `M03-${id}`, mechanic: 'spoken_sequence_choice', objective: 'SYL_SEQ.two_CV',
  requiredGraphs: ['a','m','i','l'], target, choices, expected: target, mode: 'automatic',
}));

export const M03_TRANSFORMS = [
  ['TRF1','MA','MI','vowel'], ['TRF2','MI','LI','consonant'],
  ['TRF3','LI','LA','vowel'], ['TRF4','LA','MA','consonant'],
  ['TRF5','ma','la','consonant'], ['TRF6','li','mi','consonant'],
  ['TRF7','la','li','vowel'], ['TRF8','mi','ma','vowel'],
].map(([id, from, target, change]) => ({
  id: `M03-${id}`, mechanic: 'syllable_transform', objective: `SYL_MAN.replace_${change}`,
  requiredGraphs: ['a','m','i','l'], from, target, mode: 'automatic',
}));

export const M03_NEW_IMAGE_ASSETS = Object.freeze(['lama','lapin','limace','lit','lune','lion','loup','licorne','lampe']);

// Alternative préconstruite pour renouveler les images sans introduire L.
export const M03_FALLBACK_PREFIX_ITEMS = [
  { id:'M03-ECR17B', target:'ma', words:['MAMAN','MICRO','MINUTE','MALADE','MITAINE','AMI'], expected:['MAMAN','MALADE'] },
  { id:'M03-ECR18B', target:'mi', words:['mitaine','maman','minute','malade','micro','ami'], expected:['mitaine','minute','micro'] },
].map(({id,target,words,expected}) => ({
  id, mechanic:'card_multiselect', objective:'WORD_PREFIX.code', target,
  requiredGraphs:['a','m','i'], mode:'automatic', cards:makeCards(words,expected),
}));

// Les premières syllabes orales sont indiquées explicitement : le début écrit
// de maison, lampe ou lion n'est pas assimilé à /ma/, /la/ ou /li/.
export const M03_ORAL_INITIALS = Object.freeze({
  lama:'la', lapin:'la', limace:'li', lit:'li', licorne:'li',
  lune:'lun', lion:'lion', loup:'lou', lampe:'lam', maison:'mai',
  maman:'ma', magie:'ma', malade:'ma', micro:'mi', minute:'mi', mitaine:'mi',
});
