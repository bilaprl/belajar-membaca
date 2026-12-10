"use client";

import { useState, useEffect } from "react";
import { playSoundEffect } from "../utils/audioHelper";

export default function NavbarControls({
  showBack,
  showNext,
  onHome,
  onBack,
  onNext,
  nextLabel = "Lanjut",
}) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", handleFsChange);
    return () =>
      document.removeEventListener("fullscreenchange", handleFsChange);
  }, []);

  const toggleFullscreen = async () => {
    playSoundEffect("pop");
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Abaikan jika browser membatasi mode fullscreen
    }
  };

  return (
    <>
      {/* Sudut Kiri Atas: Tombol Beranda */}
      <div className="fixed top-4 left-4 z-40">
        <button
          onClick={() => {
            playSoundEffect("pop");
            onHome();
          }}
          title="Kembali ke Beranda"
          className="btn-3d flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-lg font-bold text-slate-700 border-2 border-slate-200 shadow-[0_5px_0_0_#cbd5e1] hover:bg-amber-100 cursor-pointer"
        >
          <span className="text-2xl">🏠</span>
          <span className="hidden sm:inline">Beranda</span>
        </button>
      </div>

      {/* Sudut Kanan Atas: Tombol Layar Penuh (Proyektor Kelas) */}
      <div className="fixed top-4 right-4 z-40">
        <button
          onClick={toggleFullscreen}
          title="Layar Penuh untuk Proyektor"
          className="btn-3d flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-lg font-bold text-slate-700 border-2 border-slate-200 shadow-[0_5px_0_0_#cbd5e1] hover:bg-sky-100 cursor-pointer"
        >
          <span className="text-2xl">{isFullscreen ? "🗗" : "⛶"}</span>
          <span className="hidden md:inline">
            {isFullscreen ? "Keluar Layar Penuh" : "Layar Penuh"}
          </span>
        </button>
      </div>

      {/* Sudut Bawah Kiri & Kanan: Sebelumnya & Lanjut */}
      {showBack && (
        <div className="fixed bottom-5 left-5 z-40">
          <button
            onClick={() => {
              playSoundEffect("pop");
              onBack();
            }}
            className="btn-3d flex items-center gap-2 rounded-2xl bg-amber-400 px-6 py-4 text-xl font-bold text-slate-900 border-2 border-amber-600 shadow-[0_6px_0_0_#d97706] hover:bg-amber-300 cursor-pointer"
          >
            <span className="text-2xl">⬅️</span>
            <span>Sebelumnya</span>
          </button>
        </div>
      )}

      {showNext && (
        <div className="fixed bottom-5 right-5 z-40">
          <button
            onClick={() => {
              playSoundEffect("pop");
              onNext();
            }}
            className="btn-3d flex items-center gap-2 rounded-2xl bg-emerald-500 px-7 py-4 text-xl font-bold text-white border-2 border-emerald-700 shadow-[0_6px_0_0_#047857] hover:bg-emerald-400 cursor-pointer"
          >
            <span>{nextLabel}</span>
            <span className="text-2xl">➡️</span>
          </button>
        </div>
      )}
    </>
  );
}
