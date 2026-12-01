import fs from 'fs';
import path from 'path';
import kuromoji from 'kuromoji';

import { SHORT_PASSAGES } from './banks/bank-reading-short.mjs';
import { MEDIUM_PASSAGES, LONG_PASSAGES } from './banks/bank-reading-medium-long.mjs';
import { INFO_RETRIEVAL_PASSAGES, CLOZE_PASSAGES } from './banks/bank-info-and-cloze.mjs';
import {
  SYNONYM_QUESTIONS,
  USAGE_QUESTIONS,
  STAR_QUESTIONS,
  LISTENING_SETS
} from './banks/bank-special-drills.mjs';
import { GRAMMAR_SENTENCE_QUESTIONS } from './banks/bank-grammar-sentences.mjs';
import { CURATED_M1_KANJI_READING, CURATED_M2_ORTHOGRAPHY } from './banks/bank-vocab-m1-m2.mjs';
import { CURATED_M3_CONTEXT } from './banks/bank-vocab-m3.mjs';
import {
  EXTRA_M2_LISTENING,
  EXTRA_M4_LISTENING,
  EXTRA_M5_LISTENING,
  CLOZE_4BLANK_PASSAGES
} from './banks/bank-listening-extra.mjs';

import { N4_SHORT_PASSAGES } from './banks-n4/bank-n4-reading-short.mjs';
import { N4_MEDIUM_PASSAGES, N4_LONG_PASSAGES } from './banks-n4/bank-n4-reading-medium-long.mjs';
import { N4_INFO_RETRIEVAL_PASSAGES, N4_CLOZE_PASSAGES } from './banks-n4/bank-n4-info-and-cloze.mjs';
import {
  N4_SYNONYM_QUESTIONS,
  N4_USAGE_QUESTIONS,
  N4_GRAMMAR_SENTENCE_QUESTIONS,
  N4_STAR_QUESTIONS,
  N4_LISTENING_SETS
} from './banks-n4/bank-n4-special-drills.mjs';

const DATA_TMP = '/tmp/opencode/jlpt-data';
const OUT_DIR = '/home/thickropes/jlpt-n3-prep/src/data';
const PUBLIC_DATA_DIR = '/home/thickropes/jlpt-n3-prep/public/data';
fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(PUBLIC_DATA_DIR, { recursive: true });

// Helper: Katakana -> Hiragana
function kataToHira(str = '') {
  return str.replace(/[\u30a1-\u30f6]/g, ch =>
    String.fromCharCode(ch.charCodeAt(0) - 0x60)
  );
}

// 1. Load OpenJLPT Vocab & Kanji + JMdict words.json
console.log('Loading OpenJLPT & JMdict dictionaries...');
const lexicon = new Map(); // word -> { w, r, m, l, pos }
const allVocabByLevel = {};

for (const lvl of ['n5', 'n4', 'n3', 'n2', 'n1']) {
  const list = JSON.parse(fs.readFileSync(path.join(DATA_TMP, `vocab-${lvl}.json`), 'utf8'));
  allVocabByLevel[lvl] = list;
  for (const item of list) {
    const entry = {
      w: item.word,
      r: item.reading || item.word,
      m: (item.meanings || []).slice(0, 4).join('; '),
      l: item.level || lvl.toUpperCase(),
      pos: (item.pos || [])[0] || 'n'
    };
    if (!lexicon.has(item.word)) {
      lexicon.set(item.word, entry);
    }
    if (item.reading && !lexicon.has(item.reading)) {
      lexicon.set(item.reading, entry);
    }
  }
}

const kanjiMap = new Map(); // char -> kanji info
const allKanjiN3N4 = [];
for (const lvl of ['n5', 'n4', 'n3', 'n2', 'n1']) {
  const klist = JSON.parse(fs.readFileSync(path.join(DATA_TMP, `kanji-${lvl}.json`), 'utf8'));
  for (const k of klist) {
    kanjiMap.set(k.character, k);
    if (lvl === 'n3' || lvl === 'n4') {
      allKanjiN3N4.push(k);
    }
    if (!lexicon.has(k.character)) {
      const readings = [
        ...(k.kunyomi || []).map(x => x.replace(/\..*$/, '')),
        ...(k.onyomi || []).map(kataToHira)
      ];
      lexicon.set(k.character, {
        w: k.character,
        r: readings[0] || '',
        m: (k.meanings || []).slice(0, 4).join('; '),
        l: k.level || lvl.toUpperCase(),
        pos: 'kanji'
      });
    }
  }
}

// Supplement kanjiMap with all 2,136 Joyo Kanji so every Kanji character has an English keyword
const joyoPath = path.join(DATA_TMP, 'kanji-joyo.json');
if (fs.existsSync(joyoPath)) {
  const joyoList = JSON.parse(fs.readFileSync(joyoPath, 'utf8')).kanji || [];
  for (const jk of joyoList) {
    if (!kanjiMap.has(jk.character)) {
      kanjiMap.set(jk.character, {
        character: jk.character,
        meanings: jk.meanings?.en || []
      });
    }
  }
}

// Load exact jpdb.io Kanji keywords so Kanji meanings match jpdb.io 100%
const jpdbKanjiPath = path.join(OUT_DIR, 'jpdb-kanji-keywords.json');
const jpdbKanjiKeywords = fs.existsSync(jpdbKanjiPath)
  ? JSON.parse(fs.readFileSync(jpdbKanjiPath, 'utf8'))
  : {};
for (const [ch, kw] of Object.entries(jpdbKanjiKeywords)) {
  const existing = kanjiMap.get(ch);
  if (existing) {
    existing.jpdbKeyword = kw;
    existing.meanings = [kw, ...(existing.meanings || []).filter(x => x !== kw)];
  } else {
    kanjiMap.set(ch, { character: ch, jpdbKeyword: kw, meanings: [kw] });
  }
}
const jmdictRaw = JSON.parse(fs.readFileSync(path.join(DATA_TMP, 'words.json'), 'utf8')).words || [];
for (const entry of jmdictRaw) {
  const glosses = [];
  const posList = [];
  for (const s of entry.sense || []) {
    posList.push(...(s.partOfSpeech || []));
    for (const g of s.gloss || []) {
      if (g.lang === 'eng' && g.text) glosses.push(g.text);
    }
  }
  if (!glosses.length) continue;
  const meaning = glosses.slice(0, 4).join('; ');
  const kanas = (entry.kana || []).map(k => k.text);
  const reading = kanas[0] || '';
  const jlpt = entry.jlpt_waller ? String(entry.jlpt_waller).replace(/^N?/, 'N') : '';
  const pos = posList[0] || 'n';

  for (const k of entry.kanji || []) {
    if (!lexicon.has(k.text)) {
      lexicon.set(k.text, { w: k.text, r: reading, m: meaning, l: jlpt, pos });
    }
  }
  for (const kana of kanas) {
    if (!lexicon.has(kana)) {
      lexicon.set(kana, { w: (entry.kanji?.[0]?.text || kana), r: reading, m: meaning, l: jlpt, pos });
    }
  }
}

// Add common functional/grammar words & particles so even tapping particles gives helpful info
const coreFunctional = [
  ['は', 'は', 'topic marker particle', 'N5', 'prt'],
  ['が', 'が', 'subject marker particle; but', 'N5', 'prt'],
  ['を', 'を', 'direct object marker particle', 'N5', 'prt'],
  ['に', 'に', 'at; in; to; for (location/time/target particle)', 'N5', 'prt'],
  ['で', 'で', 'at; in; by means of (particle)', 'N5', 'prt'],
  ['と', 'と', 'with; and; quotation particle; if/when', 'N5', 'prt'],
  ['も', 'も', 'also; too; even', 'N5', 'prt'],
  ['の', 'の', 'possessive/nominalizing particle (of; \'s)', 'N5', 'prt'],
  ['へ', 'へ', 'toward; to (direction particle)', 'N5', 'prt'],
  ['から', 'から', 'from; since; because', 'N5', 'prt'],
  ['まで', 'まで', 'until; up to; as far as; even', 'N5', 'prt'],
  ['より', 'より', 'than; rather than; from', 'N5', 'prt'],
  ['や', 'や', 'and (non-exhaustive list particle)', 'N5', 'prt'],
  ['か', 'か', 'question particle; or; whether', 'N5', 'prt'],
  ['ね', 'ね', 'right?; isn\'t it? (sentence-ending particle)', 'N5', 'prt'],
  ['よ', 'よ', 'you know; I tell you (emphasis particle)', 'N5', 'prt'],
  ['ので', 'ので', 'because; since (reason conjunction)', 'N4', 'conj'],
  ['のに', 'のに', 'although; despite; even though; in order to', 'N4', 'conj'],
  ['て', 'て', 'te-form connector (and; by doing)', 'N5', 'prt'],
  ['た', 'た', 'past / completed action auxiliary', 'N5', 'aux'],
  ['ない', 'ない', 'not; non-existent (negative auxiliary)', 'N5', 'aux'],
  ['ます', 'ます', 'polite verb auxiliary', 'N5', 'aux'],
  ['です', 'です', 'is; am; are (polite copula)', 'N5', 'aux'],
  ['だ', 'だ', 'is; be (plain copula)', 'N5', 'aux'],
  ['である', 'である', 'to be (formal written copula)', 'N3', 'exp'],
  ['という', 'という', 'called; named; that says', 'N4', 'exp'],
  ['について', 'について', 'about; concerning; regarding', 'N4', 'exp'],
  ['によって', 'によって', 'by means of; due to; depending on; according to', 'N3', 'exp'],
  ['にとって', 'にとって', 'for; to; from the standpoint of', 'N3', 'exp'],
  ['に対して', 'にたいして', 'toward; in contrast to; regarding', 'N3', 'exp'],
  ['に関して', 'にかんして', 'regarding; concerning; related to', 'N3', 'exp'],
  ['に比べて', 'にくらべて', 'compared to; in comparison with', 'N3', 'exp'],
  ['のおかげで', 'のおかげで', 'thanks to; owing to', 'N3', 'exp'],
  ['のせいで', 'のせいで', 'because of; due to (negative outcome)', 'N3', 'exp'],
  ['ために', 'ために', 'for the sake of; in order to; because of', 'N4', 'exp'],
  ['ように', 'ように', 'so that; in order to; like', 'N4', 'exp'],
  ['ようになる', 'ようになる', 'to come to be that; to reach the point where', 'N4', 'exp'],
  ['ことにする', 'ことにする', 'to decide to', 'N4', 'exp'],
  ['ことになる', 'ことになる', 'to be decided that; to turn out that', 'N4', 'exp'],
  ['なければならない', 'なければならない', 'must; have to', 'N4', 'exp'],
  ['かもしれない', 'かもしれない', 'might; perhaps; may be', 'N4', 'exp'],
  ['に違いない', 'にちがいない', 'must be; no doubt that', 'N3', 'exp'],
  ['にちがいない', 'にちがいない', 'must be; no doubt that', 'N3', 'exp'],
  ['とは限らない', 'とはかぎらない', 'not necessarily so; is not always true', 'N3', 'exp'],
  ['わけではない', 'わけではない', 'it does not mean that; it is not the case that', 'N3', 'exp'],
  ['しかない', 'しかない', 'have no choice but to; nothing but', 'N3', 'exp'],
  ['ばかり', 'ばかり', 'only; nothing but; just finished doing', 'N4', 'prt'],
  ['くらい', 'くらい', 'approximately; about; to the extent that', 'N4', 'prt'],
  ['ぐらい', 'ぐらい', 'approximately; about; to the extent that', 'N4', 'prt'],
  ['ほど', 'ほど', 'degree; extent; the more... the more', 'N4', 'prt'],
  ['まま', 'まま', 'as it is; leaving unchanged', 'N4', 'n'],
  ['うち', 'うち', 'while; before; among; inside', 'N4', 'n'],
  ['たび', 'たび', 'each time; every time (〜たびに)', 'N3', 'n'],
  ['ついでに', 'ついでに', 'while one is at it; on the way', 'N3', 'adv'],
  ['最中', 'さいちゅう', 'in the middle of; right at the height of', 'N3', 'n'],
  ['とたん', 'とたん', 'just as; the moment that (〜たとたん)', 'N3', 'n'],
  ['かわりに', 'かわりに', 'instead of; in exchange for', 'N3', 'exp'],
  ['代わりに', 'かわりに', 'instead of; in exchange for', 'N3', 'exp'],
  ['にもかかわらず', 'にもかかわらず', 'despite; in spite of; nevertheless', 'N2', 'exp'],
  ['したがって', 'したがって', 'therefore; consequently; in accordance with', 'N3', 'conj'],
  ['つまり', 'つまり', 'in other words; that is to say; in short', 'N3', 'conj'],
  ['ところが', 'ところが', 'however; on the contrary; even so', 'N3', 'conj'],
  ['しかも', 'しかも', 'moreover; furthermore; what is more', 'N3', 'conj'],
  ['すると', 'すると', 'thereupon; and then; if so', 'N4', 'conj'],
  ['そこで', 'そこで', 'so; accordingly; therefore', 'N3', 'conj'],
  ['なぜなら', 'なぜなら', 'because; the reason is', 'N3', 'conj'],
  ['ただし', 'ただし', 'however; provided that (exception clause)', 'N3', 'conj'],
  ['なお', 'なお', 'furthermore; in addition; note that', 'N3', 'conj'],
  ['および', 'および', 'and; as well as (formal)', 'N3', 'conj'],
  ['れる', 'れる', 'passive / potential / honorific auxiliary verb', 'N4', 'aux-v'],
  ['られる', 'られる', 'passive / potential / honorific auxiliary verb', 'N4', 'aux-v'],
  ['せる', 'せる', 'causative auxiliary verb (to make/let someone do)', 'N4', 'aux-v'],
  ['させる', 'させる', 'causative auxiliary verb (to make/let someone do)', 'N4', 'aux-v'],
  ['くださる', 'くださる', 'to give; please do for me (honorific)', 'N4', 'v5r'],
  ['ください', 'ください', 'please (do for me)', 'N5', 'exp'],
  ['いただく', 'いただく', 'to receive; to have someone do (humble)', 'N4', 'v5k'],
  ['いたす', 'いたす', 'to do (humble polite form of する)', 'N4', 'v5s'],
  ['いたします', 'いたします', 'to do (humble polite form of します)', 'N4', 'exp'],
  ['おる', 'おる', 'to be; to be doing (humble/written form of いる)', 'N3', 'v5r'],
  ['おります', 'おります', 'to be; to be doing (humble polite form of います)', 'N3', 'exp'],
  ['ござる', 'ござる', 'to be; to exist (polite → ございます)', 'N4', 'v5r'],
  ['ございます', 'ございます', 'to be; to exist (polite form of あります)', 'N4', 'exp'],
  ['いらっしゃる', 'いらっしゃる', 'to be; to go; to come (honorific)', 'N4', 'v5r'],
  ['おっしゃる', 'おっしゃる', 'to say; to speak (honorific)', 'N4', 'v5r'],
  ['ご覧', 'ごらん', 'looking; seeing; trying (honorific → ご覧になる)', 'N4', 'n'],
  ['伴う', 'ともなう', 'to accompany; to entail; to go hand in hand with', 'N3', 'v5u'],
  ['伴い', 'ともない', 'accompanying; along with; due to (from 伴う)', 'N3', 'v5u'],
  ['もらえる', 'もらえる', 'can receive; can get someone to do (potential of もらう)', 'N4', 'v1'],
  ['かしこまる', 'かしこまる', 'certainly!; understood! (humble: かしこまりました)', 'N3', 'v5r'],
  ['たしかに', 'たしかに', 'certainly; surely; indeed', 'N3', 'adv'],
  ['こうした', 'こうした', 'such; like this', 'N3', 'adj-pn'],
  ['ごめんね', 'ごめんね', 'sorry (casual)', 'N5', 'exp'],
  ['ごちそうさま', 'ごちそうさま', 'thank you for the meal', 'N5', 'exp'],
  ['ごちそうさまでした', 'ごちそうさまでした', 'thank you for the meal (polite)', 'N5', 'exp'],
  ['しっくり', 'しっくり', 'fittingly; naturally; clicking into place', 'N2', 'adv'],
  ['づくり', 'づくり', 'making; crafting; building (suffix, e.g. 町づくり)', 'N3', 'suf'],
  ['べし', 'べし', 'should; must (→ べきだ)', 'N3', 'aux'],
  ['べき', 'べき', 'should; ought to (〜べきだ)', 'N3', 'aux'],
  ['べきだ', 'べきだ', 'should; ought to do', 'N3', 'exp'],
  ['っけ', 'っけ', 'wasn\'t it?; what was it again? (recollection particle)', 'N3', 'prt'],
  ['フォルダ', 'フォルダ', 'folder (computer/file)', 'N3', 'n'],
  ['スマートフォン', 'スマートフォン', 'smartphone', 'N4', 'n'],
  ['おもしろそう', 'おもしろそう', 'looks interesting; sounds fun', 'N4', 'adj-na']
];
for (const [w, r, m, l, pos] of coreFunctional) {
  lexicon.set(w, { w, r, m, l, pos });
}

