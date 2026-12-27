"use client";

import { Fragment, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ChevronDown, Gauge, Headphones, Pause, Play, SkipBack, SkipForward, Square, Volume2 } from "lucide-react";
import {
  DEFAULT_VOICE_ID,
  NARRATION_STYLES,
  SPEED_OPTIONS,
  buildStorySentences,
  buildVoiceOptions,
  estimateListenMinutes,
  normalizeLang,
  pickBestLocalVoice,
  pickEnglishVoices,
  voiceKey,
} from "@/lib/speech";

type ReaderStatus = "idle" | "playing" | "paused";

const VOICE_STORAGE_KEY = "dj-tts-voice";
const SPEED_STORAGE_KEY = "dj-tts-speed";

interface PlaceStoryReaderProps {
  placeName: string;
  paragraphs: string[];
}

export default function PlaceStoryReader({ placeName, paragraphs }: PlaceStoryReaderProps) {
  const sentences = useMemo(() => buildStorySentences(paragraphs), [paragraphs]);

  const chapters = useMemo(
    () =>
      paragraphs.map((_, paragraphIndex) =>
        sentences
          .map((sentence, index) => ({ ...sentence, index }))
          .filter((sentence) => sentence.paragraphIndex === paragraphIndex),
      ),
    [paragraphs, sentences],
  );

  const [supported, setSupported] = useState<boolean | null>(null);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [voiceId, setVoiceId] = useState(DEFAULT_VOICE_ID);
  const [speed, setSpeed] = useState(1);
  const [status, setStatus] = useState<ReaderStatus>("idle");
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const voiceOptions = useMemo(() => buildVoiceOptions(voices), [voices]);
  const deviceOptions = voiceOptions.filter((option) => option.group === "device");
  const styleOptions = voiceOptions.filter((option) => option.group === "style");

  const runIdRef = useRef(0);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const indexRef = useRef(-1);
  const statusRef = useRef<ReaderStatus>("idle");
  const settingsRef = useRef({ voiceId: DEFAULT_VOICE_ID, speed: 1 });
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  const userPickedVoiceRef = useRef(false);
  const speakTimerRef = useRef<number | null>(null);
  const failedVoicesRef = useRef<Set<string>>(new Set());

  const clearSpeakTimer = useCallback(() => {
    if (speakTimerRef.current !== null) {
      window.clearTimeout(speakTimerRef.current);
      speakTimerRef.current = null;
    }
  }, []);

  const setReaderStatus = useCallback((next: ReaderStatus) => {
    statusRef.current = next;
    setStatus(next);
  }, []);

  const setReaderIndex = useCallback((next: number) => {
    indexRef.current = next;
    setCurrentIndex(next);
  }, []);

  const speakSentence = useCallback(
    function speak(index: number, runId: number, useFallback = false) {
      if (runId !== runIdRef.current) return;
      if (index >= sentences.length) {
        utteranceRef.current = null;
        setReaderStatus("idle");
        setReaderIndex(-1);
        return;
      }

      const { voiceId: selectedId, speed: selectedSpeed } = settingsRef.current;
      const deviceVoices = voicesRef.current;
      const failed = failedVoicesRef.current;
      const option = buildVoiceOptions(deviceVoices).find((item) => item.id === selectedId);

      let voice: SpeechSynthesisVoice | undefined;
      if (useFallback) {
        voice = pickBestLocalVoice(deviceVoices, failed);
      } else if (option?.voiceURI && !failed.has(option.voiceURI)) {
        voice = deviceVoices.find((item) => voiceKey(item) === option.voiceURI);
      } else {
        voice = pickBestLocalVoice(deviceVoices, failed);
      }

      const utterance = new SpeechSynthesisUtterance(sentences[index].text);
      utterance.lang = voice ? normalizeLang(voice.lang) : "en-US";
      if (voice) utterance.voice = voice;

      const applyStyle = !useFallback && (!option?.voiceURI || !failed.has(option.voiceURI));
      const rateMultiplier = applyStyle ? (option?.rateFactor ?? 1) : 1;
      utterance.rate = Math.min(Math.max(selectedSpeed * rateMultiplier, 0.5), 2.5);
      utterance.pitch = applyStyle ? (option?.pitch ?? 1) : 1;
      utterance.volume = 1;

      utterance.onend = () => {
        if (runId !== runIdRef.current) return;
        speak(index + 1, runId, false);
      };
      utterance.onerror = (event) => {
        if (runId !== runIdRef.current) return;
        if (event.error === "interrupted" || event.error === "canceled") return;

        if (voice) failed.add(voiceKey(voice));

        if (!useFallback && event.error !== "not-allowed") {
          clearSpeakTimer();
          window.speechSynthesis.cancel();
          speakTimerRef.current = window.setTimeout(() => {
            speakTimerRef.current = null;
            if (runId !== runIdRef.current) return;
            speak(index, runId, true);
          }, 80);
          return;
        }

        runIdRef.current += 1;
        utteranceRef.current = null;
        setReaderStatus("paused");
        setErrorMessage("This voice couldn't play on your device. Please choose another voice and try again.");
      };

      utteranceRef.current = utterance;
      setReaderIndex(index);
      window.speechSynthesis.speak(utterance);
    },
    [clearSpeakTimer, sentences, setReaderIndex, setReaderStatus],
  );

  const startFrom = useCallback(
    (index: number) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
      const synth = window.speechSynthesis;
      const clamped = Math.min(Math.max(index, 0), sentences.length - 1);
      const runId = ++runIdRef.current;

      clearSpeakTimer();
      setErrorMessage(null);
      setReaderStatus("playing");
      setReaderIndex(clamped);

      const wasBusy = synth.speaking || synth.pending || synth.paused;
      if (!wasBusy) {
        speakSentence(clamped, runId, false);
        return;
      }

      synth.cancel();
      if (synth.paused) synth.resume();
      speakTimerRef.current = window.setTimeout(() => {
        speakTimerRef.current = null;
        speakSentence(clamped, runId, false);
      }, 60);
    },
    [clearSpeakTimer, sentences.length, setReaderIndex, setReaderStatus, speakSentence],
  );

  const pause = useCallback(() => {
    runIdRef.current += 1;
    clearSpeakTimer();
    window.speechSynthesis.cancel();
    utteranceRef.current = null;
    setReaderStatus("paused");
  }, [clearSpeakTimer, setReaderStatus]);

  const stop = useCallback(() => {
    runIdRef.current += 1;
    clearSpeakTimer();
    window.speechSynthesis.cancel();
    utteranceRef.current = null;
    setReaderStatus("idle");
    setReaderIndex(-1);
  }, [clearSpeakTimer, setReaderIndex, setReaderStatus]);

  useEffect(() => {
    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
      setSupported(false);
      return;
    }
    const synth = window.speechSynthesis;
    setSupported(true);

    let savedVoice: string | null = null;
    try {
      savedVoice = window.localStorage.getItem(VOICE_STORAGE_KEY);
      const savedSpeed = Number(window.localStorage.getItem(SPEED_STORAGE_KEY));
      if (SPEED_OPTIONS.includes(savedSpeed)) {
        settingsRef.current = { ...settingsRef.current, speed: savedSpeed };
        setSpeed(savedSpeed);
      }
    } catch {
      // ignore
    }
    if (savedVoice && NARRATION_STYLES.some((style) => style.id === savedVoice)) {
      settingsRef.current = { ...settingsRef.current, voiceId: savedVoice };
      setVoiceId(savedVoice);
    }

    const loadVoices = () => {
      const english = pickEnglishVoices(synth.getVoices());
      if (english.length === 0) return false;
      voicesRef.current = english;
      setVoices(english);
      if (!userPickedVoiceRef.current && statusRef.current === "idle") {
        const options = buildVoiceOptions(english);
        const preferredLocal = pickBestLocalVoice(english);
        const defaultId = preferredLocal ? `voice:${voiceKey(preferredLocal)}` : options[0].id;
        const nextId =
          savedVoice && options.some((option) => option.id === savedVoice) ? savedVoice : defaultId;
        settingsRef.current = { ...settingsRef.current, voiceId: nextId };
        setVoiceId(nextId);
      }
      return true;
    };

    const handleVoicesChanged = () => {
      loadVoices();
    };
    synth.addEventListener("voiceschanged", handleVoicesChanged);

    let poll: number | undefined;
    if (!loadVoices()) {
      let attempts = 0;
      poll = window.setInterval(() => {
        attempts += 1;
        if (loadVoices() || attempts >= 12) window.clearInterval(poll);
      }, 250);
    }

    return () => {
      synth.removeEventListener("voiceschanged", handleVoicesChanged);
      if (poll !== undefined) window.clearInterval(poll);
    };
  }, []);

  useEffect(() => {
    const cancelSpeech = () => {
      runIdRef.current += 1;
      clearSpeakTimer();
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
    window.addEventListener("pagehide", cancelSpeech);
    return () => {
      window.removeEventListener("pagehide", cancelSpeech);
      cancelSpeech();
    };
  }, [clearSpeakTimer]);

  const togglePlay = () => {
    if (statusRef.current === "playing") pause();
    else startFrom(indexRef.current >= 0 ? indexRef.current : 0);
  };

  const currentParagraph = currentIndex >= 0 ? sentences[currentIndex]?.paragraphIndex ?? -1 : -1;

  const jumpChapter = (delta: number) => {
    const base = currentParagraph >= 0 ? currentParagraph : delta > 0 ? -1 : 0;
    const target = Math.min(Math.max(base + delta, 0), chapters.length - 1);
    const sentenceIndex = chapters[target]?.[0]?.index ?? 0;
    if (statusRef.current === "playing") {
      startFrom(sentenceIndex);
    } else {
      setReaderIndex(sentenceIndex);
      setReaderStatus("paused");
    }
  };

  const handleVoiceChange = (id: string) => {
    userPickedVoiceRef.current = true;
    failedVoicesRef.current.clear();
    settingsRef.current = { ...settingsRef.current, voiceId: id };
    setVoiceId(id);
    try {
      window.localStorage.setItem(VOICE_STORAGE_KEY, id);
    } catch {
      // ignore
    }
    if (statusRef.current === "playing") startFrom(indexRef.current);
  };

  const handleSpeedChange = (value: number) => {
    settingsRef.current = { ...settingsRef.current, speed: value };
    setSpeed(value);
    try {
      window.localStorage.setItem(SPEED_STORAGE_KEY, String(value));
    } catch {
      // ignore
    }
    if (statusRef.current === "playing") startFrom(indexRef.current);
  };

  const isPlaying = status === "playing";
  const controlsDisabled = supported !== true;
  const progress = currentIndex < 0 ? 0 : (currentIndex + 1) / sentences.length;
  const listenMinutes = estimateListenMinutes(paragraphs, speed);
  const statusLabel =
    status === "playing" && currentParagraph >= 0
      ? `Now reading · Chapter ${currentParagraph + 1} of ${chapters.length}`
      : status === "paused" && currentParagraph >= 0
        ? `Paused · Chapter ${currentParagraph + 1} of ${chapters.length}`
        : "Ready to play";

  return (
    <section
      aria-labelledby="story-reader-title"
      className="my-10 overflow-hidden rounded-3xl border border-border bg-surface shadow-soft"
    >
      <div className="border-b border-border bg-gradient-to-br from-primary/10 via-surface to-secondary/10 p-5 sm:p-7">
        <div className="flex items-center gap-4 sm:gap-5">
          <div className="relative shrink-0">
            {isPlaying && (
              <span aria-hidden="true" className="tts-play-ring absolute inset-0 rounded-full bg-primary/40" />
            )}
            <button
              type="button"
              onClick={togglePlay}
              disabled={controlsDisabled}
              aria-label={
                isPlaying
                  ? `Pause the story of ${placeName}`
                  : status === "paused"
                    ? `Resume the story of ${placeName}`
                    : `Listen to the story of ${placeName}`
              }
              className="relative flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/25 transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
            >
              {isPlaying ? (
                <Pause className="h-7 w-7" fill="currentColor" aria-hidden="true" />
              ) : (
                <Play className="ml-1 h-7 w-7" fill="currentColor" aria-hidden="true" />
              )}
            </button>
          </div>

          <div className="min-w-0 flex-1">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
              <Headphones className="h-4 w-4" aria-hidden="true" />
              Audio Guide
              <span aria-hidden="true" className={`tts-eq ${isPlaying ? "tts-eq--active" : ""}`}>
                <span />
                <span />
                <span />
                <span />
              </span>
            </p>
            <h2 id="story-reader-title" className="mt-1 font-display text-2xl font-bold text-text sm:text-3xl">
              The Story of {placeName}
            </h2>
            <p className="mt-1 text-sm text-muted">
              {chapters.length} short chapters · about {listenMinutes} min listen
            </p>
          </div>
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between gap-3 text-xs font-medium text-muted">
            <span>{statusLabel}</span>
            <span className="tabular-nums">{Math.round(progress * 100)}%</span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-border/70">
            <div
              className="tts-progress-fill h-full w-full rounded-full bg-gradient-to-r from-primary to-secondary"
              style={{ transform: `scaleX(${progress})` }}
            />
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex items-center gap-2">
            <ControlButton label="Previous chapter" onClick={() => jumpChapter(-1)} disabled={controlsDisabled}>
              <SkipBack className="h-4 w-4" fill="currentColor" aria-hidden="true" />
            </ControlButton>
            <ControlButton
              label="Stop"
              onClick={stop}
              disabled={controlsDisabled || (status === "idle" && currentIndex < 0)}
            >
              <Square className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true" />
            </ControlButton>
            <ControlButton label="Next chapter" onClick={() => jumpChapter(1)} disabled={controlsDisabled}>
              <SkipForward className="h-4 w-4" fill="currentColor" aria-hidden="true" />
            </ControlButton>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
            <label className="flex min-w-0 flex-col gap-1.5 sm:w-64">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                Voice
              </span>
              <span className="relative block">
                <select
                  value={voiceId}
                  onChange={(event) => handleVoiceChange(event.target.value)}
                  disabled={controlsDisabled}
                  className="w-full appearance-none rounded-xl border border-border bg-background py-2.5 pl-3.5 pr-10 text-sm font-medium text-text shadow-sm transition-colors hover:border-primary/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {deviceOptions.length > 0 && (
                    <optgroup label="Voices on this device">
                      {deviceOptions.map((option) => (
                        <option key={option.id} value={option.id}>
                          {option.label} · {option.hint}
                        </option>
                      ))}
                    </optgroup>
                  )}
                  <optgroup label="Narration styles">
                    {styleOptions.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.label} · {option.hint}
                      </option>
                    ))}
                  </optgroup>
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                  aria-hidden="true"
                />
              </span>
            </label>

            <div className="flex flex-col gap-1.5">
              <span
                id="tts-speed-label"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted"
              >
                <Gauge className="h-3.5 w-3.5" aria-hidden="true" />
                Speed
              </span>
              <div
                role="radiogroup"
                aria-labelledby="tts-speed-label"
                className="inline-flex flex-wrap rounded-xl border border-border bg-background p-1"
              >
                {SPEED_OPTIONS.map((value) => {
                  const active = value === speed;
                  return (
                    <button
                      key={value}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      disabled={controlsDisabled}
                      onClick={() => handleSpeedChange(value)}
                      className={`min-w-[2.9rem] rounded-lg px-2.5 py-1.5 text-xs font-semibold tabular-nums transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                        active
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "text-muted hover:bg-primary/10 hover:text-text"
                      }`}
                    >
                      {value}×
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {supported === false && (
          <p role="note" className="mt-5 rounded-xl border border-primary/25 bg-primary/5 px-4 py-3 text-sm text-text">
            Audio narration isn&apos;t supported in this browser. You can still read the full story below.
          </p>
        )}
        {errorMessage && (
          <p role="alert" className="mt-5 rounded-xl border border-primary/25 bg-primary/5 px-4 py-3 text-sm text-text">
            {errorMessage}
          </p>
        )}
      </div>

      <ol className="space-y-3 p-5 sm:p-7">
        {chapters.map((chapter, paragraphIndex) => {
          const isActive = paragraphIndex === currentParagraph;
          return (
            <li
              key={paragraphIndex}
              className={`group flex gap-4 rounded-2xl border p-4 transition-colors duration-300 sm:p-5 ${
                isActive ? "border-primary/40 bg-primary/5" : "border-transparent hover:border-border hover:bg-background/60"
              }`}
            >
              <button
                type="button"
                onClick={() => startFrom(chapter[0]?.index ?? 0)}
                disabled={controlsDisabled}
                aria-label={`Read chapter ${paragraphIndex + 1} aloud`}
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-xs font-bold tabular-nums transition-colors disabled:cursor-not-allowed ${
                  isActive
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-surface text-muted group-hover:border-primary/40 group-hover:text-primary"
                }`}
              >
                {isActive && isPlaying ? (
                  <span aria-hidden="true" className="tts-eq tts-eq--active">
                    <span />
                    <span />
                    <span />
                  </span>
                ) : (
                  String(paragraphIndex + 1).padStart(2, "0")
                )}
              </button>
              <p className="text-base leading-relaxed text-text/85 sm:text-[1.05rem]">
                {chapter.map((sentence, sentenceIndex) => (
                  <Fragment key={sentence.index}>
                    {sentenceIndex > 0 ? " " : ""}
                    <span className={`tts-sentence ${sentence.index === currentIndex ? "tts-sentence--active" : ""}`}>
                      {sentence.text}
                    </span>
                  </Fragment>
                ))}
              </p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function ControlButton({
  label,
  onClick,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-text transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 disabled:cursor-not-allowed disabled:opacity-40"
    >
      {children}
    </button>
  );
}
