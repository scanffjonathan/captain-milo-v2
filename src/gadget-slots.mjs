// Un seul gadget porté par endroit du corps (héros et animaux) : en mettre un
// range celui qui occupait la place, sans le perdre. Chaque gadget déclare son `slot`.
// Mains : `rightHand` est celle du personnage, donc à gauche de l'image.
export const SLOTS = ['head', 'neck', 'back', 'rightHand', 'leftHand', 'feet'];

/* Milo ; ceux de Mila et des animaux sont dans MILA_GADGETS et COMPANION_GADGETS. */
export const MILO_GADGETS = {
  cape: { slot: 'back' }, shield: { slot: 'leftHand' }, islandHelmet: { slot: 'head' },
  binoculars: { slot: 'rightHand' }, stadiumBoots: { slot: 'feet' }, lasso: { slot: 'rightHand' }, hammer: { slot: 'rightHand' }, wingedHelmet: { slot: 'head' }, starShield: { slot: 'leftHand' }, dragonWings: { slot: 'back' }
};

const sameSlot = (gadgets, id, other) => other !== id && !!gadgets[id]?.slot && gadgets[id].slot === gadgets[other]?.slot;

/* `owner` contient `equipment` (gagnés) et `equipped` (portés). Répond si le gadget est porté. */
export function toggleGadget(owner, gadgets, id) {
  if (!owner.equipment[id]) return false;
  owner.equipped[id] = !owner.equipped[id];
  if (owner.equipped[id]) for (const other of Object.keys(owner.equipped)) if (sameSlot(gadgets, id, other)) owner.equipped[other] = false;
  return owner.equipped[id];
}

/* Profil enregistré avec deux gadgets au même endroit : le dernier de la liste
   (le plus récent) reste porté. Rien n'est retiré de l'armoire. */
export function keepOnePerSlot(owner, gadgets) {
  if (!owner?.equipment || !owner.equipped) return false;
  let changed = false;
  const worn = Object.keys(gadgets).filter(id => owner.equipment[id] && owner.equipped[id]);
  worn.forEach((id, i) => { if (worn.slice(i + 1).some(other => sameSlot(gadgets, id, other))) { owner.equipped[id] = false; changed = true; } });
  return changed;
}
