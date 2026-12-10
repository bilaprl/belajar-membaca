"use client";

import { LEVELS } from "../data/learningData";
import { playSoundEffect, speakWord } from "../utils/audioHelper";

export default function LevelSelectView({ completedLevels, onSelectLevel }) {
  const handleSelect = (level) => {
    playSoundEffect("pop");
    speakWord(`${level.badge}. ${level.title}`);
    onSelectLevel(level.id);
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-16 bg-gradient-to-b from-amber-50 to-sky-100">
      <div className="text-center mb-10 max-w-2xl">
        <h2 className="text-3xl md:text-5xl font-bold text-slate-800 mb-3">
          Pilih Jalur Belajarmu
        </h2>
        <p className="text-lg md:text-xl font-semibold text-slate-600">
          Klik salah satu kartu di bawah ini untuk mulai berlatih
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
        {LEVELS.map((lvl) => {
          const isDone = completedLevels.includes(lvl.id);
          return (
            <button
              key={lvl.id}
              onClick={() => handleSelect(lvl)}
              className={`btn-3d relative flex flex-col items-center text-center rounded-3xl bg-white p-8 border-4 ${lvl.borderColor} shadow-[0_10px_0_0_rgba(15,23,42,0.15)] hover:-translate-y-1 transition-all cursor-pointer`}
            >
              {isDone && (
                <span className="absolute -top-4 -right-3 bg-amber-400 text-slate-900 font-bold px-4 py-1 rounded-full border-2 border-amber-600 shadow text-base">
                  ⭐ Selesai
                </span>
              )}

              <div
                className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${lvl.color} flex items-center justify-center text-5xl shadow-inner mb-5`}
              >
                {lvl.icon}
              </div>

              <span
                className={`inline-block px-4 py-1 rounded-full text-base font-bold text-slate-800 ${lvl.bgLight} mb-3`}
              >
                {lvl.badge}
              </span>

              <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-3">
                {lvl.title}
              </h3>

              <p className="text-lg font-medium text-slate-600 leading-snug">
                {lvl.subtitle}
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
