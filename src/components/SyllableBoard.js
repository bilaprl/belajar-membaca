"use client";

import { useState } from "react";
import { SYLLABLE_CHALLENGES } from "../data/learningData";
import { speakWord, playSoundEffect } from "../utils/audioHelper";

export default function SyllableBoard({ onCompleteLevel }) {
  const [index, setIndex] = useState(0);
  const current = SYLLABLE_CHALLENGES[index];

  const [slots, setSlots] = useState(
    Array(current.syllables.length).fill(null),
  );
  const [feedback, setFeedback] = useState("idle"); // 'idle' | 'correct' | 'wrong'
  const [draggedSyllable, setDraggedSyllable] = useState(null);

  const resetForChallenge = (nextIdx) => {
    const nextItem = SYLLABLE_CHALLENGES[nextIdx];
    setIndex(nextIdx);
    setSlots(Array(nextItem.syllables.length).fill(null));
    setFeedback("idle");
  };

  const evaluateSlots = (updatedSlots) => {
    if (updatedSlots.some((s) => s === null)) return;

    const formedWord = updatedSlots.join("");
    if (formedWord === current.word) {
      setFeedback("correct");
      playSoundEffect("correct");
      setTimeout(() => {
        speakWord(
          `${current.syllables.join(" ... ")}. ${current.word}! Hebat!`,
        );
      }, 250);
    } else {
      setFeedback("wrong");
      playSoundEffect("wrong");
      speakWord(`Belum tepat, itu terbaca ${formedWord}. Yuk coba lagi!`);
      setTimeout(() => {
        setSlots(Array(current.syllables.length).fill(null));
        setFeedback("idle");
      }, 1500);
    }
  };

  // Klik kartu suku kata -> otomatis masuk ke kotak kosong pertama
  const handleSelectSyllable = (syl) => {
    if (feedback === "correct") return;
    playSoundEffect("pop");
    speakWord(syl, 0.9);

    const emptyIndex = slots.findIndex((s) => s === null);
    if (emptyIndex === -1) return;

    const nextSlots = [...slots];
    nextSlots[emptyIndex] = syl;
    setSlots(nextSlots);
    evaluateSlots(nextSlots);
  };

  // Drag-and-Drop ke kotak tujuan tertentu
  const handleDropOnSlot = (slotIdx, e) => {
    e.preventDefault();
    const syl = e.dataTransfer.getData("text/plain") || draggedSyllable;
    if (!syl || feedback === "correct") return;

    playSoundEffect("pop");
    speakWord(syl, 0.9);

    const nextSlots = [...slots];
    nextSlots[slotIdx] = syl;
    setSlots(nextSlots);
    setDraggedSyllable(null);
    evaluateSlots(nextSlots);
  };

  const handleClearSlot = (slotIdx) => {
    if (feedback === "correct" || !slots[slotIdx]) return;
    playSoundEffect("pop");
    const nextSlots = [...slots];
    nextSlots[slotIdx] = null;
    setSlots(nextSlots);
  };

  const handleNextWord = () => {
    if (index + 1 < SYLLABLE_CHALLENGES.length) {
      resetForChallenge(index + 1);
    } else {
      onCompleteLevel();
    }
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-24 bg-gradient-to-b from-sky-100 to-indigo-100 select-none">
      <div className="max-w-4xl w-full bg-white rounded-3xl p-6 md:p-10 shadow-xl border-4 border-sky-300">
        {/* Header Progress & Fokus Huruf */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <span className="bg-sky-100 text-sky-900 font-bold px-4 py-2 rounded-2xl text-lg border border-sky-300">
            🎯 {current.focusTag}
          </span>
          <span className="bg-amber-100 text-amber-900 font-bold px-4 py-2 rounded-2xl text-lg">
            Kata {index + 1} dari {SYLLABLE_CHALLENGES.length}
          </span>
        </div>

        {/* Petunjuk Gambar & Suara */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 bg-amber-50 rounded-3xl p-6 mb-8 border-2 border-amber-200">
          <button
            onClick={() => {
              playSoundEffect("pop");
              speakWord(current.word);
            }}
            className="text-7xl md:text-8xl hover:scale-110 transition-transform cursor-pointer"
            title="Klik untuk mendengar kata"
          >
            {current.emoji}
          </button>
          <div className="text-center md:text-left">
            <p className="text-xl md:text-2xl font-bold text-slate-800 mb-2">
              {current.hint}
            </p>
            <button
              onClick={() => {
                playSoundEffect("pop");
                speakWord(current.word);
              }}
              className="btn-3d inline-flex items-center gap-2 rounded-2xl bg-sky-500 px-5 py-2.5 text-lg font-bold text-white border-2 border-sky-700 shadow-[0_4px_0_0_#0369a1] cursor-pointer"
            >
              <span>🔊</span>
              <span>Dengar Kata</span>
            </button>
          </div>
        </div>

        {/* Papan Kotak Susun Suku Kata (Drop Zones) */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
          {slots.map((val, sIdx) => (
            <div key={sIdx} className="flex items-center gap-4">
              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => handleDropOnSlot(sIdx, e)}
                onClick={() => handleClearSlot(sIdx)}
                className={`w-28 h-28 md:w-36 md:h-36 rounded-3xl flex items-center justify-center text-4xl md:text-5xl font-bold font-reading transition-all cursor-pointer ${
                  feedback === "correct"
                    ? "bg-emerald-400 text-white border-4 border-emerald-600 scale-105"
                    : feedback === "wrong"
                      ? "bg-rose-200 text-rose-900 border-4 border-rose-400 animate-shake"
                      : val
                        ? "bg-amber-300 text-slate-900 border-4 border-amber-500 shadow-md"
                        : "bg-slate-100 text-slate-400 border-4 border-dashed border-slate-300"
                }`}
              >
                {val || "?"}
              </div>
              {sIdx < slots.length - 1 && (
                <span className="text-4xl font-bold text-slate-400">+</span>
              )}
            </div>
          ))}
        </div>

        {/* Pilihan Kartu Suku Kata (Klik atau Drag) */}
        <div className="text-center">
          <p className="text-lg font-bold text-slate-500 mb-4">
            Klik atau geser kartu suku kata ke kotak di atas:
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {current.options.map((syl, oIdx) => (
              <button
                key={`${syl}-${oIdx}`}
                draggable
                onDragStart={(e) => {
                  setDraggedSyllable(syl);
                  e.dataTransfer.setData("text/plain", syl);
                }}
                onClick={() => handleSelectSyllable(syl)}
                className="btn-3d w-24 h-20 md:w-28 md:h-24 rounded-2xl bg-indigo-500 text-white text-3xl md:text-4xl font-bold font-reading border-4 border-indigo-700 shadow-[0_6px_0_0_#3730a3] hover:bg-indigo-400 cursor-grab active:cursor-grabbing"
              >
                {syl}
              </button>
            ))}
          </div>
        </div>

        {/* Tombol Lanjut Kata Berikutnya saat Berhasil */}
        {feedback === "correct" && (
          <div className="mt-8 flex flex-col items-center animate-pop-in">
            <p className="text-2xl font-bold text-emerald-600 mb-4">
              🎉 Hebat! Kata “{current.word}” berhasil disusun!
            </p>
            <button
              onClick={handleNextWord}
              className="btn-3d rounded-2xl bg-emerald-500 px-8 py-4 text-2xl font-bold text-white border-2 border-emerald-700 shadow-[0_6px_0_0_#047857] hover:bg-emerald-400 cursor-pointer"
            >
              {index + 1 < SYLLABLE_CHALLENGES.length
                ? "Kata Berikutnya ➡️"
                : "Selesai Level 1 🏆"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