console.log(`Lexicon ready with ${lexicon.size} entries.`);

// 2. Generate 102 Kanji Reading (問題1), 102 Orthography (問題2), and 170 Context Vocab (問題3) questions
const vocabN3 = allVocabByLevel.n3;

// Phonological distractor generator for 問題1 (漢字読み)
function makeReadingDistractors(reading) {
  const candidates = new Set();

  // 1. Long/short vowel flips (おう <-> お, う drop/add, きょう <-> きょ)
  if (reading.includes('う')) {
    candidates.add(reading.replace(/([おこそとのほもよろごぞどぼぽ])う/, '$1'));
    candidates.add(reading.replace(/([きしちにひみりぎじびぴ][ょゅ])う/, '$1'));
  }
  candidates.add(reading.replace(/([おこそとのほもよろごぞどぼぽ])(?!う)/, '$1う'));
  candidates.add(reading.replace(/([きしちにひみりぎじびぴ][ょゅ])(?!う)/, '$1う'));

  // 2. Voicing / Rendaku flips (濁音 <-> 清音)
  const dakutenPairs = [
    ['ك', ''], ['か', 'が'], ['き', 'ぎ'], ['く', 'ぐ'], ['け', 'げ'], ['こ', 'ご'],
    ['さ', 'ざ'], ['し', 'じ'], ['す', 'ず'], ['せ', 'ぜ'], ['そ', 'ぞ'],
    ['た', 'だ'], ['ち', 'ぢ'], ['つ', 'づ'], ['て', 'で'], ['と', 'ど'],
    ['は', 'ば'], ['ひ', 'び'], ['ふ', 'ぶ'], ['へ', 'べ'], ['ほ', 'ぼ'],
    ['ば', 'ぱ'], ['び', 'ぴ'], ['ぶ', 'ぷ'], ['べ', 'ぺ'], ['ぼ', 'ぽ'],
    ['しゃ', 'じゃ'], ['しゅ', 'じゅ'], ['しょ', 'じょ'],
    ['ちゃ', 'ぢゃ'], ['ちゅ', 'ぢゅ'], ['ちょ', 'ぢょ'],
    ['ひゃ', 'びゃ'], ['ひゅ', 'びゅ'], ['ひょ', 'びょ']
  ];
  for (const [a, b] of dakutenPairs) {
    if (!b) continue;
    if (reading.includes(a)) candidates.add(reading.replace(a, b));
    if (reading.includes(b)) candidates.add(reading.replace(b, a));
  }

  // 3. Geminate っ (促音) or ん (撥音) toggle
  if (reading.includes('っ')) {
    candidates.add(reading.replace('っ', ''));
    candidates.add(reading.replace('っ', 'つ'));
  } else if (reading.length >= 3) {
    candidates.add(reading[0] + 'っ' + reading.slice(1));
  }
  if (reading.includes('ん')) {
    candidates.add(reading.replace('ん', ''));
  }

  // 4. e <-> i or o <-> a vowel shift on first kanji
  if (reading.includes('せ')) candidates.add(reading.replace('せ', 'し'));
  if (reading.includes('し')) candidates.add(reading.replace('し', 'せ'));
  if (reading.includes('со')) candidates.add(reading.replace('そ', 'さ'));

  candidates.delete(reading);
  const valid = [...candidates].filter(c => c && c.length >= 2 && c !== reading);

  // Pad if needed with subtle variations
  const fallbacks = [
    reading + 'う',
    reading.slice(0, -1) + 'い',
    reading.slice(0, -1) + 'ん',
    reading[0] + 'う' + reading.slice(1)
  ];
  for (const f of fallbacks) {
    if (valid.length >= 3) break;
    if (f !== reading && !valid.includes(f)) valid.push(f);
  }
  return valid.slice(0, 3);
}

// Kanji orthography distractor generator for 問題2 (表記)
function makeKanjiDistractors(word) {
  const chars = [...word];
  const candidates = new Set();

  // Find kanji with matching on'yomi or similar strokes/grade
  for (let idx = 0; idx < chars.length; idx++) {
    const ch = chars[idx];
    const kInfo = kanjiMap.get(ch);
    const sameOnyomi = allKanjiN3N4.filter(
      k => k.character !== ch && k.onyomi && kInfo?.onyomi && k.onyomi.some(o => kInfo.onyomi.includes(o))
    );
    const pool = sameOnyomi.length >= 3 ? sameOnyomi : allKanjiN3N4.filter(k => k.character !== ch);
    for (let i = 0; i < Math.min(pool.length, 6); i++) {
      const replacement = pool[(idx * 7 + i * 13 + word.charCodeAt(0)) % pool.length].character;
      const copy = [...chars];
      copy[idx] = replacement;
      const cand = copy.join('');
      if (cand !== word) candidates.add(cand);
    }
  }
  return [...candidates].slice(0, 3);
}

// Reusable Vocab Pool Builder (Mondai 1: 102 Qs, Mondai 2: 102 Qs, Mondai 3: 170 Qs)
function generateVocabPools(vocabPoolList) {
  const kCands = vocabPoolList.filter(
    v =>
      /[\u4e00-\u9faf]/.test(v.word) &&
      v.word.length >= 2 &&
      v.reading &&
      v.reading.length >= 2 &&
      Array.isArray(v.examples) &&
      v.examples.some(ex => ex.ja.includes(v.word) && ex.ja.length >= 10 && ex.ja.length <= 55)
  );

  const m1Pool = [];
  const m2Pool = [];
  const used = new Set();

  for (const item of kCands) {
    if (used.has(item.word)) continue;
    const ex = item.examples.find(e => e.ja.includes(item.word) && e.ja.length >= 10 && e.ja.length <= 55);
    if (!ex) continue;

    if (m1Pool.length < 102) {
      used.add(item.word);
      const distractors = makeReadingDistractors(item.reading);
      const ansIdx = m1Pool.length % 4;
      const options = [...distractors];
      options.splice(ansIdx, 0, item.reading);
      m1Pool.push({
        sentence: ex.ja.replace(item.word, `<u>${item.word}</u>`),
        target: item.word,
        reading: item.reading,
        meanings: item.meanings,
        options,
        answer: ansIdx,
        explanation: `「${item.word}」 is read 「${item.reading}」 (${item.meanings.slice(0, 3).join('; ')}). Sentence: "${ex.en}"`
      });
    } else if (m2Pool.length < 102 && /^[\u4e00-\u9faf]{2}$/.test(item.word)) {
      used.add(item.word);
      const distractors = makeKanjiDistractors(item.word);
      const ansIdx = m2Pool.length % 4;
      const options = [...distractors];
      options.splice(ansIdx, 0, item.word);
      m2Pool.push({
        sentence: ex.ja.replace(item.word, `<u>${item.reading}</u>`),
        target: item.reading,
        kanji: item.word,
        meanings: item.meanings,
        options,
        answer: ansIdx,
        explanation: `「${item.reading}」 in this context is written as 「${item.word}」 (${item.meanings.slice(0, 3).join('; ')}). Sentence: "${ex.en}"`
      });
    }
  }

  const ctxCands = vocabPoolList.filter(
    v =>
      !used.has(v.word) &&
      v.word.length >= 2 &&
      Array.isArray(v.examples) &&
      v.examples.some(ex => ex.ja.includes(v.word) && ex.ja.length >= 10 && ex.ja.length <= 58)
  );

  const byPosMap = {};
  for (const v of vocabPoolList) {
    const p = (v.pos && v.pos[0]) || 'n';
    if (!byPosMap[p]) byPosMap[p] = [];
    byPosMap[p].push(v);
  }

  const m3Pool = [];
  for (let i = 0; i < ctxCands.length && m3Pool.length < 170; i++) {
    const item = ctxCands[i];
    const ex = item.examples.find(e => e.ja.includes(item.word) && e.ja.length >= 10 && e.ja.length <= 58);
    if (!ex) continue;
    used.add(item.word);
    const p = (item.pos && item.pos[0]) || 'n';
    const samePosPool = (byPosMap[p] && byPosMap[p].length >= 10 ? byPosMap[p] : vocabPoolList).filter(
      x => x.word !== item.word && x.meanings[0] !== item.meanings[0]
    );
    const distractors = [
      samePosPool[(i * 5 + 3) % samePosPool.length],
      samePosPool[(i * 11 + 17) % samePosPool.length],
      samePosPool[(i * 19 + 31) % samePosPool.length]
    ];
    const ansIdx = m3Pool.length % 4;
    const optionObjs = [...distractors];
    optionObjs.splice(ansIdx, 0, item);

    const optionDetails = optionObjs
      .map((o, idx) => `${idx + 1}. ${o.word}（${o.reading}）= ${o.meanings.slice(0, 2).join(', ')}`)
      .join(' / ');

    m3Pool.push({
      sentence: ex.ja.replace(item.word, '（　　）'),
      options: optionObjs.map(o => o.word),
      optionObjs,
      answer: ansIdx,
      explanation: `Correct: 「${item.word}（${item.reading}）」 (${item.meanings.slice(0, 3).join('; ')}). "${ex.en}" — Options: ${optionDetails}`
    });
  }

  return { m1Pool, m2Pool, m3Pool };
}

