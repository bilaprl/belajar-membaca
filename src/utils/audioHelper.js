"use client";

let activeTimers = [];

export function stopSpeech() {
  activeTimers.forEach((id) => clearTimeout(id));
  activeTimers = [];
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

/**
 * Membacakan satu kata atau frasa pendek (untuk kartu suku kata & kamus visual)
 */
export function speakWord(text, rate = 0.85) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  stopSpeech();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "id-ID";
  utterance.rate = rate;
  utterance.pitch = 1.1;

  const voices = window.speechSynthesis.getVoices();
  const idVoice = voices.find((v) => v.lang.includes("id"));
  if (idVoice) utterance.voice = idVoice;

  window.speechSynthesis.speak(utterance);
}

/**
 * Membacakan daftar kalimat dengan sorotan kata demi kata (Read-Along)
 */
export function speakSentencesWithHighlight(
  sentences,
  onWordHighlight,
  onComplete,
) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    if (onComplete) onComplete();
    return;
  }

  stopSpeech();
  let sentenceIdx = 0;

  const speakNextSentence = () => {
    if (sentenceIdx >= sentences.length) {
      onWordHighlight(null, null);
      if (onComplete) onComplete();
      return;
    }

    const currentSentence = sentences[sentenceIdx];
    const words = currentSentence.split(/\s+/).filter(Boolean);
    const utterance = new SpeechSynthesisUtterance(currentSentence);
    utterance.lang = "id-ID";
    utterance.rate = 0.82;
    utterance.pitch = 1.08;

    const voices = window.speechSynthesis.getVoices();
    const idVoice = voices.find((v) => v.lang.includes("id"));
    if (idVoice) utterance.voice = idVoice;

    // Fallback sinkronisasi per kata agar sorotan selalu mulus di semua browser
    let boundaryTriggered = false;
    let elapsed = 0;
    const msPerChar = 78;

    words.forEach((word, wIdx) => {
      const timer = setTimeout(() => {
        if (!boundaryTriggered) {
          onWordHighlight(sentenceIdx, wIdx);
        }
      }, elapsed);
      activeTimers.push(timer);
      elapsed += Math.max(320, word.length * msPerChar);
    });

    utterance.onboundary = (event) => {
      if (event.name === "word") {
        boundaryTriggered = true;
        const spokenSoFar = currentSentence.slice(0, event.charIndex).trim();
        const wIdx = spokenSoFar ? spokenSoFar.split(/\s+/).length : 0;
        if (wIdx < words.length) {
          onWordHighlight(sentenceIdx, wIdx);
        }
      }
    };

    utterance.onend = () => {
      activeTimers.forEach((id) => clearTimeout(id));
      activeTimers = [];
      sentenceIdx += 1;
      const pauseTimer = setTimeout(speakNextSentence, 350);
      activeTimers.push(pauseTimer);
    };

    utterance.onerror = () => {
      onWordHighlight(null, null);
      if (onComplete) onComplete();
    };

    onWordHighlight(sentenceIdx, 0);
    window.speechSynthesis.speak(utterance);
  };

  speakNextSentence();
}

/**
 * Efek suara sintesis ringan menggunakan Web Audio API (tanpa file audio eksternal)
 */
export function playSoundEffect(type) {
  if (typeof window === "undefined") return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    if (type === "pop") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(780, now + 0.09);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.09);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.1);
    } else if (type === "correct") {
      const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 - E5 - G5 - C6
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now + idx * 0.09);
        gain.gain.setValueAtTime(0.22, now + idx * 0.09);
        gain.gain.exponentialRampToValueAtTime(0.01, now + idx * 0.09 + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.09);
        osc.stop(now + idx * 0.09 + 0.36);
      });
    } else if (type === "wrong") {
      const notes = [330, 293.66]; // Nada lembut turun E4 -> D4
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.16);
        gain.gain.setValueAtTime(0.16, now + idx * 0.16);
        gain.gain.exponentialRampToValueAtTime(0.01, now + idx * 0.16 + 0.28);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.16);
        osc.stop(now + idx * 0.16 + 0.3);
      });
    }
  } catch {
    // Abaikan jika browser memblokir autoplay audio
  }
}
