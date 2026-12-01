import fs from 'fs';
import path from 'path';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';
import * as gtts from 'google-tts-api';
import {
  EXTRA_M2_LISTENING,
  EXTRA_M4_LISTENING,
  EXTRA_M5_LISTENING
} from './banks/bank-listening-extra.mjs';

const AUDIO_DIR = '/home/thickropes/jlpt-n3-prep/public/audio';
fs.mkdirSync(AUDIO_DIR, { recursive: true });

async function synthSegmentEdge(voice, text) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const tts = new MsEdgeTTS();
      await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
      const { audioStream } = tts.toStream(text);
      const chunks = [];
      for await (const c of audioStream) chunks.push(c);
      const buf = Buffer.concat(chunks);
      if (buf.length > 200) return buf;
    } catch {
      await new Promise(r => setTimeout(r, 400 * (attempt + 1)));
    }
  }
  const b64 = await gtts.getAllAudioBase64(text, { lang: 'ja', slow: false });
  return Buffer.concat(b64.map(x => Buffer.from(x.base64, 'base64')));
}

async function buildExtraMp3(item) {
  const filename = `${item.id}.mp3`;
  const outPath = path.join(AUDIO_DIR, filename);
  if (fs.existsSync(outPath) && fs.statSync(outPath).size > 1000) {
    return filename;
  }

  const parts = [];
  if (item.intro) {
    parts.push(await synthSegmentEdge('ja-JP-NanamiNeural', item.intro + '。'));
  }
  for (const turn of item.dialogue || []) {
    const voice = turn.speaker === 'M' ? 'ja-JP-KeitaNeural' : 'ja-JP-NanamiNeural';
    parts.push(await synthSegmentEdge(voice, turn.text));
  }
  if (item.question && !item.mondai.includes('問題5')) {
    parts.push(await synthSegmentEdge('ja-JP-NanamiNeural', '質問。' + item.question));
  }

  fs.writeFileSync(outPath, Buffer.concat(parts));
  return filename;
}

const tasks = [...EXTRA_M2_LISTENING, ...EXTRA_M4_LISTENING, ...EXTRA_M5_LISTENING];
const total = tasks.length;
console.log(`Generating ${total} extra N3 multi-speaker listening MP3s...`);

const CONCURRENCY = 6;
let done = 0;

async function worker() {
  while (tasks.length > 0) {
    const item = tasks.shift();
    if (!item) break;
    await buildExtraMp3(item);
    done++;
    if (done % 15 === 0 || done === total) {
      console.log(`Extra N3 Audio Progress: ${done} / ${total}`);
    }
  }
}

await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));
console.log(`All ${total} extra N3 listening MP3s generated successfully!`);