const n3VocabPools = generateVocabPools(allVocabByLevel.n3);
const n4VocabPools = generateVocabPools([...allVocabByLevel.n4, ...allVocabByLevel.n5]);
const mondai1Pool = n3VocabPools.m1Pool;
const mondai2Pool = n3VocabPools.m2Pool;
const mondai3Pool = n3VocabPools.m3Pool;

console.log(`Generated N3 Vocab Pools: Mondai1=${mondai1Pool.length}, Mondai2=${mondai2Pool.length}, Mondai3=${mondai3Pool.length}`);
console.log(`Generated N4 Vocab Pools: Mondai1=${n4VocabPools.m1Pool.length}, Mondai2=${n4VocabPools.m2Pool.length}, Mondai3=${n4VocabPools.m3Pool.length}`);

// Build reverse reading -> words lookup and grammar pattern lookup for Process of Elimination (消去法)
const readingToWords = new Map();
for (const lvl of ['n5', 'n4', 'n3', 'n2']) {
  for (const v of allVocabByLevel[lvl]) {
    if (v.reading && v.word !== v.reading) {
      if (!readingToWords.has(v.reading)) readingToWords.set(v.reading, []);
      readingToWords.get(v.reading).push(`${v.word} (${(v.meanings || []).slice(0, 2).join(', ')})`);
    }
  }
}

const grammarPatternNotes = new Map();
for (const lvl of ['n5', 'n4', 'n3', 'n2']) {
  const gPath = path.join(DATA_TMP, `grammar-${lvl}.json`);
  if (fs.existsSync(gPath)) {
    const glist = JSON.parse(fs.readFileSync(gPath, 'utf8'));
    for (const g of glist) {
      const cleanPat = (g.pattern || '')
        .replace(/^.*?\+\s*/, '')
        .replace(/[〜～()（）]/g, '')
        .trim();
      if (cleanPat && cleanPat.length >= 2) {
        grammarPatternNotes.set(cleanPat, `${g.meaning_en} (${g.formation || lvl.toUpperCase()})`);
      }
    }
  }
}

const extraGrammarGlossary = [
  ['おかげで', 'thanks to (positive cause/outcome; cannot be used for bad outcomes)'],
  ['せいで', 'because of / due to (blaming a negative outcome; clashes with positive results)'],
  ['くせに', 'even though / despite (expresses criticism or contempt toward a person)'],
  ['ために', 'in order to (purpose) OR because of (objective cause)'],
  ['うちに', 'while still in that state / before a change happens'],
  ['あいだに', 'during the time span when an event occurs'],
  ['間は', 'throughout the entire period while a state continues'],
  ['最中に', 'right in the middle/height of doing something when an interruption happens'],
  ['たびに', 'every single time X happens (habitual/repeated occurrence)'],
  ['ことになっている', 'it is an established rule, schedule, or official arrangement that...'],
  ['ことにしている', 'I make it a personal habit/resolution to do...'],
  ['ようになっている', 'is designed/structured so that... (system/mechanism)'],
  ['ようにしている', 'trying/making an effort to do... regularly'],
  ['わけではない', 'it does not mean that... / not necessarily all (partial negation)'],
  ['とは限らない', 'is not always true / does not necessarily mean (exception to a generalization)'],
  ['に違いない', 'must be / no doubt that (strong speaker conviction)'],
  ['はずがない', 'cannot possibly be / impossible that (strong negative certainty)'],
  ['しかない', 'have no choice but to do...'],
  ['ことはない', 'there is no need to... (reassurance: 心配することはない)'],
  ['べきだ', 'should / moral or logical obligation'],
  ['っぱなし', 'leaving something undone/open/on improperly'],
  ['ついでに', 'while incidentally doing something else on the way'],
  ['たとたん', 'the very instant/moment an action completed, something unexpected happened'],
  ['かわりに', 'instead of / in exchange for / to make up for'],
  ['代わりに', 'instead of / in exchange for / to make up for'],
  ['にもかかわらず', 'despite / in spite of (formal contrast)'],
  ['に対して', 'in contrast to OR toward/regarding a target'],
  ['に関して', 'regarding / concerning / related to (topic marker)'],
  ['によって', 'by means of / depending on / due to / passive agent'],
  ['にとって', 'from the standpoint of / for someone (evaluation)'],
  ['に比べて', 'compared to'],
  ['したがって', 'therefore / consequently (logical result of previous sentence)'],
  ['それに対して', 'on the other hand / in contrast to that (contrasting two subjects)'],
  ['つまり', 'in other words / to sum up (restating or concluding)'],
  ['ところが', 'however / contrary to expectation (surprising reversal)'],
  ['なぜなら', 'because / the reason is (always pairs with 〜からだ at sentence end)'],
  ['しかも', 'moreover / furthermore (adding a second point in the same direction)'],
  ['そこで', 'so / therefore (taking purposeful action in response to a situation)'],
  ['すると', 'thereupon / and right then (automatic sequence or discovery)'],
  ['ただし', 'however / provided that (adds a condition or exception to the rule)'],
  ['なお', 'furthermore / please note that (adds supplemental administrative info)'],
  ['たとえば', 'for example (introduces a concrete illustration)'],
  ['それとも', 'or else (choosing between alternatives in a question)'],
  ['それでも', 'even so / nevertheless'],
  ['だからといって', 'just because... does not mean that...'],
  ['ば〜ほど', 'the more X, the more Y (proportional change)'],
  ['くらいなら', 'rather than doing X (unacceptable option), I would rather...'],
  ['てたまらない', 'unbearably / extremely (intense spontaneous feeling)'],
  ['ずにはいられない', 'cannot help doing / cannot resist'],
  ['かねない', 'might well happen (risk of a negative outcome)'],
  ['恐れがある', 'there is a danger/fear that (formal warning)']
];
for (const [k, v] of extraGrammarGlossary) {
  grammarPatternNotes.set(k, v);
}

// 3. Build Kuromoji Tokenizer to pre-tokenize and index every word used across all 34 exams!
console.log('Initializing Kuromoji morphological analyzer...');
const tokenizer = await new Promise((resolve, reject) => {
  kuromoji
    .builder({ dicPath: '/home/thickropes/jlpt-n3-prep/node_modules/kuromoji/dict' })
    .build((err, tk) => (err ? reject(err) : resolve(tk)));
});

const usedDictionary = {}; // key -> { w, r, m, l, pos }
const intlSegmenter = new Intl.Segmenter('ja', { granularity: 'word' });

function lookupEntryWithFallbacks(surface, basic) {
  let entry = lexicon.get(surface) || (basic && basic !== '*' ? lexicon.get(basic) : null);

  // Strip polite prefix お / ご if present (e.g. ご利用 -> 利用, お持ち -> 持ち/持つ)
  if (!entry && /^[おご御].+/.test(surface) && surface.length >= 2) {
    const stripped = surface.slice(1);
    const sub = lexicon.get(stripped);
    if (sub) {
      const prefixRead = surface[0] === 'ご' ? 'ご' : 'お';
      entry = {
        w: surface,
        r: prefixRead + sub.r,
        m: `(polite) ${sub.m}`,
        l: sub.l || 'N3',
        pos: sub.pos
      };
    }
  }

  // If basic ends with する, try stripping する
  if (!entry && basic && basic.endsWith('する') && basic.length > 2) {
    const stem = basic.slice(0, -2);
    entry = lexicon.get(stem);
  }

  // Try matching verb/adj stem by adding u-endings if surface is a bare stem (like 伴 -> 伴う, くだ -> くださる)
  if (!entry && surface.length >= 1) {
    for (const suf of ['う', 'く', 'す', 'つ', 'ぬ', 'ぶ', 'む', 'る', 'ぐ', 'い', 'さる']) {
      const cand = surface + suf;
      if (lexicon.has(cand)) {
        entry = lexicon.get(cand);
        break;
      }
    }
  }

  return entry;
}

function registerWordInBundle(surface, basic, kataReading, posMajor) {
  const cleanSurface = surface.trim();
  if (!cleanSurface || /^[0-9０-９a-zA-Z]+$/.test(cleanSurface)) return;
  const hiraReading = kataToHira(kataReading || cleanSurface);

  let entry = lookupEntryWithFallbacks(cleanSurface, basic);

  // If single kanji or compound not found, compose meaning from constituent kanji
  if (!entry && /[\u4e00-\u9faf]/.test(cleanSurface)) {
    const kChars = [...cleanSurface].filter(c => kanjiMap.has(c));
    if (kChars.length > 0) {
      const kMeanings = kChars
        .map(c => `${c} (${(kanjiMap.get(c).meanings || []).slice(0, 2).join(', ')})`)
        .join(' + ');
      const kLevel = kanjiMap.get(kChars[0])?.level || 'N3';
      entry = {
        w: basic && basic !== '*' ? basic : cleanSurface,
        r: hiraReading,
        m: kMeanings,
        l: kLevel,
        pos: posMajor
      };
    }
  }

  if (entry) {
    // Only overwrite if previous entry was a fallback without a real meaning
    const existing = usedDictionary[cleanSurface];
    if (!existing || existing.m.startsWith('Tap ')) {
      usedDictionary[cleanSurface] = {
        w: entry.w || (basic && basic !== '*' ? basic : cleanSurface),
        r: entry.r || hiraReading,
        m: entry.m,
        l: entry.l || '',
        p: entry.pos || posMajor
      };
    }
    if (basic && basic !== '*' && !usedDictionary[basic]) {
      const baseEntry = lexicon.get(basic) || entry;
      usedDictionary[basic] = {
        w: baseEntry.w || basic,
        r: baseEntry.r || hiraReading,
        m: baseEntry.m,
        l: baseEntry.l || '',
        p: baseEntry.pos || posMajor
      };
    }
  } else if (/[\u3040-\u30ff\u4e00-\u9faf]/.test(cleanSurface) && !usedDictionary[cleanSurface]) {
    usedDictionary[cleanSurface] = {
      w: basic && basic !== '*' ? basic : cleanSurface,
      r: hiraReading,
      m: 'Tap "Open in jpdb.io" for full breakdown',
      l: '',
      p: posMajor
    };
  }
}

function indexText(text) {
  if (!text || typeof text !== 'string') return;
  const plain = text.replace(/<\/?u>/g, ' ');
  const tokens = tokenizer.tokenize(plain);

  // Track character offsets of kuromoji tokens
  let offset = 0;
  const kSpans = tokens.map(t => {
    const start = offset;
    const end = start + t.surface_form.length;
    offset = end;
    return { ...t, start, end };
  });

  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (t.pos === '記号') continue;
    registerWordInBundle(t.surface_form, t.basic_form, t.reading, t.pos);

    if (i + 1 < tokens.length && tokens[i + 1].pos !== '記号') {
      const twoSurf = t.surface_form + tokens[i + 1].surface_form;
      const twoBase = t.surface_form + (tokens[i + 1].basic_form !== '*' ? tokens[i + 1].basic_form : tokens[i + 1].surface_form);
      const twoRead = (t.reading || t.surface_form) + (tokens[i + 1].reading || tokens[i + 1].surface_form);
      if (lexicon.has(twoSurf) || lexicon.has(twoBase) || /^[おご御]/.test(t.surface_form)) {
        registerWordInBundle(twoSurf, lexicon.has(twoSurf) ? twoSurf : twoBase, twoRead, t.pos);
      }
      if ((t.pos === '動詞' || t.pos === '形容詞') && (tokens[i + 1].pos === '助動詞' || tokens[i + 1].pos_detail_1 === '接続助詞')) {
        registerWordInBundle(twoSurf, t.basic_form, twoRead, t.pos);
      }
    }
    if (i + 2 < tokens.length && tokens[i + 1].pos !== '記号' && tokens[i + 2].pos !== '記号') {
      const threeSurf = t.surface_form + tokens[i + 1].surface_form + tokens[i + 2].surface_form;
      const threeRead = (t.reading || '') + (tokens[i + 1].reading || '') + (tokens[i + 2].reading || '');
      if (lexicon.has(threeSurf)) {
        registerWordInBundle(threeSurf, threeSurf, threeRead, t.pos);
      }
    }
  }

  // Also index every Intl.Segmenter word segment using overlapping kuromoji token(s)
  for (const seg of intlSegmenter.segment(plain)) {
    if (!seg.isWordLike) continue;
    const sStart = seg.index;
    const sEnd = sStart + seg.segment.length;
    const overlapping = kSpans.filter(k => k.start < sEnd && k.end > sStart);
    const primary = overlapping.find(k => k.pos !== '接頭詞' && k.pos !== '記号') || overlapping[0];
    const combinedRead = overlapping.map(k => k.reading || k.surface_form).join('');
    registerWordInBundle(
      seg.segment,
      primary?.basic_form || seg.segment,
      combinedRead || primary?.reading || seg.segment,
      primary?.pos || 'n'
    );
  }
}

