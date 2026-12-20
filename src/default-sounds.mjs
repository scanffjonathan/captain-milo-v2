// Déclaration initiale demandée par le parent : elle n'est pas une observation.
export const DEFAULT_SIMPLE_SOUNDS=Object.freeze(['l','m','p','t','s','z','r','d','f','j','v','b','n','a','u','i','o']);
const VERSION=1;

export function applyDefaultSounds(profile){
 if(profile.simpleSoundsDefaultsVersion>=VERSION)return false;
 profile.parentDeclarations ||= {visualAlphabet:true};
 const defaults=new Set(profile.defaultSimpleSounds||[]);
 for(const sound of DEFAULT_SIMPLE_SOUNDS){
  if(profile.parentDeclarations[sound]==null){profile.parentDeclarations[sound]='known';defaults.add(sound);}
 }
 profile.defaultSimpleSounds=[...defaults];
 profile.simpleSoundsDefaultsVersion=VERSION;
 return true;
}
