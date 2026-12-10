"use client";

import { useState } from "react";
import { LEVEL3_QUIZ } from "../data/learningData";
import { speakWord, playSoundEffect } from "../utils/audioHelper";

export default function QuizView({ onCompleteQuiz }) {
  const [qIdx, setQIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [status, setStatus] = useState("idle"); // 'idle' | 'correct' | 'wrong'
  const [builtWords, setBuiltWords] = useState([]);

  const question = LEVEL3_QUIZ[qIdx];

  const goNextQuestion = () => {
    if (qIdx + 1 < LEVEL3_QUIZ.length) {
      setQIdx((prev) => prev + 1);
      setSelectedOpt(null);
      setStatus("idle");
      setBuiltWords([]);
    } else {
      onCompleteQuiz();
    }
  };

  // Handler Pilihan Ganda Bergambar
  const handleChoice = (opt) => {
    if (status === "correct") return;
    setSelectedOpt(opt.id);

    if (opt.id === question.correctId) {
      setStatus("correct");
      playSoundEffect("correct");
      speakWord(`Benar sekali! ${opt.label}!`);
    } else {
      setStatus("wrong");
      playSoundEffect("wrong");
      speakWord(question.hint);
    }
  };

  // Handler Susun Kata Acak
  const handlePickScrambleWord = (word, indexInPool) => {
    if (status === "correct") return;
    playSoundEffect("pop");
    speakWord(word, 0.9);

    const nextBuilt = [...builtWords, { word, indexInPool }];
    setBuiltWords(nextBuilt);
    setStatus("idle");

    if (nextBuilt.length === question.correctSentence.length) {
      const candidate = nextBuilt.map((item) => item.word);
      const isMatch = candidate.every(
        (w, i) => w === question.correctSentence[i],
      );

      if (isMatch) {
        setStatus("correct");
        playSoundEffect("correct");
        speakWord(`Luar biasa! ${candidate.join(" ")}!`);
      } else {
        setStatus("wrong");
        playSoundEffect("wrong");
        speakWord(question.hint);
      }
    }
  };

  const handleRemoveBuiltWord = (idxToRemove) => {
    if (status === "correct") return;
    playSoundEffect("pop");
    setBuiltWords((prev) => prev.filter((_, idx) => idx !== idxToRemove));
    setStatus("idle");
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-24 bg-gradient-to-b from-purple-100 via-amber-50 to-emerald-100 select-none">
      <div className="max-w-4xl w-full bg-white rounded-[2rem] p-6 md:p-10 shadow-2xl border-4 border-purple-300">
        {/* Header Kuis */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <span className="bg-purple-100 text-purple-900 font-bold px-4 py-2 rounded-2xl text-lg">
            🎮 {question.category}
          </span>
          <span className="bg-amber-100 text-amber-900 font-bold px-4 py-2 rounded-2xl text-lg">
            Soal {qIdx + 1} dari {LEVEL3_QUIZ.length}
          </span>
        </div>

        {/* Pertanyaan + Tombol Baca Soal */}
        <div className="flex items-center justify-between gap-4 bg-purple-50 p-6 rounded-3xl border-2 border-purple-200 mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 leading-snug">
            {question.question}
          </h2>
          <button
            onClick={() => {
              playSoundEffect("pop");
              speakWord(question.question);
            }}
            className="btn-3d shrink-0 w-14 h-14 rounded-2xl bg-purple-500 text-white text-2xl flex items-center justify-center border-2 border-purple-700 shadow-[0_4px_0_0_#6b21a8] cursor-pointer"
            title="Bacakan soal"
          >
            🔊
          </button>
        </div>

        {/* Tipe 1: Pilihan Ganda Bergambar */}
        {question.type === "choice" && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {question.options.map((opt) => {
              const isSelected = selectedOpt === opt.id;
              let cardStyle =
                "bg-white border-slate-300 shadow-[0_6px_0_0_#cbd5e1] hover:bg-amber-50";
              if (isSelected && status === "correct") {
                cardStyle =
                  "bg-emerald-400 text-white border-emerald-700 shadow-[0_6px_0_0_#047857] scale-105";
              } else if (isSelected && status === "wrong") {
                cardStyle =
                  "bg-rose-200 text-rose-900 border-rose-400 animate-shake";
              }

              return (
                <button
                  key={opt.id}
                  onClick={() => handleChoice(opt)}
                  className={`btn-3d flex flex-col items-center justify-center p-6 rounded-3xl border-4 transition-all cursor-pointer ${cardStyle}`}
                >
                  <span className="text-6xl md:text-7xl mb-3">{opt.emoji}</span>
                  <span className="text-2xl font-bold">{opt.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Tipe 2: Susun Kata Acak Menjadi Kalimat */}
        {question.type === "scramble" && (
          <div className="space-y-8">
            {/* Kotak Hasil Susunan Kalimat */}
            <div className="min-h-24 p-4 rounded-3xl bg-amber-50 border-4 border-dashed border-amber-300 flex flex-wrap items-center justify-center gap-3">
              {builtWords.length === 0 ? (
                <span className="text-xl font-semibold text-slate-400">
                  Klik kata-kata di bawah untuk menyusun kalimat...
                </span>
              ) : (
                builtWords.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleRemoveBuiltWord(idx)}
                    className={`btn-3d px-6 py-3 rounded-2xl text-2xl font-bold font-reading cursor-pointer ${
                      status === "correct"
                        ? "bg-emerald-500 text-white border-2 border-emerald-700"
                        : "bg-amber-300 text-slate-900 border-2 border-amber-500"
                    }`}
                  >
                    {item.word}
                  </button>
                ))
              )}
            </div>

            {/* Bank Kata Acak */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              {question.scrambledWords.map((word, idx) => {
                const alreadyUsed = builtWords.some(
                  (b) => b.indexInPool === idx,
                );
                return (
                  <button
                    key={idx}
                    disabled={alreadyUsed}
                    onClick={() => handlePickScrambleWord(word, idx)}
                    className="btn-3d px-7 py-4 rounded-2xl bg-indigo-500 text-white text-2xl font-bold font-reading border-2 border-indigo-700 shadow-[0_5px_0_0_#3730a3] disabled:opacity-25 cursor-pointer disabled:cursor-not-allowed"
                  >
                    {word}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Umpan Balik Lembut Jika Keliru */}
        {status === "wrong" && (
          <div className="mt-6 p-4 rounded-2xl bg-amber-100 border-2 border-amber-400 text-center animate-pop-in">
            <p className="text-xl font-bold text-amber-900">
              💡 {question.hint}
            </p>
          </div>
        )}

        {/* Umpan Balik Ceria & Tombol Lanjut Jika Benar */}
        {status === "correct" && (
          <div className="mt-8 flex flex-col items-center animate-pop-in">
            <p className="text-2xl font-bold text-emerald-600 mb-4">
              ⭐ Hebat sekali! Jawabanmu benar!
            </p>
            <button
              onClick={goNextQuestion}
              className="btn-3d rounded-2xl bg-emerald-500 px-8 py-4 text-2xl font-bold text-white border-2 border-emerald-700 shadow-[0_6px_0_0_#047857] cursor-pointer"
            >
              {qIdx + 1 < LEVEL3_QUIZ.length
                ? "Soal Berikutnya ➡️"
                : "Ambil Bintang Hadiah 🏆"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