// Helper to summarize content words in a Japanese phrase/option for Process of Elimination
function summarizeOptionWords(text, excludeWord = '') {
  const plain = String(text || '').replace(/<\/?u>/g, '');
  if (!plain) return '';
  const direct = lookupEntryWithFallbacks(plain, plain);
  if (direct && direct.m && !direct.m.startsWith('Tap ')) {
    return `${plain}（${direct.r}）= "${direct.m}"`;
  }
  const tokens = tokenizer.tokenize(plain);
  const parts = [];
  const seen = new Set();
  for (const t of tokens) {
    if (t.pos === '記号' || t.pos === '助詞' || t.pos === '助動詞') continue;
    const base = t.basic_form && t.basic_form !== '*' ? t.basic_form : t.surface_form;
    if (base === excludeWord || t.surface_form === excludeWord || seen.has(base)) continue;
    const entry = lookupEntryWithFallbacks(t.surface_form, base);
    if (entry && entry.m && !entry.m.startsWith('Tap ')) {
      seen.add(base);
      parts.push(`${base}（${entry.r}）= "${entry.m.split(';')[0]}"`);
    }
    if (parts.length >= 3) break;
  }
  return parts.join(', ');
}

function findGrammarNote(optText) {
  const clean = String(optText || '').trim();
  if (grammarPatternNotes.has(clean)) return grammarPatternNotes.get(clean);
  for (const [k, v] of grammarPatternNotes.entries()) {
    if (clean.includes(k) || k.includes(clean)) return v;
  }
  const gloss = summarizeOptionWords(clean);
  return gloss || null;
}

function buildOptionReasons(q, meta = {}) {
  return q.options.map((opt, idx) => {
    const isCorrect = idx === q.answer;
    const rightOpt = q.options[q.answer];

    // 1. 問題1 漢字読み (Kanji Reading)
    if (q.mondaiId === 'v-m1') {
      const mText = meta.meaning || (meta.meanings || []).slice(0, 3).join('; ');
      if (isCorrect) {
        return `✓ CORRECT: 「${q.targetWord}」 is read 「${opt}」${mText ? ` (${mText})` : ''}.`;
      }
      const issues = [];
      if (opt.length !== rightOpt.length) {
        issues.push(
          opt.length > rightOpt.length
            ? `adds an extra vowel/mora（「${opt}」 vs correct 「${rightOpt}」 — long-vowel trap）`
            : `drops a vowel/mora（「${opt}」 vs correct 「${rightOpt}」 — short-vowel trap）`
        );
      }
      if (opt.includes('っ') !== rightOpt.includes('っ')) {
        issues.push(`confuses the geminate double consonant っ（「${opt}」 vs 「${rightOpt}」）`);
      }
      if (issues.length === 0) {
        issues.push(`phonological voicing (濁音/清音) or on'yomi reading trap for 「${q.targetWord}」 (correct reading is 「${rightOpt}」)`);
      }
      const otherMatches = (readingToWords.get(opt) || []).filter(w => !w.startsWith(q.targetWord));
      const homophoneNote = otherMatches.length
        ? ` Note: 「${opt}」 is the reading for ${otherMatches.slice(0, 2).join(' / ')}.`
        : '';
      return `✗ ELIMINATED: ${issues.join('; ')}.${homophoneNote}`;
    }

    // 2. 問題2 表記 (Orthography / Kana -> Kanji)
    if (q.mondaiId === 'v-m2') {
      const kBreakdown = [...opt]
        .map(ch => {
          const ki = kanjiMap.get(ch);
          return ki ? `${ch} (${(ki.meanings || []).slice(0, 2).join('/')})` : ch;
        })
        .join(' + ');
      if (isCorrect) {
        return `✓ CORRECT: 「${q.targetWord}」 is written 「${opt}」 [${kBreakdown}].`;
      }
      const wrongChars = [];
      for (let c = 0; c < opt.length; c++) {
        if (opt[c] !== rightOpt[c]) {
          const wInfo = kanjiMap.get(opt[c]);
          const rInfo = kanjiMap.get(rightOpt[c]);
          wrongChars.push(
            `uses 「${opt[c]}」 (${(wInfo?.meanings || ['different kanji']).slice(0, 2).join('/')}) instead of 「${rightOpt[c]}」 (${(rInfo?.meanings || []).slice(0, 2).join('/')})`
          );
        }
      }
      return `✗ ELIMINATED: Homophone / lookalike kanji trap — ${wrongChars.join(' and ')} [${kBreakdown}].`;
    }

    // 3. 問題3 文脈規定 & 問題4 言い換え類義
    if (q.mondaiId === 'v-m3' || q.mondaiId === 'v-m4') {
      const optObj = meta.optionObjs?.[idx];
      const gloss = meta.optionGlossary?.[idx]
        ? meta.optionGlossary[idx]
        : optObj
        ? `「${optObj.word}（${optObj.reading}）」 = "${optObj.meanings.slice(0, 3).join('; ')}"`
        : summarizeOptionWords(opt) || `「${opt}」`;
      if (isCorrect) {
        return `✓ CORRECT: ${gloss} — fits the exact meaning required here.`;
      }
      return `✗ ELIMINATED: ${gloss} — does not match the meaning/context of the sentence.`;
    }

    // 4. 問題5 用法 (Word Usage in Context)
    if (q.mondaiId === 'v-m5') {
      const contextGloss = summarizeOptionWords(opt, meta.word);
      if (isCorrect) {
        return `✓ CORRECT USAGE: Uses 「${meta.word}（${meta.reading} = ${meta.meaning}）」 in its natural collocation${
          contextGloss ? ` (${contextGloss})` : ''
        }.`;
      }
      return `✗ ELIMINATED: Unnatural collocation for 「${meta.word}（${meta.meaning}）」 in this clause${
        contextGloss ? ` [Context words: ${contextGloss}]` : ''
      } — violates the usage restriction explained below.`;
    }

    // 5. 文法 問題1 (Sentence Grammar) & 問題3 (Cloze Grammar)
    if (q.mondaiId === 'g-m1' || q.mondaiId === 'g-m3') {
      const gNote = findGrammarNote(opt);
      if (isCorrect) {
        return `✓ CORRECT: 「${opt}」${gNote ? ` (${gNote})` : ''} matches both the grammatical connection and the sentence logic.`;
      }
      return `✗ ELIMINATED: 「${opt}」${
        gNote ? ` means "${gNote}"` : ''
      } — clashes with the sentence's grammar attachment, register, or cause/effect direction.`;
    }

    // 6. 文法 問題2 ★ 文の組み立て (Star Sentence Scramble)
    if (q.mondaiId === 'g-m2') {
      const slotPos = (q.correctOrder || []).indexOf(idx) + 1;
      const orderedText = (q.correctOrder || []).map(i => q.options[i]).join(' → ');
      if (isCorrect) {
        return `✓ CORRECT (Lands in ★ Slot ${q.starPosition}): Full order is [${orderedText}], placing 「${opt}」 squarely in Slot ${q.starPosition}.`;
      }
      return `✗ ELIMINATED (Belongs in Slot ${slotPos}, NOT ★ Slot ${q.starPosition}): In the correct order [${orderedText}], 「${opt}」 must go in position ${slotPos} to satisfy Japanese modifier/particle syntax.`;
    }

    // 7. 読解 (Reading) & 聴解 (Listening)
    const optTerms = summarizeOptionWords(opt);
    const refText = String(q.passageText || '') + ' ' + String(q.passageNotes || '') + ' ' + (q.dialogue || []).map(d => d.text).join(' ');
    const tokens = tokenizer.tokenize(opt).filter(t => t.pos === '名詞' || t.pos === '動詞' || t.pos === '形容詞');
    const matchedKeywords = tokens.filter(t => t.surface_form.length >= 2 && refText.includes(t.surface_form)).map(t => t.surface_form);

    if (isCorrect) {
      return `✓ CORRECT: Accurately paraphrases the main point / condition in the text${
        optTerms ? ` [Key terms: ${optTerms}]` : ''
      }.`;
    }
    const trapLabel =
      matchedKeywords.length > 0
        ? `Keyword-Bait Trap (reuses 「${[...new Set(matchedKeywords)].slice(0, 2).join('・')}」 from the text, but twists the condition/reason/timing)`
        : `Contradicts or is not stated in the passage/dialogue`;
    return `✗ ELIMINATED — ${trapLabel}${optTerms ? ` [Option vocabulary: ${optTerms}]` : ''}.`;
  });
}
const DAYS_COUNT = 34;
const START_DATE = new Date('2026-11-02T00:00:00Z');
const WEEKDAYS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const WEEKDAYS_JA = ['日', '月', '火', '水', '木', '金', '土'];

