import fs from 'node:fs';
import path from 'node:path';

function loadEnv(envPath) {
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const value = trimmed.slice(eqIndex + 1).trim();
    if (!(key in process.env)) {
      process.env[key] = value;
    }
  }
}

loadEnv(path.resolve(process.cwd(), '.env'));

const apiKey = process.env.SARVAM_API_KEY;
const baseUrl = (process.env.SARVAM_API_BASE_URL || 'https://api.sarvam.ai').replace(/\/$/, '');

if (!apiKey) {
  console.error('Missing SARVAM_API_KEY in .env');
  process.exit(1);
}

const SCENE_SCRIPTS = [
  {
    id: 'scene-1',
    text: 'Padhana aapka kaam hai, fees ke peeche bhaagna nahi. Apne students par focus karein, har batch ki fees hum track rakhenge.',
  },
  {
    id: 'scene-3',
    text: 'Miliye TutorPe se. Aapka smart coaching management assistant, jahan fees, students aur batches ek hi dashboard mein dikhte hain.',
  },
  {
    id: 'scene-4',
    text: 'Har ek rupaye ka hisaab bina kisi guesswork ke. Direct UPI aur cash payments record karein, zero commission ke saath, aur pending fees turant dekhein.',
  },
  {
    id: 'scene-5',
    text: 'Ab polite WhatsApp reminders sirf ek tap mein. Remind par click karein, aur pre-filled message seedha aapke apne WhatsApp number se send ke liye khul jaata hai.',
  },
];

const outDir = path.resolve(process.cwd(), 'public', 'audio', 'tutorpe');
fs.mkdirSync(outDir, { recursive: true });

async function generateClip(scene) {
  const response = await fetch(`${baseUrl}/text-to-speech`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'api-subscription-key': apiKey,
    },
    body: JSON.stringify({
      inputs: [scene.text],
      target_language_code: 'hi-IN',
      speaker: 'priya',
      model: 'bulbul:v3',
      pace: 1.0,
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Sarvam TTS failed for ${scene.id} (${response.status}): ${errText}`);
  }

  const data = await response.json();
  const base64Audio = data?.audios?.[0];
  if (!base64Audio) {
    throw new Error(`No audio returned for ${scene.id}`);
  }

  const outFile = path.join(outDir, `${scene.id}.wav`);
  fs.writeFileSync(outFile, Buffer.from(base64Audio, 'base64'));
  console.log(`Generated ${outFile}`);
}

for (const scene of SCENE_SCRIPTS) {
  await generateClip(scene);
}

console.log('All 7 TutorPe voiceover clips generated.');
