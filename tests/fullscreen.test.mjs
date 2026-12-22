import test from 'node:test';
import assert from 'node:assert/strict';
import { createFullscreenController } from '../src/fullscreen.mjs';
function fixture(supported=true){
 const doc=new EventTarget();doc.fullscreenEnabled=supported;doc.fullscreenElement=null;
 doc.documentElement={async requestFullscreen(){doc.fullscreenElement=doc.documentElement;doc.dispatchEvent(new Event('fullscreenchange'));}};
 doc.exitFullscreen=async()=>{doc.fullscreenElement=null;doc.dispatchEvent(new Event('fullscreenchange'));};
 const button=new EventTarget();button.parentElement={hidden:true,compact:false,classList:{toggle(name,on){button.parentElement[name]=on;}}};button.attrs={};button.setAttribute=(name,value)=>button.attrs[name]=value;
 return {doc,button,status:{textContent:''}};
}
test('plein écran : entrée, sortie et changement externe restent synchronisés',async()=>{
 const {doc,button,status}=fixture();const control=createFullscreenController(doc,button,status);
 control.setCompact(false);assert.equal(button.parentElement.hidden,false);assert.equal(button.attrs['aria-pressed'],'false');
 button.dispatchEvent(new Event('click'));await Promise.resolve();assert.equal(button.attrs['aria-pressed'],'true');assert.equal(button.textContent,'Quitter le plein écran');
 doc.fullscreenElement=null;doc.dispatchEvent(new Event('fullscreenchange'));assert.equal(button.attrs['aria-pressed'],'false');
 button.dispatchEvent(new Event('click'));await Promise.resolve();button.dispatchEvent(new Event('click'));await Promise.resolve();assert.equal(doc.fullscreenElement,null);
});
test('plein écran indisponible ou refusé : message clair sans effet sur la page',async()=>{
 const bad=fixture(false);createFullscreenController(bad.doc,bad.button,bad.status);assert.equal(bad.button.disabled,true);assert.match(bad.status.textContent,/indisponible/);
 const fail=fixture();fail.doc.documentElement.requestFullscreen=async()=>{throw new Error('refus');};createFullscreenController(fail.doc,fail.button,fail.status);fail.button.dispatchEvent(new Event('click'));await Promise.resolve();await Promise.resolve();assert.match(fail.status.textContent,/pas pu/);assert.equal(fail.button.attrs['aria-pressed'],'false');
});
test('plein écran : icône disponible hors accueil, y compris après une sortie due à la veille',async()=>{
 const {doc,button,status}=fixture();const control=createFullscreenController(doc,button,status);
 control.setCompact(true);assert.equal(button.parentElement.hidden,false);assert.equal(button.parentElement.compact,true);assert.equal(button.attrs['aria-label'],'Plein écran');
 button.dispatchEvent(new Event('click'));await Promise.resolve();assert.equal(button.attrs['aria-label'],'Quitter le plein écran');
 doc.fullscreenElement=null;doc.dispatchEvent(new Event('fullscreenchange'));assert.equal(button.attrs['aria-label'],'Plein écran');assert.match(button.innerHTML,/<svg/);
 button.dispatchEvent(new Event('click'));await Promise.resolve();assert.equal(doc.fullscreenElement,doc.documentElement);
 control.setCompact(false);assert.equal(button.parentElement.compact,false);assert.equal(button.textContent,'Quitter le plein écran');
});
test('plein écran indisponible : aucune icône pendant les jeux, message conservé à l’accueil',()=>{
 const {doc,button,status}=fixture(false);const control=createFullscreenController(doc,button,status);
 control.setCompact(true);assert.equal(button.parentElement.hidden,true);control.setCompact(false);assert.equal(button.parentElement.hidden,false);
});