function assembleExamsForLevel(cfg) {
  const levelExams = [];

  for (let d = 0; d < DAYS_COUNT; d++) {
    const dateObj = new Date(START_DATE.getTime() + d * 86400000);
    const isoDate = dateObj.toISOString().slice(0, 10);
    const month = dateObj.getUTCMonth() + 1;
    const dayOfMonth = dateObj.getUTCDate();
    const dowEn = WEEKDAYS_EN[dateObj.getUTCDay()];
    const dowJa = WEEKDAYS_JA[dateObj.getUTCDay()];

    // 30-Minute Scaled Paper (20 Questions Total)
    // Section 1: Vocab (7 Qs: 2 m1, 1 m2, 2 m3, 1 m4, 1 m5)
    const m1Items = cfg.m1Pool.slice(d * 2, d * 2 + 2);
    const m2Items = cfg.m2Pool.slice(d, d + 1);
    const m3Items = cfg.m3Pool.slice(d * 2, d * 2 + 2);
    const m4Items = cfg.synonyms.slice(d, d + 1);
    const m5Items = cfg.usages.slice(d, d + 1);

    // Section 2A: Grammar (5 Qs: 3 g1, 1 star, 1 cloze)
    const g1Items = cfg.grammarSentences.slice(d * 3, d * 3 + 3);
    const g2Items = cfg.stars.slice(d, d + 1);
    const clozeItem = cfg.clozes[d];

    // Section 2B: Reading (4 Qs: 1 short, 1 mid/long essay with 2 Qs, 1 info retrieval with 1 Q)
    const shortItem = cfg.shorts[d];
    const useLongToday = d % 2 === 1;
    const essayItem = useLongToday ? cfg.longs[d] : cfg.mediums[d];
    const infoItem = cfg.infos[d];

    // Section 3: Listening (4 Qs from the 7 pre-generated daily audio items: indices 0, 2, 4, 5 -> audio q34, q36, q38, q39)
    const listeningDaySet = cfg.listeningSets[d];
    const selectedListeningIndices = [0, 2, 4, 5];

    let qNum = 1;
    const questions = [];

    // SECTION 1: 文字・語彙 (7 Qs: Q1..Q7)
    for (const item of m1Items) {
      const q = {
        qNum: qNum++,
        section: 'vocab',
        mondaiId: 'v-m1',
        mondaiTitle: '問題1　＿＿＿の言葉の読み方として最もよいものを、１・２・３・４から一つ選びなさい。',
        prompt: item.sentence,
        targetWord: item.target,
        hideTargetReading: true,
        options: item.options,
        answer: item.answer,
        explanation: item.explanation
      };
      q.optionReasons = buildOptionReasons(q, item);
      questions.push(q);
    }
    for (const item of m2Items) {
      const q = {
        qNum: qNum++,
        section: 'vocab',
        mondaiId: 'v-m2',
        mondaiTitle: '問題2　＿＿＿の言葉を漢字で書くとき、最もよいものを、１・２・３・４から一つ選びなさい。',
        prompt: item.sentence,
        targetWord: item.target,
        options: item.options,
        answer: item.answer,
        explanation: item.explanation
      };
      q.optionReasons = buildOptionReasons(q, item);
      questions.push(q);
    }
    for (const item of m3Items) {
      const q = {
        qNum: qNum++,
        section: 'vocab',
        mondaiId: 'v-m3',
        mondaiTitle: '問題3　（　　）に入れるのに最もよいものを、１・２・３・４から一つ選びなさい。',
        prompt: item.sentence,
        options: item.options,
        answer: item.answer,
        explanation: item.explanation
      };
      q.optionReasons = buildOptionReasons(q, item);
      questions.push(q);
    }
    for (const item of m4Items) {
      const q = {
        qNum: qNum++,
        section: 'vocab',
        mondaiId: 'v-m4',
        mondaiTitle: '問題4　＿＿＿の言葉に意味が最も近いものを、１・２・３・４から一つ選びなさい。',
        prompt: item.sentence,
        targetWord: item.target,
        options: item.options,
        answer: item.answer,
        explanation: item.explanation
      };
      q.optionReasons = buildOptionReasons(q, item);
      questions.push(q);
    }
    for (const item of m5Items) {
      const q = {
        qNum: qNum++,
        section: 'vocab',
        mondaiId: 'v-m5',
        mondaiTitle: '問題5　次の言葉の使い方として最もよいものを、１・２・３・４から一つ選びなさい。',
        prompt: `【 ${item.word} 】`,
        options: item.options,
        answer: item.answer,
        explanation: item.explanation
      };
      q.optionReasons = buildOptionReasons(q, item);
      questions.push(q);
    }

    // SECTION 2 PART A: 文法 (5 Qs: Q8..Q12)
    for (const item of g1Items) {
      const q = {
        qNum: qNum++,
        section: 'grammar',
        mondaiId: 'g-m1',
        mondaiTitle: '問題1　次の文の（　　）に入れるのに最もよいものを、１・２・３・４から一つ選びなさい。',
        prompt: item.sentence,
        options: item.options,
        answer: item.answer,
        explanation: item.explanation
      };
      q.optionReasons = buildOptionReasons(q, item);
      questions.push(q);
    }
    for (const item of g2Items) {
      const q = {
        qNum: qNum++,
        section: 'grammar',
        mondaiId: 'g-m2',
        mondaiTitle: '問題2　次の文の ＿＿ に入る最もよいものを、１・２・３・４から一つ選びなさい。',
        type: 'star',
        prefix: item.prefix,
        suffix: item.suffix,
        starPosition: item.starPosition,
        correctOrder: item.correctOrder,
        prompt: `${item.prefix} ${[1, 2, 3, 4].map(pos => (pos === item.starPosition ? '＿★＿' : '＿＿')).join(' ')} ${item.suffix}`,
        options: item.options,
        answer: item.answer,
        explanation: item.explanation
      };
      q.optionReasons = buildOptionReasons(q, item);
      questions.push(q);
    }
    // 問題3 文章の文法 (1 Cloze question: Q12)
    {
      const cq0 = clozeItem.questions[0];
      const cq1 = clozeItem.questions[1];
      const cq2 = clozeItem.questions[2];
      const adaptedClozePassage = clozeItem.passage
        .replace('[ 23 ]', '[ 12 ]')
        .replace('[ 24 ]', cq1 ? cq1.options[cq1.answer] : '')
        .replace('[ 25 ]', cq2 ? cq2.options[cq2.answer] : '');
      const q = {
        qNum: qNum++,
        section: 'grammar',
        mondaiId: 'g-m3',
        mondaiTitle: '問題3　次の文章を読んで、文章全体の趣旨を踏まえて、[ 12 ] の中に入る最もよいものを、１・２・３・４から一つ選びなさい。',
        passageGroupId: `${cfg.level}-day-${d + 1}-cloze`,
        passageText: adaptedClozePassage,
        prompt: '[ 12 ] に入る最もよいものを選びなさい。',
        options: cq0.options,
        answer: cq0.answer,
        explanation: cq0.explanation
      };
      q.optionReasons = buildOptionReasons(q, cq0);
      questions.push(q);
    }

    // SECTION 2 PART B: 読解 (4 Qs: Q13..Q16)
    // Q13: 問題4 短文 (1 passage, 1 Q)
    {
      const q = {
        qNum: qNum++,
        section: 'reading',
        mondaiId: 'r-m4',
        mondaiTitle: '問題4　次の文章を読んで、質問に答えなさい。答えは、１・２・３・４から最もよいものを一つ選びなさい。',
        passageGroupId: `${cfg.level}-day-${d + 1}-short-1`,
        passageTitle: shortItem.title || null,
        passageStyle: shortItem.style || 'essay',
        passageText: shortItem.passage,
        prompt: shortItem.question,
        options: shortItem.options,
        answer: shortItem.answer,
        explanation: shortItem.explanation
      };
      q.optionReasons = buildOptionReasons(q, shortItem);
      questions.push(q);
    }

    // Q14 & Q15: 問題5 中文/長文 (1 passage, 2 Qs)
    essayItem.questions.forEach((eq, idx) => {
      const q = {
        qNum: qNum++,
        section: 'reading',
        mondaiId: useLongToday ? 'r-m6' : 'r-m5',
        mondaiTitle: `問題5　次の文章（${useLongToday ? '長文' : '中文'}）を読んで、後の質問に答えなさい。答えは、１・２・３・４から最もよいものを一つ選びなさい。`,
        passageGroupId: `${cfg.level}-day-${d + 1}-essay`,
        passageTitle: idx === 0 ? essayItem.title : null,
        passageText: idx === 0 ? essayItem.passage : null,
        prompt: eq.prompt,
        options: eq.options,
        answer: eq.answer,
        explanation: eq.explanation
      };
      q.optionReasons = buildOptionReasons({ ...q, passageText: essayItem.passage }, eq);
      questions.push(q);
    });

    // Q16: 問題6 情報検索 (1 flyer + table, 1 Q)
    {
      const iq = infoItem.questions[0];
      const q = {
        qNum: qNum++,
        section: 'reading',
        mondaiId: 'r-m7',
        mondaiTitle: '問題6　次の案内やのお知らせを読んで、後の質問に答えなさい。答えは、１・２・３・４から最もよいものを一つ選びなさい。',
        passageGroupId: `${cfg.level}-day-${d + 1}-info`,
        passageTitle: infoItem.title || null,
        passageText: infoItem.intro || null,
        passageTable: infoItem.table || null,
        passageNotes: infoItem.notes || null,
        prompt: iq.prompt,
        options: iq.options,
        answer: iq.answer,
        explanation: iq.explanation
      };
      q.optionReasons = buildOptionReasons({ ...q, passageText: infoItem.intro, passageNotes: infoItem.notes }, iq);
      questions.push(q);
    }

    // SECTION 3: 聴解 (4 Qs: Q17..Q20)
    selectedListeningIndices.forEach(origIdx => {
      const lq = listeningDaySet[origIdx];
      const origAudioQNum = 34 + origIdx;
      const curQNum = qNum++;
      const q = {
        qNum: curQNum,
        section: 'listening',
        mondaiId: `l-${lq.mondai.slice(0, 3)}`,
        mondaiTitle: `聴解 ${lq.mondai}　音声を聞いて、最もよいものを一つ選びなさい。`,
        audioFile: `./${cfg.audioFolder}/d${d + 1}-q${origAudioQNum}.mp3`,
        listeningIntro: lq.intro,
        dialogue: lq.dialogue,
        prompt: lq.question,
        options: lq.options,
        answer: lq.answer,
        explanation: lq.explanation
      };
      q.optionReasons = buildOptionReasons(q, lq);
      questions.push(q);
    });

    levelExams.push({
      level: cfg.level,
      day: d + 1,
      date: isoDate,
      labelEn: `${dowEn}, ${dayOfMonth} Nov 2026`.replace('Nov', month === 11 ? 'Nov' : 'Dec'),
      labelJa: `${month}月${dayOfMonth}日（${dowJa}）`,
      durationSeconds: 1800, // 30 minutes (half hour)
      totalQuestions: questions.length,
      questions
    });
  }

  return levelExams;
}

// Deterministic seeded PRNG for reproducible JEES-realistic option shuffling
function mulberry32(seed) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Reorder a question's options so its correct answer lands on targetAns (keeping optionReasons & star correctOrder synced!)
function permuteQuestionOptions(q, targetAns, rng) {
  const k = q.options.length;
  if (targetAns < 0 || targetAns >= k) return;
  const wrongIndices = [];
  for (let i = 0; i < k; i++) {
    if (i !== q.answer) wrongIndices.push(i);
  }
  // Fisher-Yates shuffle the wrong options
  for (let i = wrongIndices.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [wrongIndices[i], wrongIndices[j]] = [wrongIndices[j], wrongIndices[i]];
  }
  // newToOld[newIdx] = oldIdx
  const newToOld = [];
  let wPtr = 0;
  for (let newIdx = 0; newIdx < k; newIdx++) {
    if (newIdx === targetAns) newToOld.push(q.answer);
    else newToOld.push(wrongIndices[wPtr++]);
  }
  const oldToNew = new Array(k);
  newToOld.forEach((oldIdx, newIdx) => {
    oldToNew[oldIdx] = newIdx;
  });

  q.options = newToOld.map(oldIdx => q.options[oldIdx]);
  if (Array.isArray(q.optionReasons)) {
    q.optionReasons = newToOld.map(oldIdx => q.optionReasons[oldIdx]);
  }
  if (Array.isArray(q.correctOrder)) {
    q.correctOrder = q.correctOrder.map(oldIdx => oldToNew[oldIdx]);
  }
  q.answer = targetAns;
}

// Generate a JEES-realistic balanced target answer sequence for a Mondai of length N (with ~13-15% anti-repeat & zero 3-in-a-row)
function generateJeesAnswerSequence(n, k, rng, preferMiddle23 = false) {
  const seq = [];
  // Build balanced quota bag
  const bag = [];
  if (preferMiddle23 && k === 4) {
    // Realistic Listening M1-M3 distribution (~20% Opt 1, ~30% Opt 2, ~29% Opt 3, ~21% Opt 4)
    const weights = [0.195, 0.30, 0.29, 0.215];
    for (let i = 0; i < n; i++) {
      const r = rng();
      let acc = 0;
      let picked = 1;
      for (let c = 0; c < 4; c++) {
        acc += weights[c];
        if (r <= acc) {
          picked = c;
          break;
        }
      }
      bag.push(picked);
    }
  } else {
    for (let i = 0; i < n; i++) {
      bag.push(i % k);
    }
    // Slight shuffle of remainder slots
    for (let i = bag.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [bag[i], bag[j]] = [bag[j], bag[i]];
    }
  }

  // Greedily pick from bag while strongly suppressing lag-1 repeats (~13-15%) and strictly blocking 3-in-a-row
  const remaining = [...bag];
  for (let i = 0; i < n; i++) {
    const prev = i > 0 ? seq[i - 1] : -1;
    const prev2 = i > 1 ? seq[i - 2] : -1;
    const allowRepeat = rng() < (k === 3 ? 0.20 : 0.13);

    let candidateIdxs = remaining
      .map((val, idx) => ({ val, idx }))
      .filter(x => !(x.val === prev && x.val === prev2));

    if (!allowRepeat && prev !== -1) {
      const nonRep = candidateIdxs.filter(x => x.val !== prev);
      if (nonRep.length > 0) candidateIdxs = nonRep;
    }
    if (candidateIdxs.length === 0) {
      candidateIdxs = remaining.map((val, idx) => ({ val, idx }));
    }
    const chosen = candidateIdxs[Math.floor(rng() * candidateIdxs.length)];
    seq.push(chosen.val);
    remaining.splice(chosen.idx, 1);
  }
  return seq;
}

