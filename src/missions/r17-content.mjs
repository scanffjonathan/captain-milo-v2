// Répertoire statique R17 : aucune combinaison ni mot n'est généré au hasard.
// Les codes sont de simples CV ; ils ne sont jamais présentés comme des mots.
export const R17_CODES=Object.freeze([
 'LA','LI','LO','LU','MA','MI','MO','MU','PA','PI','PO','PU','TA','TI','TO','TU',
 'SA','SI','SO','SU','ZA','ZI','ZO','ZU','RA','RI','RO','RU','DA','DI','DO','DU',
 'FA','FI','FO','FU','JA','JI','JO','JU','VA','VI','VO','VU','BA','BI','BO','BU',
 'NA','NI','NO','NU',
].map(code=>Object.freeze({id:`R17-CV-${code}`,code,graphs:[...code.toLowerCase()]})));

// Chaque mot a une prononciation et des prérequis explicitement contrôlés.
// S est initial dans SALAMI ; aucun S entre voyelles ou graphème muet n'est exigé.
export const R17_WORDS=Object.freeze([
 {id:'R17-MOT-PAPA',word:'PAPA',graphs:['p','a'],syllables:['PA','PA']},
 {id:'R17-MOT-PAPI',word:'PAPI',graphs:['p','a','i'],syllables:['PA','PI']},
 {id:'R17-MOT-PUMA',word:'PUMA',graphs:['p','u','m','a'],syllables:['PU','MA']},
 {id:'R17-MOT-TUBA',word:'TUBA',graphs:['t','u','b','a'],syllables:['TU','BA']},
 {id:'R17-MOT-SALAMI',word:'SALAMI',graphs:['s','a','l','m','i'],syllables:['SA','LA','MI']},
 {id:'R17-MOT-LAMA',word:'LAMA',graphs:['l','a','m'],syllables:['LA','MA']},
 {id:'R17-MOT-AMI',word:'AMI',graphs:['a','m','i'],syllables:['A','MI']},
].map(item=>Object.freeze(item)));

export const R17_SEQUENCES=Object.freeze([
 ['MA','MI'],['MI','MA'],['LA','LI'],['LI','LA'],['PA','PI'],['PI','PA'],
 ['TA','TI'],['TI','TA'],['SA','SI'],['SI','SA'],['RA','RI'],['RI','RA'],
 ['MA','LA'],['LA','MA'],['PA','TA'],['TA','PA'],['MO','LO'],['LO','MO'],
].map(parts=>Object.freeze({id:`R17-SEQ-${parts.join('-')}`,parts,code:parts.join('–')})));

export const R17_SOUNDS=Object.freeze({
 l:{sound:'llll',example:'lama'},m:{sound:'mmmm',example:'maman'},p:{sound:'/p/',example:'papa'},
 t:{sound:'/t/',example:'tapis'},s:{sound:'ssss',example:'salade'},z:{sound:'zzzz',example:'zéro'},
 r:{sound:'rrrr',example:'robot'},d:{sound:'/d/',example:'domino'},f:{sound:'ffff',example:'fusée'},
 j:{sound:'jjjj',example:'jupe'},v:{sound:'vvvv',example:'vélo'},b:{sound:'/b/',example:'banane'},
 n:{sound:'nnnn',example:'navire'},a:{sound:'aaa',example:'avion'},u:{sound:'uuu',example:'jupe'},
 i:{sound:'iii',example:'igloo'},o:{sound:'ooo',example:'piano'},
});
