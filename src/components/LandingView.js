"use client";

import { speakWord, playSoundEffect } from "../utils/audioHelper";

export default function LandingView({ onStart }) {
  const handleMascotTap = () => {
    playSoundEffect("pop");
    speakWord("Halo teman-teman kelas dua! Ayo kita belajar membaca bersama!");
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-10 bg-gradient-to-b from-sky-200 via-amber-50 to-emerald-100 select-none">
      {/* Maskot Ceria SVG */}
      <button
        onClick={handleMascotTap}
        aria-label="Sapa Maskot"
        className="animate-float mb-6 group cursor-pointer focus:outline-none"
      >
        <div className="relative bg-white/80 backdrop-blur-sm p-6 rounded-full shadow-xl border-4 border-amber-300 group-hover:scale-105 transition-transform">
          <svg
            viewBox="0 0 200 200"
            className="w-44 h-44 md:w-56 md:h-56"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Badan Burung Hantu */}
            <ellipse cx="100" cy="112" rx="64" ry="68" fill="#F59E0B" />
            <ellipse cx="100" cy="126" rx="44" ry="46" fill="#FEF3C7" />
            {/* Telinga */}
            <path d="M46 62 L62 34 L78 56 Z" fill="#D97706" />
            <path d="M154 62 L138 34 L122 56 Z" fill="#D97706" />
            {/* Sayap */}
            <ellipse
              cx="34"
              cy="116"
              rx="16"
              ry="36"
              transform="rotate(-14 34 116)"
              fill="#D97706"
            />
            <ellipse
              cx="166"
              cy="116"
              rx="16"
              ry="36"
              transform="rotate(14 166 116)"
              fill="#D97706"
            />
            {/* Mata Besar Ceria */}
            <circle
              cx="76"
              cy="84"
              r="24"
              fill="#FFFFFF"
              stroke="#B45309"
              strokeWidth="4"
            />
            <circle
              cx="124"
              cy="84"
              r="24"
              fill="#FFFFFF"
              stroke="#B45309"
              strokeWidth="4"
            />
            <circle cx="78" cy="84" r="11" fill="#1E293B" />
            <circle cx="122" cy="84" r="11" fill="#1E293B" />
            <circle cx="82" cy="80" r="4" fill="#FFFFFF" />
            <circle cx="126" cy="80" r="4" fill="#FFFFFF" />
            {/* Paruh */}
            <path d="M91 98 L109 98 L100 114 Z" fill="#EA580C" />
            {/* Buku Terbuka di Bawah */}
            <path
              d="M52 152 Q76 144 100 156 Q124 144 148 152 L148 182 Q124 174 100 186 Q76 174 52 182 Z"
              fill="#38BDF8"
              stroke="#0284C7"
              strokeWidth="3"
            />
            <line
              x1="100"
              y1="156"
              x2="100"
              y2="186"
              stroke="#0284C7"
              strokeWidth="3"
            />
          </svg>
          <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-amber-400 text-slate-900 text-sm font-bold px-4 py-1 rounded-full shadow border border-amber-600 whitespace-nowrap">
            🔊 Klik Aku!
          </span>
        </div>
      </button>

      {/* Judul Singkat & Jelas */}
      <h1 className="text-4xl md:text-6xl font-bold text-slate-800 text-center tracking-tight mb-3">
        Ayo Membaca!
      </h1>
      <p className="text-xl md:text-2xl font-semibold text-slate-600 text-center mb-10">
        Kelas 2 SD • Belajar Sambil Bermain
      </p>

      {/* Satu Tombol Utama Berukuran Besar */}
      <button
        onClick={() => {
          playSoundEffect("correct");
          speakWord("Ayo pilih level belajarmu!");
          onStart();
        }}
        className="btn-3d flex items-center gap-4 rounded-3xl bg-emerald-500 px-12 py-6 text-3xl md:text-4xl font-bold text-white border-4 border-emerald-700 shadow-[0_10px_0_0_#047857] hover:bg-emerald-400 cursor-pointer"
      >
        <span>🚀</span>
        <span>Mulai Belajar</span>
      </button>
    </main>
  );
}