function buildStrategyTip(q, meta = {}) {
  if (q.mondaiId === 'v-m1') {
    if (meta.gridHint) {
      return `🎯 2×2 Grid Split: ${meta.gridHint}. Lock the ONE kanji you already know from speaking to kill 2 options immediately; watch long vs. short vowels (う/い) and on'yomi/kun'yomi consistency.`;
    }
    return `🎯 Ear-Check Shortcut: Single-kanji N3 word — say the full sentence silently to yourself and trust your 4.5-year spoken ear; never stare for >20 seconds.`;
  }
  if (q.mondaiId === 'v-m2') {
    if (meta.gridHint) {
      return `🎯 2×2 / Radical Split: ${meta.gridHint}. Eliminate by the 1st kanji row first, then pick the 2nd kanji column (or check the radical meaning).`;
    }
    return `🎯 Radical & Okurigana Check: Match the semantic radical (e.g. 氵=water, 言=speech, 車=transport) and verify the okurigana ending matches the verb/adjective.`;
  }
  if (q.mondaiId === 'v-m3') {
    const posNote =
      meta.posGroup === 'adverb'
        ? 'Kana Adverb / Onomatopoeia: Check polarity (positive vs negative ending like めったに〜ない) and exact nuance.'
        : 'All 4 options share the same part of speech — test the exact particle + verb collocation aloud in your head.';
    return `🎯 Context Collocation: ${posNote} If stuck on a 50/50 inside 問題3, avoid repeating your previous confident answer (13.3% repeat rate).`;
  }
  if (q.mondaiId === 'v-m4') {
    return `🎯 Wago Paraphrase & Shared-Kanji Trap: N3 問題4 defines kango/loanwords using simpler N4/N5 native Japanese (和語). Distrust options that merely recycle a visual kanji from the prompt word.`;
  }
  if (q.mondaiId === 'v-m5') {
    return `🎯 Near-Synonym Collocation Swap: Distractors drop 「${meta.word || 'this word'}」 into a near-synonym's natural sentence (e.g. 受け取る vs 受け入れる). Ask: "Would a native speaker naturally use a different word here?"`;
  }
  if (q.mondaiId === 'g-m1') {
    return `🎯 Connection (接続) First: Check the exact form immediately before/after the blank (Noun+の vs Verb plain vs ます-stem) before translating — eliminates ~50% of choices instantly. Watch adverb-ending pairs (もし〜たら, 決して〜ない).`;
  }
  if (q.mondaiId === 'g-m2') {
    return `🎯 ★ Scramble Solver: Lock Slot 4 (word right before "${q.suffix?.slice(0, 8) || 'end'}") and Slot 1 (word right after "${q.prefix?.slice(-8) || 'start'}") first, then fuse any 2-tile fixed frame. (Real N3 places ★ in Slot 3 ~92% of the time!)`;
  }
  if (q.mondaiId === 'g-m3') {
    return `🎯 Passage Grammar Spine: For この/その blanks, check the sentence immediately BEFORE the blank. For sentence-final blanks, match the narrator's viewpoint & aspect (〜てきた vs 〜ていく, 〜てくれる vs 〜てあげる).`;
  }
  if (q.mondaiId === 'r-m4' || q.mondaiId === 'r-m5' || q.mondaiId === 'r-m6') {
    return `🎯 Reading Pivot GPS (Worth ~3.5–4 Scaled Pts!): Read the Question Stem FIRST, locate the author's pivot (確かに A [Trap] → しかし / でも / つまり B [Answer]), match the paraphrased logic, and kill unmentioned common-sense truisms (正論). Note: Noticeably bloated/longest options are NOT safer (only 17% correct in N3!), and do NOT blindly cross out だけ/しか (29% correct!).`;
  }
  if (q.mondaiId === 'r-m7') {
    return `🎯 High-ROI Flyer Protocol (Do M7 FIRST at Minute 17!): Extract the person's 3–4 constraints from the question, eliminate 2 rows in the table, and ALWAYS check the ※ / ただし / 注 footnotes — that is where JLPT hides the tie-breaker!`;
  }
  if (q.mondaiId === 'l-問題1') {
    return `🎯 Listening M1 Trap Alert: The 1st action chronologically proposed in the dialogue is wrong 85% of the time! Lock onto sequence markers (まず / 先に / 〜てから / その前に) — don't blindly pick the last thing mentioned at the end (only 48% in N3). Blind tie-break: prefer 2 or 3 (58.8%).`;
  }
  if (q.mondaiId === 'l-問題2') {
    return `🎯 Listening M2 Pivot: Ignore early literal word echoes from the printed choices; wait for 「いえ、そうじゃなくて / 実は / 一番は / でも」 and match the paraphrased reason. Blind tie-break: prefer 2 or 3 (58.8%).`;
  }
  if (q.mondaiId === 'l-問題3') {
    return `🎯 Listening M3 Gist: Ignore middle details — jot 2–3 words for the Opening Topic and Closing Takeaway (つまり / 〜と思います). If completely lost, default to 2 or 3 (58.8% in M1–M3).`;
  }
  if (q.mondaiId === 'l-問題4') {
    return `🎯 Listening M4 Arrow Direction (3 Choices ONLY — Never 4!): Check who the arrow points to and match WHO performs the physical action: Speaker acts (〜ましょうか / 〜ていいですか) vs. Listener acts (〜てくれませんか / 〜てもらえますか).`;
  }
  return `🎯 Listening M5 Quick Response (3 Choices ONLY — Never 4!): Cross out any reply awkwardly echoing a content word from the prompt (86% wrong / only 14% correct!), then trust your 4.5-year speaking instinct (softened 〜んですが… refusals & natural agreement).`;
}

// Assemble 11 Full-Length Authentic JLPT N3 Papers (101 Qs · 140 Minutes each, 100% unique questions!)
function assembleFullLengthN3Exams() {
  const rng = mulberry32(20261206);

  // Schedule requested: 1 today (Tue Dec 1), 2 Wed, 2 Thu, 2 Fri, 3 Sat, 1 Sun (optional exam-day warm-up) = 11 papers
  const N3_FULL_SCHEDULE = [
    { paper: 1, date: '2026-12-01', en: 'Paper #1 · Tue, 1 Dec (Today)', ja: '第1回 · 12月1日（火）', tag: 'Today' },
    { paper: 2, date: '2026-12-02', en: 'Paper #2 · Wed, 2 Dec (Session 1)', ja: '第2回 · 12月2日（水・午前）', tag: 'Wed 1/2' },
    { paper: 3, date: '2026-12-02', en: 'Paper #3 · Wed, 2 Dec (Session 2)', ja: '第3回 · 12月2日（水・午後）', tag: 'Wed 2/2' },
    { paper: 4, date: '2026-12-03', en: 'Paper #4 · Thu, 3 Dec (Session 1)', ja: '第4回 · 12月3日（木・午前）', tag: 'Thu 1/2' },
    { paper: 5, date: '2026-12-03', en: 'Paper #5 · Thu, 3 Dec (Session 2)', ja: '第5回 · 12月3日（木・午後）', tag: 'Thu 2/2' },
    { paper: 6, date: '2026-12-04', en: 'Paper #6 · Fri, 4 Dec (Session 1)', ja: '第6回 · 12月4日（金・午前）', tag: 'Fri 1/2' },
    { paper: 7, date: '2026-12-04', en: 'Paper #7 · Fri, 4 Dec (Session 2)', ja: '第7回 · 12月4日（金・午後）', tag: 'Fri 2/2' },
    { paper: 8, date: '2026-12-05', en: 'Paper #8 · Sat, 5 Dec (Session 1)', ja: '第8回 · 12月5日（土・午前）', tag: 'Sat 1/3' },
    { paper: 9, date: '2026-12-05', en: 'Paper #9 · Sat, 5 Dec (Session 2)', ja: '第9回 · 12月5日（土・午後）', tag: 'Sat 2/3' },
    { paper: 10, date: '2026-12-05', en: 'Paper #10 · Sat, 5 Dec (Optional — Stay Fresh!)', ja: '第10回 · 12月5日（土・予備）', tag: 'Sat Optional' },
    { paper: 11, date: '2026-12-06', en: 'Paper #11 · Sun, 6 Dec (Exam Day Optional Warm-Up)', ja: '第11回 · 12月6日（試験当日・予備）', tag: 'Exam Day Optional' }
  ];

  // Flatten existing 238 Listening items with their exact existing MP3 paths
  const origM1 = [];
  const origM2 = [];
  const origM3 = [];
  const origM4 = [];
  const origM5 = [];
  LISTENING_SETS.forEach((daySet, dIdx) => {
    daySet.forEach((item, qIdx) => {
      const enriched = {
        ...item,
        audioFile: `./audio/d${dIdx + 1}-q${34 + qIdx}.mp3`
      };
      if (item.mondai.includes('問題1')) origM1.push(enriched);
      else if (item.mondai.includes('問題2')) origM2.push(enriched);
      else if (item.mondai.includes('問題3')) origM3.push(enriched);
      else if (item.mondai.includes('問題4')) origM4.push(enriched);
      else origM5.push(enriched);
    });
  });

  const poolL1 = origM1; // 68 items (need 66)
  const poolL2 = [...origM2, ...EXTRA_M2_LISTENING.map(x => ({ ...x, audioFile: `./audio/${x.id}.mp3` }))]; // 34+32=66
  const poolL3 = origM3; // 34 items (need 33)
  const poolL4 = [...origM4, ...EXTRA_M4_LISTENING.map(x => ({ ...x, audioFile: `./audio/${x.id}.mp3` }))]; // 34+10=44
  const poolL5 = [...origM5, ...EXTRA_M5_LISTENING.map(x => ({ ...x, audioFile: `./audio/${x.id}.mp3` }))]; // 68+31=99

  // Shuffle passage/question pools deterministically so Paper #1..#11 are fresh & varied
  const shuffleCopy = arr => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const sSynonyms = shuffleCopy(SYNONYM_QUESTIONS);
  const sUsages = shuffleCopy(USAGE_QUESTIONS);
  const sGrammar1 = shuffleCopy(GRAMMAR_SENTENCE_QUESTIONS);
  const sStars = shuffleCopy(STAR_QUESTIONS);
  const sShorts = shuffleCopy(SHORT_PASSAGES);
  const sMids = shuffleCopy(MEDIUM_PASSAGES);
  const sLongs = shuffleCopy(LONG_PASSAGES);
  const sInfos = shuffleCopy(INFO_RETRIEVAL_PASSAGES);
  const sL1 = shuffleCopy(poolL1);
  const sL2 = shuffleCopy(poolL2);
  const sL3 = shuffleCopy(poolL3);
  const sL4 = shuffleCopy(poolL4);
  const sL5 = shuffleCopy(poolL5);

  const papers = [];

  for (let p = 0; p < 11; p++) {
    const sched = N3_FULL_SCHEDULE[p];
    const questions = [];
    let qNum = 1;

    // Helper to push a Mondai batch with JEES-realistic option shuffling
    const finalizeMondaiBatch = (batch, k, preferMiddle23 = false) => {
      const targetSeq = generateJeesAnswerSequence(batch.length, k, rng, preferMiddle23);
      batch.forEach((qObj, idx) => {
        permuteQuestionOptions(qObj, targetSeq[idx], rng);
        questions.push(qObj);
      });
    };

    // =========================================================================
    // BOOKLET 1: 言語知識（文字・語彙） (30 min | 35 Qs: Q1..Q35)
    // =========================================================================
    // M1: 8 Qs (Q1..Q8)
    const bV1 = CURATED_M1_KANJI_READING.slice(p * 8, p * 8 + 8).map(item => {
      const q = {
        qNum: qNum++,
        booklet: 1,
        section: 'vocab',
        mondaiId: 'v-m1',
        mondaiTitle: '問題1　＿＿＿の言葉の読み方として最もよいものを、１・２・３・４から一つ選びなさい。',
        prompt: item.sentence,
        targetWord: item.target,
        hideTargetReading: true,
        options: [...item.options],
        answer: item.answer,
        explanation: item.explanation
      };
      q.optionReasons = buildOptionReasons(q, item);
      q.strategyTip = buildStrategyTip(q, item);
      return q;
    });
    finalizeMondaiBatch(bV1, 4);

    // M2: 6 Qs (Q9..Q14)
    const bV2 = CURATED_M2_ORTHOGRAPHY.slice(p * 6, p * 6 + 6).map(item => {
      const q = {
        qNum: qNum++,
        booklet: 1,
        section: 'vocab',
        mondaiId: 'v-m2',
        mondaiTitle: '問題2　＿＿＿の言葉を漢字で書くとき、最もよいものを、１・２・３・４から一つ選びなさい。',
        prompt: item.sentence,
        targetWord: item.target,
        options: [...item.options],
        answer: item.answer,
        explanation: item.explanation
      };
      q.optionReasons = buildOptionReasons(q, item);
      q.strategyTip = buildStrategyTip(q, item);
      return q;
    });
    finalizeMondaiBatch(bV2, 4);

    // M3: 11 Qs (Q15..Q25)
    const bV3 = CURATED_M3_CONTEXT.slice(p * 11, p * 11 + 11).map(item => {
      const q = {
        qNum: qNum++,
        booklet: 1,
        section: 'vocab',
        mondaiId: 'v-m3',
        mondaiTitle: '問題3　（　　）に入れるのに最もよいものを、１・２・３・４から一つ選びなさい。',
        prompt: item.sentence,
        options: [...item.options],
        answer: item.answer,
        explanation: item.explanation
      };
      q.optionReasons = buildOptionReasons(q, item);
      q.strategyTip = buildStrategyTip(q, item);
      return q;
    });
    finalizeMondaiBatch(bV3, 4);

    // M4: 5 Qs (Q26..Q30)
    const bV4 = sSynonyms.slice(p * 5, p * 5 + 5).map(item => {
      const q = {
        qNum: qNum++,
        booklet: 1,
        section: 'vocab',
        mondaiId: 'v-m4',
        mondaiTitle: '問題4　＿＿＿の言葉に意味が最も近いものを、１・２・３・４から一つ選びなさい。',
        prompt: item.sentence,
        targetWord: item.target,
        options: [...item.options],
        answer: item.answer,
        explanation: item.explanation
      };
      q.optionReasons = buildOptionReasons(q, item);
      q.strategyTip = buildStrategyTip(q, item);
      return q;
    });
    finalizeMondaiBatch(bV4, 4);

    // M5: 5 Qs (Q31..Q35)
    const bV5 = sUsages.slice(p * 5, p * 5 + 5).map(item => {
      const q = {
        qNum: qNum++,
        booklet: 1,
        section: 'vocab',
        mondaiId: 'v-m5',
        mondaiTitle: '問題5　次の言葉の使い方として最もよいものを、１・２・３・４から一つ選びなさい。',
        prompt: `【 ${item.word} 】`,
        options: [...item.options],
        answer: item.answer,
        explanation: item.explanation
      };
      q.optionReasons = buildOptionReasons(q, item);
      q.strategyTip = buildStrategyTip(q, item);
      return q;
    });
    finalizeMondaiBatch(bV5, 4);

    // =========================================================================
    // BOOKLET 2: 言語知識（文法）・読解 (70 min | 38 Qs: Q36..Q73)
    // =========================================================================
    // Grammar M1: 13 Qs (Q36..Q48)
    const bG1 = sGrammar1.slice(p * 13, p * 13 + 13).map(item => {
      const q = {
        qNum: qNum++,
        booklet: 2,
        section: 'grammar',
        mondaiId: 'g-m1',
        mondaiTitle: '問題1　次の文の（　　）に入れるのに最もよいものを、１・２・３・４から一つ選びなさい。',
        prompt: item.sentence,
        options: [...item.options],
        answer: item.answer,
        explanation: item.explanation
      };
      q.optionReasons = buildOptionReasons(q, item);
      q.strategyTip = buildStrategyTip(q, item);
      return q;
    });
    finalizeMondaiBatch(bG1, 4);

    // Grammar M2 ★: 5 Qs (Q49..Q53) — 91% Slot 3 matching real JLPT N3!
    const bG2 = sStars.slice(p * 5, p * 5 + 5).map((item, idx) => {
      // Place ★ in Slot 3 on 9/10 items (real N3 = 92% Slot 3, 8% Slot 2)
      const starPos = (p * 5 + idx) % 11 === 4 ? 2 : 3;
      const newAns = item.correctOrder[starPos - 1];
      const q = {
        qNum: qNum++,
        booklet: 2,
        section: 'grammar',
        mondaiId: 'g-m2',
        mondaiTitle: '問題2　次の文の ＿＿ に入る最もよいものを、１・２・３・４から一つ選びなさい。',
        type: 'star',
        prefix: item.prefix,
        suffix: item.suffix,
        starPosition: starPos,
        correctOrder: [...item.correctOrder],
        prompt: `${item.prefix} ${[1, 2, 3, 4].map(pos => (pos === starPos ? '＿★＿' : '＿＿')).join(' ')} ${item.suffix}`,
        options: [...item.options],
        answer: newAns,
        explanation: item.explanation
      };
      q.optionReasons = buildOptionReasons(q, item);
      q.strategyTip = buildStrategyTip(q, item);
      return q;
    });
    finalizeMondaiBatch(bG2, 4);

    // Grammar M3 Cloze: 4 Qs (Q54..Q57, exact post-2020 4-blank N3 format!)
    const cloze4 = CLOZE_4BLANK_PASSAGES[p];
    const bG3 = cloze4.questions.map((cq, idx) => {
      const q = {
        qNum: qNum++,
        booklet: 2,
        section: 'grammar',
        mondaiId: 'g-m3',
        mondaiTitle: '問題3　次の文章を読んで、文章全体の趣旨を踏まえて、[ 19 ] から [ 22 ] の中に入る最もよいものを、１・２・３・４から一つ選びなさい。',
        passageGroupId: `n3-full-${p + 1}-cloze`,
        passageText: idx === 0 ? cloze4.passage : null,
        prompt: `${cq.blank} に入る最もよいものを選びなさい。`,
        options: [...cq.options],
        answer: cq.answer,
        explanation: cq.explanation
      };
      q.optionReasons = buildOptionReasons(q, cq);
      q.strategyTip = buildStrategyTip(q, cq);
      return q;
    });
    finalizeMondaiBatch(bG3, 4);

    // Reading M4 Short: 4 passages × 1 Q = 4 Qs (Q58..Q61)
    const bR4 = sShorts.slice(p * 4, p * 4 + 4).map((sp, idx) => {
      const q = {
        qNum: qNum++,
        booklet: 2,
        section: 'reading',
        mondaiId: 'r-m4',
        mondaiTitle: '問題4　次の（1）から（4）の文章を読んで、質問に答えなさい。答えは、１・２・３・４から最もよいものを一つ選びなさい。',
        passageGroupId: `n3-full-${p + 1}-short-${idx + 1}`,
        passageLabel: `（${idx + 1}）`,
        passageTitle: sp.title || null,
        passageStyle: sp.style || 'essay',
        passageText: sp.passage,
        prompt: sp.question,
        options: [...sp.options],
        answer: sp.answer,
        explanation: sp.explanation
      };
      q.optionReasons = buildOptionReasons(q, sp);
      q.strategyTip = buildStrategyTip(q, sp);
      return q;
    });
    finalizeMondaiBatch(bR4, 4);

    // Reading M5 Medium: 3 passages × 2 Qs = 6 Qs (Q62..Q67)
    const bR5 = [];
    sMids.slice(p * 3, p * 3 + 3).forEach((mp, pIdx) => {
      mp.questions.forEach((mq, qIdx) => {
        const q = {
          qNum: qNum++,
          booklet: 2,
          section: 'reading',
          mondaiId: 'r-m5',
          mondaiTitle: '問題5　次の（1）から（3）の文章を読んで、後の質問に答えなさい。答えは、１・２・３・４から最もよいものを一つ選びなさい。',
          passageGroupId: `n3-full-${p + 1}-mid-${pIdx + 1}`,
          passageLabel: qIdx === 0 ? `（${pIdx + 1}）` : null,
          passageTitle: qIdx === 0 ? mp.title : null,
          passageText: qIdx === 0 ? mp.passage : null,
          prompt: mq.prompt,
          options: [...mq.options],
          answer: mq.answer,
          explanation: mq.explanation
        };
        q.optionReasons = buildOptionReasons({ ...q, passageText: mp.passage }, mq);
        q.strategyTip = buildStrategyTip(q, mq);
        bR5.push(q);
      });
    });
    finalizeMondaiBatch(bR5, 4);

    // Reading M6 Long: 2 passages × 2 Qs = 4 Qs (Q68..Q71)
    const bR6 = [];
    sLongs.slice(p * 2, p * 2 + 2).forEach((lp, pIdx) => {
      lp.questions.forEach((lq, qIdx) => {
        const q = {
          qNum: qNum++,
          booklet: 2,
          section: 'reading',
          mondaiId: 'r-m6',
          mondaiTitle: '問題6　次の文章（長文）を読んで、後の質問に答えなさい。答えは、１・２・３・４から最もよいものを一つ選びなさい。',
          passageGroupId: `n3-full-${p + 1}-long-${pIdx + 1}`,
          passageLabel: qIdx === 0 ? `（${pIdx + 1}）` : null,
          passageTitle: qIdx === 0 ? lp.title : null,
          passageText: qIdx === 0 ? lp.passage : null,
          prompt: lq.prompt,
          options: [...lq.options],
          answer: lq.answer,
          explanation: lq.explanation
        };
        q.optionReasons = buildOptionReasons({ ...q, passageText: lp.passage }, lq);
        q.strategyTip = buildStrategyTip(q, lq);
        bR6.push(q);
      });
    });
    finalizeMondaiBatch(bR6, 4);

    // Reading M7 Info Retrieval: 1 flyer × 2 Qs = 2 Qs (Q72..Q73)
    const infoItem = sInfos[p];
    const bR7 = infoItem.questions.map((iq, idx) => {
      const q = {
        qNum: qNum++,
        booklet: 2,
        section: 'reading',
        mondaiId: 'r-m7',
        mondaiTitle: '問題7　下の案内やお知らせを読んで、後の質問に答えなさい。答えは、１・２・３・４から最もよいものを一つ選びなさい。',
        passageGroupId: `n3-full-${p + 1}-info`,
        passageTitle: idx === 0 ? infoItem.title : null,
        passageText: idx === 0 ? infoItem.intro : null,
        passageTable: idx === 0 ? infoItem.table : null,
        passageNotes: idx === 0 ? infoItem.notes : null,
        prompt: iq.prompt,
        options: [...iq.options],
        answer: iq.answer,
        explanation: iq.explanation
      };
      q.optionReasons = buildOptionReasons({ ...q, passageText: infoItem.intro, passageNotes: infoItem.notes }, iq);
      q.strategyTip = buildStrategyTip(q, iq);
      return q;
    });
    finalizeMondaiBatch(bR7, 4);

    // =========================================================================
    // BOOKLET 3: 聴解 (40 min | 28 Qs: Q74..Q101)
    // =========================================================================
    const buildListeningBatch = (slice, mondaiTag, kOpts, prefer23 = false) => {
      const batch = slice.map(lq => {
        const q = {
          qNum: qNum++,
          booklet: 3,
          section: 'listening',
          mondaiId: mondaiTag,
          mondaiTitle: `聴解 ${lq.mondai}　音声を聞いて、最もよいものを一つ選びなさい。`,
          audioFile: lq.audioFile,
          listeningIntro: lq.intro,
          dialogue: lq.dialogue,
          prompt: lq.question,
          options: [...lq.options],
          answer: lq.answer,
          explanation: lq.explanation
        };
        q.optionReasons = buildOptionReasons(q, lq);
        q.strategyTip = buildStrategyTip(q, lq);
        return q;
      });
      finalizeMondaiBatch(batch, kOpts, prefer23);
    };

    buildListeningBatch(sL1.slice(p * 6, p * 6 + 6), 'l-問題1', 4, true);
    buildListeningBatch(sL2.slice(p * 6, p * 6 + 6), 'l-問題2', 4, true);
    buildListeningBatch(sL3.slice(p * 3, p * 3 + 3), 'l-問題3', 4, true);
    buildListeningBatch(sL4.slice(p * 4, p * 4 + 4), 'l-問題4', 3, false);
    buildListeningBatch(sL5.slice(p * 9, p * 9 + 9), 'l-問題5', 3, false);

    papers.push({
      level: 'N3',
      format: 'full',
      day: sched.paper,
      date: sched.date,
      tag: sched.tag,
      labelEn: sched.en,
      labelJa: sched.ja,
      durationSeconds: 8400, // 140 minutes total (30m + 70m + 40m)
      booklets: [
        { id: 1, title: 'Booklet 1: Vocab (文字・語彙)', durationSeconds: 1800, startQ: 1, endQ: 35 },
        { id: 2, title: 'Booklet 2: Grammar & Reading (文法・読解)', durationSeconds: 4200, startQ: 36, endQ: 73 },
        { id: 3, title: 'Booklet 3: Listening (聴解)', durationSeconds: 2400, startQ: 74, endQ: 101 }
      ],
      totalQuestions: questions.length,
      questions
    });
  }

  return papers;
}

