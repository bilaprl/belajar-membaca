"use client";

import { useEffect } from "react";
import { playSoundEffect, speakWord } from "../utils/audioHelper";

const CONFETTI_COLORS = ["#FACC15", "#38BDF8", "#4ADE80", "#FB7185", "#C084FC"];

export default function RewardModal({ levelTitle, onBackToLevels }) {
  useEffect(() => {
    playSoundEffect("correct");
    speakWord(`Selamat! Kamu berhasil menyelesaikan ${levelTitle}!`);
  }, [levelTitle]);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-hidden">
      {/* Efek Hujan Konfeti */}
      {Array.from({ length: 28 }).map((_, i) => {
        const left = `${(i * 3.7) % 100}%`;
        const delay = `${(i % 7) * 0.15}s`;
        const duration = `${2.4 + (i % 4) * 0.5}s`;
        const color = CONFETTI_COLORS[i % CONFETTI_COLORS.length];

        return (
          <span
            key={i}
            style={{
              left,
              animationDelay: delay,
              animationDuration: duration,
              backgroundColor: color,
            }}
            className="confetti-piece w-4 h-4 rounded-sm"
          />
        );
      })}

      {/* Kartu Piala & Bintang */}
      <div className="animate-pop-in relative z-10 bg-white rounded-[2rem] max-w-lg w-full p-8 md:p-10 text-center border-4 border-amber-400 shadow-2xl">
        <div className="flex justify-center gap-3 text-6xl mb-4">
          <span className="animate-bounce">⭐</span>
          <span className="animate-bounce [animation-delay:150ms] text-7xl -mt-3">
            🏆
          </span>
          <span className="animate-bounce [animation-delay:300ms]">⭐</span>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-2">
          Luar Biasa!
        </h2>
        <p className="text-xl font-semibold text-slate-600 mb-8">
          Kamu telah menuntaskan <br />
          <span className="text-amber-600 font-bold">{levelTitle}</span>
        </p>

        <button
          onClick={() => {
            playSoundEffect("pop");
            onBackToLevels();
          }}
          className="btn-3d w-full rounded-2xl bg-emerald-500 py-4 text-2xl font-bold text-white border-2 border-emerald-700 shadow-[0_6px_0_0_#047857] hover:bg-emerald-400 cursor-pointer"
        >
          Pilih Level Lainnya 🚀
        </button>
      </div>
    </div>
  );
}
