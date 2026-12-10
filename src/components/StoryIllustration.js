"use client";

export default function StoryIllustration({ scene }) {
  if (scene === "morningGarden") {
    return (
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full rounded-3xl bg-sky-200"
      >
        {/* Matahari Pagi */}
        <circle cx="320" cy="68" r="38" fill="#FACC15" />
        <circle cx="320" cy="68" r="48" fill="#FEF08A" opacity="0.45" />
        {/* Awan */}
        <ellipse cx="105" cy="65" rx="42" ry="20" fill="#FFFFFF" />
        <ellipse cx="135" cy="60" rx="32" ry="18" fill="#FFFFFF" />
        {/* Bukit & Halaman */}
        <path d="M0 210 Q200 170 400 210 L400 300 L0 300 Z" fill="#4ADE80" />
        {/* Rumah Kecil */}
        <rect x="45" y="135" width="95" height="80" rx="8" fill="#FDE68A" />
        <path d="M35 140 L92 92 L150 140 Z" fill="#F87171" />
        <rect x="80" y="170" width="26" height="45" rx="4" fill="#92400E" />
        {/* Bunga & Penyiram */}
        <circle cx="235" cy="220" r="14" fill="#FB7185" />
        <circle cx="235" cy="220" r="6" fill="#FACC15" />
        <rect x="233" y="234" width="4" height="28" fill="#15803D" />
        <circle cx="290" cy="225" r="14" fill="#C084FC" />
        <circle cx="290" cy="225" r="6" fill="#FACC15" />
        <rect x="288" y="239" width="4" height="25" fill="#15803D" />
        <text x="195" y="185" fontSize="48">
          🚿
        </text>
      </svg>
    );
  }

  if (scene === "butterflyFlower") {
    return (
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full rounded-3xl bg-gradient-to-b from-sky-200 to-emerald-100"
      >
        <path d="M0 220 Q200 190 400 220 L400 300 L0 300 Z" fill="#34D399" />
        {/* Bunga Melati Besar */}
        <rect x="196" y="150" width="8" height="90" fill="#16A34A" />
        <ellipse
          cx="176"
          cy="195"
          rx="20"
          ry="10"
          transform="rotate(-25 176 195)"
          fill="#22C55E"
        />
        <circle cx="200" cy="122" r="22" fill="#FFFFFF" />
        <circle cx="178" cy="142" r="22" fill="#FFFFFF" />
        <circle cx="222" cy="142" r="22" fill="#FFFFFF" />
        <circle cx="186" cy="164" r="22" fill="#FFFFFF" />
        <circle cx="214" cy="164" r="22" fill="#FFFFFF" />
        <circle cx="200" cy="146" r="16" fill="#FACC15" />
        {/* Kupu-Kupu Cantik */}
        <text x="225" y="105" fontSize="68">
          🦋
        </text>
        <text x="85" y="95" fontSize="34">
          ✨
        </text>
      </svg>
    );
  }

  if (scene === "forestMeet") {
    return (
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full rounded-3xl bg-gradient-to-b from-amber-100 to-emerald-200"
      >
        <path d="M0 220 Q200 195 400 220 L400 300 L0 300 Z" fill="#22C55E" />
        {/* Pohon Hutan */}
        <rect x="52" y="110" width="24" height="120" fill="#92400E" />
        <circle cx="64" cy="95" r="52" fill="#15803D" />
        <rect x="325" y="120" width="22" height="110" fill="#92400E" />
        <circle cx="336" cy="105" r="46" fill="#16A34A" />
        {/* Kiki & Tupi */}
        <text x="115" y="210" fontSize="76">
          🐰
        </text>
        <text x="215" y="212" fontSize="72">
          🐿️
        </text>
        <text x="175" y="135" fontSize="36">
          💬
        </text>
      </svg>
    );
  }

  if (scene === "sharingJoy") {
    return (
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full rounded-3xl bg-gradient-to-b from-sky-200 to-amber-100"
      >
        <path d="M0 225 Q200 200 400 225 L400 300 L0 300 Z" fill="#4ADE80" />
        {/* Pohon Rindang Besar */}
        <rect x="182" y="95" width="36" height="135" fill="#78350F" />
        <circle cx="200" cy="75" r="78" fill="#16A34A" />
        <circle cx="145" cy="95" r="55" fill="#22C55E" />
        <circle cx="255" cy="95" r="55" fill="#22C55E" />
        {/* Duduk Berbagi */}
        <text x="105" y="220" fontSize="72">
          🐰
        </text>
        <text x="176" y="226" fontSize="48">
          🧺
        </text>
        <text x="225" y="220" fontSize="70">
          🐿️
        </text>
        <text x="184" y="155" fontSize="36">
          ❤️
        </text>
      </svg>
    );
  }

  // Default: rabbitCarrot
  return (
    <svg
      viewBox="0 0 400 300"
      className="w-full h-full rounded-3xl bg-gradient-to-b from-sky-200 to-emerald-100"
    >
      <circle cx="75" cy="65" r="34" fill="#FACC15" />
      <path d="M0 218 Q200 188 400 218 L400 300 L0 300 Z" fill="#4ADE80" />
      <text x="115" y="212" fontSize="86">
        🐰
      </text>
      <text x="225" y="216" fontSize="64">
        🧺
      </text>
      <text x="250" y="175" fontSize="46">
        🥕
      </text>
    </svg>
  );
}
