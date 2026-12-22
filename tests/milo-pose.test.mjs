import test from 'node:test';
import assert from 'node:assert/strict';
import {renderMiloPose} from '../src/milo-pose.mjs';

test('chaque pose ne montre que les gadgets gagnés et équipés',()=>{
 const rewards={equipment:{cape:true,shield:true,islandHelmet:true,binoculars:true,stadiumBoots:true},equipped:{cape:true,shield:true,islandHelmet:true,binoculars:true,stadiumBoots:true}};
 for(const pose of ['neutral','success','try','run','tuck','fly']){
  const html=renderMiloPose(rewards,pose);
  for(const name of ['cape','shield','helmet','binoculars','boot-left','boot-right'])assert.match(html,new RegExp(`accessory-${name}`));
  assert.match(html,new RegExp(`pose-${pose}`));
 }
 rewards.equipped.shield=false;
 rewards.equipment.cape=false;
 const html=renderMiloPose(rewards,'run');
 assert.doesNotMatch(html,/accessory-cape|accessory-shield/);
 assert.match(html,/accessory-helmet/);
 assert.throws(()=>renderMiloPose(rewards,'inconnue'),RangeError);
});

test('le casque porté est tracé dans le repère de l’image de chaque pose',async()=>{
 const {readFileSync}=await import('node:fs');
 const rewards={equipment:{islandHelmet:true},equipped:{islandHelmet:true}};
 for(const pose of ['neutral','success','try','run','tuck','fly']){
  const html=renderMiloPose(rewards,pose);
  const png=readFileSync(new URL(`../public/${html.match(/captain-milo-\w+\.png/)[0]}`,import.meta.url));
  assert.match(html,new RegExp(`accessory-helmet"[^>]*><svg viewBox="0 0 ${png.readUInt32BE(16)} ${png.readUInt32BE(20)}"`),pose);
 }
});
