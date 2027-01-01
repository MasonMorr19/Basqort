import test from 'node:test';
import assert from 'node:assert/strict';
import { initialPalaceState, palaceReducer, wordIdentity } from '../src/hooks/palaceState.js';
import { processVocabulary } from '../src/data/vocabulary.js';
const words = processVocabulary();
const world = words.find(w => w.r === 'мир' && w.e === 'world');
const peace = words.find(w => w.r === 'мир' && w.e === 'peace');
const soul = { id:'soul:theme:3',r:'мир',e:'peace',cat:'soul' };
const pronoun = { id:'quick-pronoun:я',r:'я',e:'',cat:'quick' };
const toggle = (state,word) => palaceReducer(state,{type:'TOGGLE_WORD',word});
const add = (state,word) => palaceReducer(state,{type:'ADD_WORD',word});
test('source vocabulary counts, stable unique entry IDs',()=>{
  assert.equal(words.length,1178);
  assert.equal(new Set(words.map(w=>w.r)).size,1130);
  assert.equal(new Set(words.map(w=>w.cat)).size,19);
  assert.equal(new Set(words.map(w=>w.id)).size,words.length);
  assert.ok(world && peace);
  assert.notEqual(world.id,peace.id);
});
test('homonyms selected independently',()=>{
  let s=toggle(toggle(initialPalaceState,world),peace);
  assert.deepEqual(s.selectedWords,[world,peace]);
  s=toggle(s,world);assert.deepEqual(s.selectedWords,[peace]);
});
test('Soul and dictionary entries use disjoint identities',()=>{
  const s=toggle(toggle(initialPalaceState,peace),soul);
  assert.deepEqual(s.selectedWords,[peace,soul]);
  assert.notEqual(wordIdentity(soul),wordIdentity(peace));
});
test('repeated quick pronouns append; remove-last and clear preserve semantics',()=>{
  let s=add(add(initialPalaceState,pronoun),pronoun);
  assert.deepEqual(s.selectedWords,[pronoun,pronoun]);
  s=palaceReducer(s,{type:'REMOVE_LAST_WORD'});assert.deepEqual(s.selectedWords,[pronoun]);
  s=palaceReducer(s,{type:'CLEAR_SELECTED'});assert.deepEqual(s.selectedWords,[]);
});
test('legacy ad hoc entries have deterministic namespaced fallback',()=>{
  const a={r:'мир',e:'peace',cat:'soul'};
  assert.equal(wordIdentity(a),wordIdentity({...a}));
  assert.notEqual(wordIdentity(a),wordIdentity(peace));
  assert.deepEqual(toggle(toggle(initialPalaceState,a),{...a}).selectedWords,[]);
});
