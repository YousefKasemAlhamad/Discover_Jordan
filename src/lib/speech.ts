/**
 * Helpers for the Web Speech API (SpeechSynthesis) story reader on place pages.
 */

export interface StorySentence {
  text: string;
  paragraphIndex: number;
}

export interface VoiceOption {
  id: string;
  label: string;
  hint: string;
  group: "device" | "style";
  /** `voiceURI` (or name) of a device voice; styles use the best local English voice */
  voiceURI?: string;
  pitch: number;
  rateFactor: number;
}

export const SPEED_OPTIONS: readonly number[] = [0.5, 0.75, 1, 1.25, 1.5, 2];

export const DEFAULT_VOICE_ID = "style:classic";

/** Five narration styles that are always available on every phone & computer. */
export const NARRATION_STYLES: readonly VoiceOption[] = [
  { id: "style:classic", label: "Classic Narrator", hint: "Balanced", group: "style", pitch: 1, rateFactor: 1 },
  { id: "style:guide", label: "Desert Guide", hint: "Warm & calm", group: "style", pitch: 0.85, rateFactor: 0.94 },
  { id: "style:storyteller", label: "Storyteller", hint: "Expressive", group: "style", pitch: 1.15, rateFactor: 1 },
  { id: "style:deep", label: "Deep Voice", hint: "Low & rich", group: "style", pitch: 0.65, rateFactor: 0.9 },
  { id: "style:bright", label: "Bright Explorer", hint: "Light & lively", group: "style", pitch: 1.35, rateFactor: 1.06 },
];

const MAX_DEVICE_VOICES = 8;

const REGION_NAMES: Record<string, string> = {
  us: "American",
  gb: "British",
  au: "Australian",
  ca: "Canadian",
  in: "Indian",
  ie: "Irish",
  nz: "New Zealand",
  za: "South African",
  sg: "Singaporean",
  ph: "Filipino",
};

/** Android sometimes reports `en_US`; normalise to BCP-47 style `en-US`. */
export function normalizeLang(lang: string): string {
  return lang.replace(/_/g, "-");
}

export function voiceKey(voice: SpeechSynthesisVoice): string {
  return voice.voiceURI || voice.name;
}

/** Split a paragraph into sentences (each spoken as a short utterance). */
export function splitIntoSentences(paragraph: string): string[] {
  const matches = paragraph.match(/[^.!?]+(?:[.!?]+|$)/g) ?? [paragraph];
  const sentences = matches.map((s) => s.trim()).filter(Boolean);
  return sentences.length > 0 ? sentences : [paragraph.trim()];
}

export function buildStorySentences(paragraphs: readonly string[]): StorySentence[] {
  return paragraphs.flatMap((paragraph, paragraphIndex) =>
    splitIntoSentences(paragraph).map((text) => ({ text, paragraphIndex })),
  );
}

function regionLabel(lang: string): string {
  const region = normalizeLang(lang).toLowerCase().split("-")[1];
  const name = region ? REGION_NAMES[region] : undefined;
  return name ? `${name} English` : "English";
}

function cleanVoiceName(name: string): string {
  const cleaned = name
    .replace(/^(Microsoft|Google|Apple)\s+/i, "")
    .replace(/\s*-\s*English.*$/i, "")
    .replace(/\s*\((Natural|Enhanced|Premium)\)/gi, "")
    .replace(/\s+Online/gi, "")
    .trim();
  return cleaned || name;
}

function voiceScore(voice: SpeechSynthesisVoice): number {
  const name = voice.name.toLowerCase();
  const lang = normalizeLang(voice.lang).toLowerCase();
  let score = 0;
  if (/natural|neural|premium|enhanced/.test(name)) score += 4;
  if (name.includes("google")) score += 3;
  if (voice.localService) score += 2;
  if (name.includes("online")) score += 1;
  if (lang === "en-us" || lang === "en-gb") score += 2;
  if (voice.default) score += 1;
  return score;
}

/**
 * Best English voices on this device (deduplicated, highest quality first),
 * guaranteeing up to 3 local offline (`localService`) voices remain available
 * even on browsers like Edge that expose many cloud voices.
 */
export function pickEnglishVoices(voices: readonly SpeechSynthesisVoice[]): SpeechSynthesisVoice[] {
  const seen = new Set<string>();
  const sorted = voices
    .filter((voice) => normalizeLang(voice.lang).toLowerCase().startsWith("en"))
    .filter((voice) => {
      const key = voiceKey(voice);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .sort((a, b) => voiceScore(b) - voiceScore(a));

  if (sorted.length <= MAX_DEVICE_VOICES) return sorted;

  const localReserve = sorted.filter((voice) => voice.localService).slice(0, 3);
  const picked = sorted.slice(0, MAX_DEVICE_VOICES);
  for (const localVoice of localReserve) {
    if (!picked.some((item) => voiceKey(item) === voiceKey(localVoice))) {
      picked[picked.length - 1] = localVoice;
      picked.sort((a, b) => voiceScore(b) - voiceScore(a));
    }
  }
  return picked;
}

/** Pick the most reliable local/offline English voice (falls back to first available). */
export function pickBestLocalVoice(
  voices: readonly SpeechSynthesisVoice[],
  excludedKeys?: ReadonlySet<string>,
): SpeechSynthesisVoice | undefined {
  const available = excludedKeys
    ? voices.filter((voice) => !excludedKeys.has(voiceKey(voice)))
    : voices;
  return available.find((voice) => voice.localService) ?? available[0];
}

/** Device voices first, then the 5 always-available narration styles. */
export function buildVoiceOptions(voices: readonly SpeechSynthesisVoice[]): VoiceOption[] {
  const deviceOptions: VoiceOption[] = voices.map((voice) => ({
    id: `voice:${voiceKey(voice)}`,
    label: cleanVoiceName(voice.name),
    hint: regionLabel(voice.lang),
    group: "device",
    voiceURI: voiceKey(voice),
    pitch: 1,
    rateFactor: 1,
  }));
  return [...deviceOptions, ...NARRATION_STYLES];
}

export function estimateListenMinutes(paragraphs: readonly string[], speed: number): number {
  const words = paragraphs.join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / (160 * speed)));
}