const examsN3 = assembleFullLengthN3Exams();

const examsN4 = assembleExamsForLevel({
  level: 'N4',
  audioFolder: 'audio-n4',
  m1Pool: n4VocabPools.m1Pool,
  m2Pool: n4VocabPools.m2Pool,
  m3Pool: n4VocabPools.m3Pool,
  synonyms: N4_SYNONYM_QUESTIONS,
  usages: N4_USAGE_QUESTIONS,
  grammarSentences: N4_GRAMMAR_SENTENCE_QUESTIONS,
  stars: N4_STAR_QUESTIONS,
  clozes: N4_CLOZE_PASSAGES,
  shorts: N4_SHORT_PASSAGES,
  mediums: N4_MEDIUM_PASSAGES,
  longs: N4_LONG_PASSAGES,
  infos: N4_INFO_RETRIEVAL_PASSAGES,
  listeningSets: N4_LISTENING_SETS
});

// Build Unlimited Anki-Style Flashcard Decks for N3 and N4
function buildDeckForLevel(level, levelExams, synonymsBank, usagesBank, grammarBank, openJlptVocab) {
  const cards = [];
  const seenWords = new Set();
  let cardSeq = 1;

  const buildKanjiDashMeaning = word => {
    const kChars = [...word].filter(ch => /[\u4e00-\u9faf]/.test(ch));
    const parts = kChars.map(ch => {
      if (jpdbKanjiKeywords[ch]) return jpdbKanjiKeywords[ch];
      const ki = kanjiMap.get(ch);
      const firstMeaning = ki?.jpdbKeyword || ki?.meanings?.[0] || lexicon.get(ch)?.m?.split(';')[0] || ch;
      return String(firstMeaning).replace(/\s*\(.*?\)\s*/g, '').trim();
    });
    return parts.join(' - ');
  };

  const addCard = ({ w, r, m, cat, day, qNum, ja, en, note }) => {
    const cleanW = String(w || '').replace(/^[〜～\s]+/, '').trim();
    if (!cleanW) return;
    // Skip single-character kana particles (e.g. の, し), keep all Kanji words and 2+ char Kana words/adverbs
    if (!/[\u4e00-\u9faf]/.test(cleanW) && cleanW.length < 2) return;
    if (seenWords.has(cleanW)) return;
    seenWords.add(cleanW);
    cards.push({
      id: `${level.toLowerCase()}-c${cardSeq++}`,
      w: cleanW,
      r: r || cleanW,
      km: buildKanjiDashMeaning(cleanW),
      m: m || '',
      cat: cat || 'vocab', // 'kanji' | 'adverb_grammar' | 'vocab'
      day: day || null,
      qNum: qNum || null,
      ja: ja || '',
      en: en || '',
      note: note || ''
    });
  };

  // 1. Extract directly from the 34 Daily Exam Papers (so every exam question has a linked card!)
  for (const exam of levelExams) {
    for (const q of exam.questions) {
      if (q.mondaiId === 'v-m1') {
        // Kanji reading
        const rightReading = q.options[q.answer];
        const entry = lexicon.get(q.targetWord);
        addCard({
          w: q.targetWord,
          r: rightReading,
          m: entry?.m || q.explanation,
          cat: 'kanji',
          day: exam.day,
          qNum: q.qNum,
          ja: q.prompt,
          en: q.explanation,
          note: `Trap readings in exam: ${q.options.filter((_, i) => i !== q.answer).join(' / ')}`
        });
      } else if (q.mondaiId === 'v-m2') {
        // Kana -> Kanji
        const rightKanji = q.options[q.answer];
        const entry = lexicon.get(rightKanji);
        const kBreakdown = [...rightKanji]
          .map(ch => {
            const ki = kanjiMap.get(ch);
            return ki ? `${ch} (${(ki.meanings || []).slice(0, 2).join('/')})` : ch;
          })
          .join(' + ');
        addCard({
          w: rightKanji,
          r: q.targetWord,
          m: entry?.m || q.explanation,
          cat: 'kanji',
          day: exam.day,
          qNum: q.qNum,
          ja: q.prompt.replace(`<u>${q.targetWord}</u>`, `<u>${rightKanji}</u>`),
          en: q.explanation,
          note: `Kanji breakdown: ${kBreakdown} · Lookalike traps: ${q.options.filter((_, i) => i !== q.answer).join(' / ')}`
        });
      } else if (q.mondaiId === 'v-m3') {
        // Context vocab
        const rightWord = q.options[q.answer];
        const entry = lexicon.get(rightWord);
        addCard({
          w: rightWord,
          r: entry?.r || rightWord,
          m: entry?.m || q.explanation,
          cat: /^[\u4e00-\u9faf]{2,}$/.test(rightWord) ? 'kanji' : 'vocab',
          day: exam.day,
          qNum: q.qNum,
          ja: q.prompt.replace('（　　）', `<u>${rightWord}</u>`),
          en: q.explanation,
          note: `Day ${exam.day} · Q${q.qNum} Context Vocab`
        });
      } else if (q.mondaiId === 'v-m4') {
        // Synonym
        const rightSyn = q.options[q.answer];
        const entry = lexicon.get(q.targetWord);
        addCard({
          w: q.targetWord,
          r: entry?.r || q.targetWord,
          m: `${entry?.m ? entry.m + ' — ' : ''}Closest synonym: 「${rightSyn}」`,
          cat: 'adverb_grammar',
          day: exam.day,
          qNum: q.qNum,
          ja: q.prompt,
          en: q.explanation,
          note: `JLPT Synonym Match: ${q.targetWord} ＝ ${rightSyn}`
        });
      } else if (q.mondaiId === 'v-m5') {
        // Usage (用法)
        const targetW = q.prompt.replace(/[【】\s]/g, '');
        const entry = lexicon.get(targetW);
        const rightSentence = q.options[q.answer];
        addCard({
          w: targetW,
          r: entry?.r || targetW,
          m: entry?.m || q.explanation,
          cat: 'adverb_grammar',
          day: exam.day,
          qNum: q.qNum,
          ja: rightSentence,
          en: q.explanation,
          note: `用法 (Correct Usage in Context)`
        });
      } else if (q.mondaiId === 'g-m1' || q.mondaiId === 'g-m3') {
        // Grammar
        const rightGram = q.options[q.answer];
        const gNote = findGrammarNote(rightGram);
        addCard({
          w: rightGram,
          r: rightGram,
          m: gNote || q.explanation,
          cat: 'adverb_grammar',
          day: exam.day,
          qNum: q.qNum,
          ja: q.prompt.replace('（　　）', `<u>${rightGram}</u>`).replace('[ 12 ]', `<u>${rightGram}</u>`),
          en: q.explanation,
          note: `Day ${exam.day} · Q${q.qNum} Grammar Pattern`
        });
      }
    }
  }

  // 2. Add remaining curated Usage, Synonym, and Grammar items from our banks
  for (const u of usagesBank) {
    addCard({
      w: u.word,
      r: u.reading,
      m: u.meaning,
      cat: 'adverb_grammar',
      day: null,
      qNum: null,
      ja: u.options[u.answer],
      en: u.explanation,
      note: '用法 (Word Usage Collocation)'
    });
  }

  for (const s of synonymsBank) {
    const entry = lexicon.get(s.target);
    const rightSyn = s.options[s.answer];
    addCard({
      w: s.target,
      r: entry?.r || s.target,
      m: `${entry?.m ? entry.m + ' · ' : ''}Synonym: 「${rightSyn}」`,
      cat: 'adverb_grammar',
      day: null,
      qNum: null,
      ja: s.sentence,
      en: s.explanation,
      note: `言い換え類義: ${s.target} ＝ ${rightSyn}`
    });
  }

  // 3. Add full OpenJLPT vocabulary with verified example sentences so the deck is a complete exam dictionary!
  for (const item of openJlptVocab) {
    const ex = (item.examples || [])[0];
    const isKanjiComp = /^[\u4e00-\u9faf]{2,4}$/.test(item.word);
    const isAdv = (item.pos || []).some(p => p.includes('adv') || p.includes('conj'));
    const cat = isAdv ? 'adverb_grammar' : isKanjiComp ? 'kanji' : 'vocab';
    const kBreakdown = isKanjiComp
      ? [...item.word]
          .map(ch => {
            const ki = kanjiMap.get(ch);
            return ki ? `${ch} (${(ki.meanings || []).slice(0, 2).join('/')})` : ch;
          })
          .join(' + ')
      : '';

    addCard({
      w: item.word,
      r: item.reading || item.word,
      m: (item.meanings || []).slice(0, 4).join('; '),
      cat,
      day: null,
      qNum: null,
      ja: ex ? ex.ja.replace(item.word, `<u>${item.word}</u>`) : `<u>${item.word}</u>`,
      en: ex ? ex.en : '',
      note: kBreakdown ? `Kanji: ${kBreakdown}` : `JLPT ${item.level || level} (${(item.pos || []).join(', ')})`
    });
  }

  // 4. Ensure all high-frequency JLPT N3 Kana Onomatopoeia & Adverbs are present
  if (level === 'N3') {
    const coreKanaAdverbs = [
      ['ぎっしり', 'tightly packed; crammed full', '箱の中に本が<u>ぎっしり</u>詰まっている。', 'Books are packed tightly inside the box.'],
      ['ぐっすり', 'soundly (sleeping); fast asleep', '昨日は疲れていたので<u>ぐっすり</u>眠れた。', 'I was tired yesterday so I slept soundly.'],
      ['うっかり', 'carelessly; inadvertently; by mistake', '<u>うっかり</u>約束の時間を忘れてしまった。', 'I carelessly forgot the promised time.'],
      ['ほっと', 'with a sigh of relief; relieved', '試験が無事に終わって<u>ほっと</u>した。', 'I breathed a sigh of relief when the exam ended safely.'],
      ['すっきり', 'refreshed; clear; neat', 'シャワーを浴びて気分が<u>すっきり</u>した。', 'I took a shower and felt refreshed.'],
      ['はっきり', 'clearly; distinctly; definitely', '富士山が<u>はっきり</u>見える。', 'Mt. Fuji can be seen clearly.'],
      ['すっかり', 'completely; thoroughly', '春になって雪が<u>すっかり</u>溶けた。', 'Spring came and the snow melted completely.'],
      ['こっそり', 'secretly; stealthily; quietly', '授業中に<u>こっそり</u>スマホを見た。', 'I secretly looked at my smartphone during class.'],
      ['ばったり', 'bumping into suddenly / unexpectedly', '駅で昔の友達に<u>ばったり</u>会った。', 'I unexpectedly ran into an old friend at the station.'],
      ['ぼんやり', 'absentmindedly; vaguely; dimly', '窓の外を<u>ぼんやり</u>眺めていた。', 'I was gazing absentmindedly out the window.'],
      ['のんびり', 'leisurely; relaxed; carefree', '週末は温泉で<u>のんびり</u>過ごしたい。', 'I want to spend a relaxing weekend at a hot spring.'],
      ['いらいら', 'irritated; frustrated; impatient', '渋滞で車が動かず<u>いらいら</u>した。', 'I got irritated because the car wouldn\'t move in traffic.'],
      ['うろうろ', 'wandering around aimlessly; loitering', '道に迷って駅の周りを<u>うろうろ</u>した。', 'I got lost and wandered around the station.'],
      ['にこにこ', 'smilingly; beaming', '彼女はいつも<u>にこにこ</u>笑っている。', 'She is always smiling warmly.'],
      ['わくわく', 'thrilled; excited; trembling with anticipation', '明日の旅行が楽しみで<u>わくわく</u>する。', 'I\'m excited looking forward to tomorrow\'s trip.'],
      ['どきどき', 'heart pounding (nervousness or excitement)', '発表の前はいつも胸が<u>どきどき</u>する。', 'My heart always pounds before a presentation.'],
      ['ぎりぎり', 'just barely; at the very last minute', '発車時刻の<u>ぎりぎり</u>に電車に間に合った。', 'I barely made the train right before departure.'],
      ['ばらばら', 'scattered; separate; in pieces', '強い風で書類が<u>ばらばら</u>に飛んでしまった。', 'The documents flew all over the place in the strong wind.'],
      ['ぺらぺら', 'fluently (speaking); flipping pages', '彼は日本語が<u>ぺらぺら</u>話せる。', 'He can speak Japanese fluently.'],
      ['わざわざ', 'going out of one\'s way;わざわざ (especially)', '雨の中、<u>わざわざ</u>お越しいただきありがとうございます。', 'Thank you for coming all this way in the rain.'],
      ['わざと', 'on purpose; intentionally', '彼は<u>わざと</u>聞こえないふりをした。', 'He intentionally pretended not to hear.'],
      ['いきなり', 'abruptly; all of a sudden; without warning', 'ノックもしないで<u>いきなり</u>ドアを開けた。', 'He suddenly opened the door without even knocking.'],
      ['ついに', 'finally; at last (after long effort or process)', '長い研究の末、<u>ついに</u>新薬が完成した。', 'After long research, the new medicine was finally completed.'],
      ['とうとう', 'finally; in the end (often regrettable outcome)', '古いパソコンが<u>とうとう</u>動かなくなった。', 'My old PC finally stopped working altogether.'],
      ['かえって', 'on the contrary; rather; backfiring', '薬を飲みすぎると、<u>かえって</u>体に悪い。', 'Taking too much medicine is actually worse for your body.'],
      ['せいぜい', 'at most; at best', '歩いても<u>せいぜい</u>10分ぐらいだろう。', 'Even on foot, it\'s probably 10 minutes at most.'],
      ['ちっとも', 'not at all (always with negative verb)', '何度説明しても<u>ちっとも</u>わかってくれない。', 'No matter how many times I explain, they don\'t understand at all.'],
      ['むしろ', 'rather; instead; preferably', 'タクシーを待つより、<u>むしろ</u>歩いた方が早い。', 'Rather than waiting for a taxi, walking is faster.'],
      ['よほど', 'very; greatly; to a large degree', '<u>よほど</u>お腹が空いていたのか、3杯も食べた。', 'He must have been really hungry, as he ate three bowls.'],
      ['したがって', 'therefore; consequently; accordingly', '明日は祝日だ。<u>したがって</u>銀行は休みである。', 'Tomorrow is a holiday. Therefore, banks are closed.'],
      ['ところが', 'however; contrary to expectation', '晴れると思っていた。<u>ところが</u>急に雨が降り出した。', 'I thought it would be sunny. However, it suddenly started raining.']
    ];
    for (const [w, m, ja, en] of coreKanaAdverbs) {
      addCard({
        w,
        r: w,
        m,
        cat: 'adverb_grammar',
        day: null,
        qNum: null,
        ja,
        en,
        note: 'N3 High-Frequency Kana Adverb / Onomatopoeia'
      });
    }
  }

  return cards;
}

