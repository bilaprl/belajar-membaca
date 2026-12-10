"use client";

import { useState } from "react";
import NavbarControls from "../components/NavbarControls";
import LandingView from "../components/LandingView";
import LevelSelectView from "../components/LevelSelectView";
import SyllableBoard from "../components/SyllableBoard";
import StorybookView from "../components/StorybookView";
import QuizView from "../components/QuizView";
import RewardModal from "../components/RewardModal";
import { LEVELS, LEVEL2_PAGES, LEVEL3_STORY_PAGES } from "../data/learningData";
import { stopSpeech } from "../utils/audioHelper";

export default function HomePage() {
  // screen: 'landing' | 'levels' | 'level1' | 'level2' | 'level3' | 'quiz3'
  const [screen, setScreen] = useState("landing");
  const [completedLevels, setCompletedLevels] = useState([]);
  const [rewardTitle, setRewardTitle] = useState(null);

  const navigateTo = (target) => {
    stopSpeech();
    setScreen(target);
  };

  const handleFinishLevel = (levelId) => {
    setCompletedLevels((prev) =>
      prev.includes(levelId) ? prev : [...prev, levelId],
    );
    const found = LEVELS.find((l) => l.id === levelId);
    setRewardTitle(
      found ? `${found.badge}: ${found.title}` : "Belajar Membaca",
    );
  };

  // Logika tombol Sebelumnya & Lanjut di sudut layar
  const getNavConfig = () => {
    switch (screen) {
      case "levels":
        return {
          showBack: true,
          onBack: () => navigateTo("landing"),
          showNext: false,
        };
      case "level1":
        return {
          showBack: true,
          onBack: () => navigateTo("levels"),
          showNext: true,
          nextLabel: "Ke Level 2",
          onNext: () => navigateTo("level2"),
        };
      case "level2":
        return {
          showBack: true,
          onBack: () => navigateTo("levels"),
          showNext: true,
          nextLabel: "Ke Level 3",
          onNext: () => navigateTo("level3"),
        };
      case "level3":
        return {
          showBack: true,
          onBack: () => navigateTo("levels"),
          showNext: true,
          nextLabel: "Mulai Kuis",
          onNext: () => navigateTo("quiz3"),
        };
      case "quiz3":
        return {
          showBack: true,
          onBack: () => navigateTo("level3"),
          showNext: false,
        };
      default:
        return { showBack: false, showNext: false };
    }
  };

  const navConfig = getNavConfig();

  return (
    <div className="relative min-h-screen">
      {/* Navigasi Minimalis Sudut Layar + Tombol Fullscreen Proyektor */}
      {screen !== "landing" && (
        <NavbarControls
          showBack={navConfig.showBack}
          showNext={navConfig.showNext}
          nextLabel={navConfig.nextLabel}
          onHome={() => navigateTo("landing")}
          onBack={navConfig.onBack}
          onNext={navConfig.onNext}
        />
      )}

      {/* Tampilan Aktif */}
      {screen === "landing" && (
        <LandingView onStart={() => navigateTo("levels")} />
      )}

      {screen === "levels" && (
        <LevelSelectView
          completedLevels={completedLevels}
          onSelectLevel={(lvlId) => navigateTo(lvlId)}
        />
      )}

      {screen === "level1" && (
        <SyllableBoard onCompleteLevel={() => handleFinishLevel("level1")} />
      )}

      {screen === "level2" && (
        <StorybookView
          levelBadge="Level 2 • Kalimat Sederhana"
          pages={LEVEL2_PAGES}
          finishButtonText="Selesai Level 2"
          onFinishBook={() => handleFinishLevel("level2")}
        />
      )}

      {screen === "level3" && (
        <StorybookView
          levelBadge="Level 3 • Cerita Pendek"
          pages={LEVEL3_STORY_PAGES}
          finishButtonText="Mainkan Kuis Cerita"
          onFinishBook={() => navigateTo("quiz3")}
        />
      )}

      {screen === "quiz3" && (
        <QuizView onCompleteQuiz={() => handleFinishLevel("level3")} />
      )}

      {/* Pop-Up Reward Bintang & Konfeti */}
      {rewardTitle && (
        <RewardModal
          levelTitle={rewardTitle}
          onBackToLevels={() => {
            setRewardTitle(null);
            navigateTo("levels");
          }}
        />
      )}
    </div>
  );
}
