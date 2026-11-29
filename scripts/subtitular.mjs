// Genera subtítulos con tiempos por palabra a partir de un audio, con Whisper (local, sin API key).
//
// Uso:
//   npm run subtitular -- public/audio/locucion.mp3            (modelo "small", recomendado)
//   npm run subtitular -- public/audio/locucion.mp3 medium     (más preciso, más lento)
//
// Resultado: public/subtitulos/<nombre-del-audio>.json  (formato Caption de @remotion/captions)
// La primera vez compila whisper.cpp y descarga el modelo (puede tardar varios minutos).

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import {
  downloadWhisperModel,
  installWhisperCpp,
  toCaptions,
  transcribe,
} from "@remotion/install-whisper-cpp";

const WHISPER_VERSION = "1.7.6";
const WHISPER_DIR = path.resolve("whisper.cpp");

const [entrada, modelo = "small"] = process.argv.slice(2);
if (!entrada || !existsSync(entrada)) {
  console.error("Indica un archivo de audio o video existente. Ej.: npm run subtitular -- public/audio/locucion.mp3");
  process.exit(1);
}

await installWhisperCpp({ to: WHISPER_DIR, version: WHISPER_VERSION });
await downloadWhisperModel({ folder: WHISPER_DIR, model: modelo });

// Whisper necesita WAV mono a 16 kHz
const nombre = path.basename(entrada, path.extname(entrada));
mkdirSync("tmp", { recursive: true });
const wav = path.resolve("tmp", `${nombre}.16k.wav`);
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", entrada, "-ar", "16000", "-ac", "1", wav]);

const salidaWhisper = await transcribe({
  inputPath: wav,
  whisperPath: WHISPER_DIR,
  whisperCppVersion: WHISPER_VERSION,
  model: modelo,
  language: "es",
  tokenLevelTimestamps: true,
  splitOnWord: true,
});

const { captions } = toCaptions({ whisperCppOutput: salidaWhisper });

mkdirSync("public/subtitulos", { recursive: true });
const destino = path.join("public/subtitulos", `${nombre}.json`);
writeFileSync(destino, JSON.stringify(captions, null, 2));

console.log(`\n✔ ${captions.length} palabras → ${destino}`);
console.log("Revisa el texto en ese archivo y corrige nombres propios o tildes si hace falta.");
