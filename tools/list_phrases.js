// Lists every sentence, syllable and word the game can speak, as voice/phrases.json.
// Usage:  node tools/list_phrases.js
// Then:   python tools/make_voices.py   (needs: pip install edge-tts)
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

const data = html.split('/*VOICE-DATA-START*/')[1].split('/*VOICE-DATA-END*/')[0];
const D = new Function(data + '\nreturn {TX,MAPS,CARDS,PARTS,WORDS2,WORDS3,mapSyls,SYL_SAY};')();
const RTX = new Function(html.split('/*REST-DATA-START*/')[1].split('/*REST-DATA-END*/')[0] + '\nreturn RTX;')();

// same as vhash() and SPOKEN() in index.html
function vhash(s) { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); } return (h >>> 0).toString(36); }
const SPOKEN = t => String(t).replace(/ة(?![ً-ْ])/g, 'هْ');

const set = new Set();
const T = D.TX;
T.praise.forEach(p => set.add(p));
for (const k in T) if (typeof T[k] === 'string') set.add(T[k]);
for (const k in D.CARDS) set.add(T.newCard(D.CARDS[k].name));
for (const p of D.PARTS) set.add(p.msg);
// syllables are said only in the syllable fields; word fields say whole words
for (const m of D.MAPS) { set.add(m.intro); if (m.kind[0] !== 'w') for (const s of D.mapSyls(m)) set.add(D.SYL_SAY(s)); }
for (const w of [...D.WORDS2, ...D.WORDS3]) {
  if (w.p.join('') !== w.w) throw new Error('word parts do not make the word: ' + w.w);
  set.add(w.w);
}
set.add(RTX.ar.restSay); set.add(RTX.ar.restBack);

const out = [];
for (const text of new Set([...set].map(SPOKEN))) out.push({ lang: 'ar', text, file: vhash(text) });
for (const text of ['Yay!', 'Hooray!', 'Wow!']) out.push({ lang: 'cheer', text, file: vhash(text) });

fs.mkdirSync(path.join(root, 'voice'), { recursive: true });
fs.writeFileSync(path.join(root, 'voice', 'phrases.json'), JSON.stringify(out, null, 1));
console.log(out.length + ' phrases');