const deckN3 = buildDeckForLevel(
  'N3',
  examsN3,
  SYNONYM_QUESTIONS,
  USAGE_QUESTIONS,
  GRAMMAR_SENTENCE_QUESTIONS,
  allVocabByLevel.n3
);

const deckN4 = buildDeckForLevel(
  'N4',
  examsN4,
  N4_SYNONYM_QUESTIONS,
  N4_USAGE_QUESTIONS,
  N4_GRAMMAR_SENTENCE_QUESTIONS,
  [...allVocabByLevel.n4, ...allVocabByLevel.n5.slice(0, 350)]
);

fs.writeFileSync(path.join(OUT_DIR, 'exams.json'), JSON.stringify(examsN3));
fs.writeFileSync(path.join(OUT_DIR, 'exams-n3.json'), JSON.stringify(examsN3));
fs.writeFileSync(path.join(OUT_DIR, 'exams-n4.json'), JSON.stringify(examsN4));
fs.writeFileSync(path.join(PUBLIC_DATA_DIR, 'exams-n3.json'), JSON.stringify(examsN3));
fs.writeFileSync(path.join(PUBLIC_DATA_DIR, 'exams-n4.json'), JSON.stringify(examsN4));
fs.writeFileSync(path.join(PUBLIC_DATA_DIR, 'deck-n3.json'), JSON.stringify(deckN3));
fs.writeFileSync(path.join(PUBLIC_DATA_DIR, 'deck-n4.json'), JSON.stringify(deckN4));

console.log(`Built N3: ${examsN3.length} daily exams (${examsN3.length * 20} Qs) + ${deckN3.length} Anki flashcards`);
console.log(`Built N4: ${examsN4.length} daily exams (${examsN4.length * 20} Qs) + ${deckN4.length} Anki flashcards`);
