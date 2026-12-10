"use client";

import { useState, useEffect } from "react";
import StoryIllustration from "./StoryIllustration";
import { VISUAL_DICTIONARY } from "../data/learningData";
import {
  speakSentencesWithHighlight,
  speakWord,
  stopSpeech,
  playSoundEffect,
} from "../utils/audioHelper";

export default function StorybookView({
  levelBadge,
  pages,
  onFinishBook,
  finishButtonText = "Selesai Membaca",
}) {
  const [pageIdx, setPageIdx] = useState(0);
  const [isReading, setIsReading] = useState(false);
  const [highlightPos, setHighlightPos] = useState({
    sentence: null,
    word: null,
  });
  const [selectedDictItem, setSelectedDictItem] = useState(null);

  const currentPage = pages[pageIdx];

  useEffect(() => {
    stopSpeech();
    setIsReading(false);
    setHighlightPos({ sentence: null, word: null });
  }, [pageIdx]);

  const handleToggleReadAloud = () => {
    if (isReading) {
      stopSpeech();
      setIsReading(false);
      setHighlightPos({ sentence: null, word: null });
      return;
    }

    playSoundEffect("pop");
    setIsReading(true);
    speakSentencesWithHighlight(
      currentPage.sentences,
      (sIdx, wIdx) => {
        setHighlightPos({ sentence: sIdx, word: wIdx });
      },
      () => {
        setIsReading(false);
        setHighlightPos({ sentence: null, word: null });
      },
    );
  };

  // Mencocokkan kata dengan entri di Kamus Visual Instan
  const lookupDictionary = (rawWord) => {
    const cleaned = rawWord.toLowerCase().replace(/[.,!?"]/g, "");
    if (VISUAL_DICTIONARY[cleaned]) return VISUAL_DICTIONARY[cleaned];
    if (cleaned.includes("kupu")) return VISUAL_DICTIONARY["kupu"];
    return null;
  };

  const handleWordClick = (rawWord) => {
    const dictEntry = lookupDictionary(rawWord);
    playSoundEffect("pop");

    if (dictEntry) {
      stopSpeech();
      setIsReading(false);
      setSelectedDictItem(dictEntry);
      speakWord(dictEntry.word, 0.8);
    } else {
      const cleanWord = rawWord.replace(/[.,!?"]/g, "");
      speakWord(cleanWord, 0.85);
    }
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 md:px-10 pt-20 pb-24 bg-gradient-to-b from-amber-100 via-orange-50 to-amber-100 select-none">
      {/* Bingkai Buku Cerita */}
      <div className="max-w-6xl w-full bg-white rounded-[2rem] p-6 md:p-10 shadow-2xl border-4 border-amber-300">
        {/* Baris Atas: Indikator Halaman & Tombol Read-Along */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <span className="bg-amber-400 text-slate-900 font-bold px-4 py-1.5 rounded-full text-lg">
              {levelBadge}
            </span>
            <span className="text-lg font-bold text-slate-500">
              Halaman {pageIdx + 1} / {pages.length}
            </span>
          </div>

          <button
            onClick={handleToggleReadAloud}
            className={`btn-3d flex items-center gap-3 rounded-2xl px-6 py-3 text-xl font-bold text-white border-2 cursor-pointer ${
              isReading
                ? "bg-rose-500 border-rose-700 shadow-[0_5px_0_0_#be123c]"
                : "bg-sky-500 border-sky-700 shadow-[0_5px_0_0_#0369a1]"
            }`}
          >
            <span className="text-2xl">{isReading ? "⏹️" : "🔊"}</span>
            <span>{isReading ? "Berhenti" : "Dengarkan Bacaan"}</span>
          </button>
        </div>

        {/* Tata Letak 2 Kolom: 1 Ilustrasi Besar + 2 Kalimat Pendek */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Ilustrasi Besar */}
          <div className="lg:col-span-6 aspect-[4/3] w-full rounded-3xl overflow-hidden border-4 border-amber-200 shadow-inner">
            <StoryIllustration scene={currentPage.scene} />
          </div>

          {/* Teks Bacaan Ramah Anak (Minimal 24px, Font Andika) */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            {currentPage.sentences.map((sentence, sIdx) => {
              const words = sentence.split(/\s+/).filter(Boolean);
              return (
                <p
                  key={sIdx}
                  className="font-reading text-[24px] md:text-[28px] leading-[1.75] text-slate-800 tracking-wide"
                >
                  {words.map((word, wIdx) => {
                    const isHighlighted =
                      highlightPos.sentence === sIdx &&
                      highlightPos.word === wIdx;
                    const hasDict = Boolean(lookupDictionary(word));

                    return (
                      <span key={wIdx}>
                        <button
                          type="button"
                          onClick={() => handleWordClick(word)}
                          title={
                            hasDict
                              ? "Klik untuk lihat gambar arti kata!"
                              : "Klik untuk dengar bunyi kata"
                          }
                          className={`inline-block rounded-xl px-1.5 py-0.5 transition-all cursor-pointer ${
                            isHighlighted
                              ? "bg-amber-300 text-slate-950 scale-110 font-bold shadow-sm"
                              : hasDict
                                ? "bg-sky-100/80 text-sky-900 underline decoration-wavy decoration-sky-500 underline-offset-8 hover:bg-sky-200"
                                : "hover:bg-amber-100"
                          }`}
                        >
                          {word}
                        </button>{" "}
                      </span>
                    );
                  })}
                </p>
              );
            })}

            {/* Petunjuk Kamus Visual */}
            <div className="pt-2">
              <span className="inline-flex items-center gap-2 bg-sky-50 text-sky-800 px-4 py-2 rounded-2xl text-base md:text-lg font-semibold border border-sky-200">
                <span>💡</span>
                <span>
                  Klik kata bergaris biru untuk membuka{" "}
                  <strong>Kamus Gambar</strong>!
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* Navigasi Halaman Internal Buku */}
        <div className="mt-8 pt-6 border-t-2 border-slate-100 flex items-center justify-between">
          <button
            disabled={pageIdx === 0}
            onClick={() => {
              playSoundEffect("pop");
              setPageIdx((p) => Math.max(0, p - 1));
            }}
            className="btn-3d rounded-2xl bg-slate-200 px-6 py-3 text-lg font-bold text-slate-700 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            ◀ Halaman Lalu
          </button>

          {/* Titik Indikator Halaman */}
          <div className="flex gap-2.5">
            {pages.map((_, idx) => (
              <span
                key={idx}
                className={`h-4 rounded-full transition-all ${
                  idx === pageIdx ? "w-10 bg-amber-500" : "w-4 bg-slate-300"
                }`}
              />
            ))}
          </div>

          {pageIdx + 1 < pages.length ? (
            <button
              onClick={() => {
                playSoundEffect("pop");
                setPageIdx((p) => p + 1);
              }}
              className="btn-3d rounded-2xl bg-amber-400 px-6 py-3 text-lg font-bold text-slate-900 border-2 border-amber-600 shadow-[0_4px_0_0_#d97706] cursor-pointer"
            >
              Halaman Berikut ▶
            </button>
          ) : (
            <button
              onClick={() => {
                stopSpeech();
                playSoundEffect("correct");
                onFinishBook();
              }}
              className="btn-3d rounded-2xl bg-emerald-500 px-7 py-3 text-lg font-bold text-white border-2 border-emerald-700 shadow-[0_4px_0_0_#047857] cursor-pointer"
            >
              {finishButtonText} 🌟
            </button>
          )}
        </div>
      </div>

      {/* Pop-Up Kamus Visual Instan (Tap-to-Hear) */}
      {selectedDictItem && (
        <div
          onClick={() => setSelectedDictItem(null)}
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-pop-in bg-white rounded-3xl max-w-md w-full p-8 text-center border-4 border-sky-400 shadow-2xl"
          >
            <span className="inline-block bg-sky-100 text-sky-800 font-bold px-4 py-1 rounded-full text-sm mb-4">
              📘 Kamus Gambar Instan
            </span>

            <div className="text-8xl my-3">{selectedDictItem.emoji}</div>

            <h3 className="text-4xl font-bold font-reading text-slate-800 mb-1">
              {selectedDictItem.word}
            </h3>
            <p className="text-xl font-bold text-sky-600 mb-4">
              ({selectedDictItem.syllables})
            </p>

            <p className="text-xl text-slate-600 leading-relaxed mb-6">
              {selectedDictItem.meaning}
            </p>

            <div className="flex items-center justify-center gap-4">
              <button
                onClick={() => {
                  playSoundEffect("pop");
                  speakWord(selectedDictItem.word, 0.78);
                }}
                className="btn-3d flex items-center gap-2 rounded-2xl bg-sky-500 px-6 py-3.5 text-xl font-bold text-white border-2 border-sky-700 shadow-[0_5px_0_0_#0369a1] cursor-pointer"
              >
                <span>🔊</span>
                <span>Dengar Lagi</span>
              </button>

              <button
                onClick={() => setSelectedDictItem(null)}
                className="btn-3d rounded-2xl bg-slate-200 px-6 py-3.5 text-xl font-bold text-slate-700 cursor-pointer"
              >
                Tutup ✖
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
