"use client";

export default function StoryIllustration({ scene }) {
  // LEVEL 2 - HALAMAN 1:
  // "Pagi hari udara di kaki gunung terasa sangat tenang."
  // "Banyak burung berkicau riang di dekat kandang kambing."
  if (scene === "l2_mountain" || scene === "mountainAnimals") {
    return (
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full rounded-3xl bg-gradient-to-b from-sky-200 via-sky-100 to-emerald-100"
      >
        {/* Matahari Pagi & Awan Tenang */}
        <circle cx="330" cy="56" r="28" fill="#FACC15" />
        <circle cx="330" cy="56" r="38" fill="#FEF08A" opacity="0.45" />
        <ellipse cx="82" cy="52" rx="34" ry="14" fill="#FFFFFF" opacity="0.9" />
        <ellipse
          cx="108"
          cy="48"
          rx="26"
          ry="12"
          fill="#FFFFFF"
          opacity="0.9"
        />

        {/* Gunung Kembar di Latar Belakang */}
        <path d="M-10 215 L115 68 L240 215 Z" fill="#15803D" />
        <path
          d="M90 98 L115 68 L140 98 L126 92 L115 102 L104 92 Z"
          fill="#DCFCE7"
        />
        <path d="M155 215 L275 84 L410 215 Z" fill="#16A34A" />

        {/* Padang Rumput Hijau */}
        <path d="M0 205 Q200 185 400 205 L400 300 L0 300 Z" fill="#4ADE80" />
        <path d="M0 235 Q200 220 400 235 L400 300 L0 300 Z" fill="#22C55E" />

        {/* Kandang Kambing Kayu */}
        <rect x="38" y="158" width="108" height="72" rx="4" fill="#B45309" />
        <rect x="48" y="168" width="88" height="62" fill="#78350F" />
        <path
          d="M26 162 L92 122 L158 162 Z"
          fill="#D97706"
          stroke="#92400E"
          strokeWidth="3"
        />
        {/* Pagar Kandang */}
        <rect x="146" y="196" width="118" height="6" fill="#92400E" />
        <rect x="146" y="214" width="118" height="6" fill="#92400E" />
        <rect x="175" y="186" width="8" height="44" fill="#78350F" />
        <rect x="215" y="186" width="8" height="44" fill="#78350F" />
        <rect x="255" y="186" width="8" height="44" fill="#78350F" />

        {/* Kambing Lucu di Dekat Kandang */}
        <g transform="translate(178, 182)">
          <ellipse
            cx="26"
            cy="30"
            rx="22"
            ry="15"
            fill="#F8FAFC"
            stroke="#CBD5E1"
            strokeWidth="2"
          />
          <rect x="12" y="40" width="5" height="16" rx="2" fill="#64748B" />
          <rect x="22" y="40" width="5" height="16" rx="2" fill="#64748B" />
          <rect x="34" y="40" width="5" height="16" rx="2" fill="#64748B" />
          <circle
            cx="46"
            cy="20"
            r="12"
            fill="#F8FAFC"
            stroke="#CBD5E1"
            strokeWidth="2"
          />
          <path
            d="M42 9 L39 2 M50 9 L53 2"
            stroke="#92400E"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="49" cy="18" r="2" fill="#1E293B" />
          <path d="M44 28 L47 34 L50 28" fill="#CBD5E1" />
        </g>

        {/* Burung-Burung Berkicau Riang */}
        <g transform="translate(215, 86)">
          <ellipse cx="14" cy="12" rx="12" ry="9" fill="#38BDF8" />
          <circle cx="23" cy="9" r="7" fill="#38BDF8" />
          <path d="M29 9 L35 11 L29 13 Z" fill="#F59E0B" />
          <path d="M6 10 Q14 0 20 10" fill="#0284C7" />
          <circle cx="24" cy="8" r="1.5" fill="#0F172A" />
          <text x="36" y="8" fontSize="14" fill="#0369A1">
            ♪
          </text>
        </g>
        <g transform="translate(275, 112)">
          <ellipse cx="14" cy="12" rx="11" ry="8" fill="#F43F5E" />
          <circle cx="6" cy="9" r="6.5" fill="#F43F5E" />
          <path d="M0 9 L-6 11 L0 13 Z" fill="#FACC15" />
          <circle cx="5" cy="8" r="1.5" fill="#0F172A" />
          <text x="-16" y="6" fontSize="14" fill="#BE123C">
            ♫
          </text>
        </g>
      </svg>
    );
  }

  // LEVEL 2 - HALAMAN 2:
  // "Seekor kucing lucu bermain di halaman yang panjang."
  // "Ibu membawa buah pisang manis dengan penuh rasa sayang."
  if (scene === "l2_garden_cat" || scene === "morningGarden") {
    return (
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full rounded-3xl bg-gradient-to-b from-sky-200 to-emerald-100"
      >
        <circle cx="62" cy="54" r="26" fill="#FACC15" />
        {/* Halaman Rumah Luas & Pagar Panjang */}
        <path d="M0 190 L400 190 L400 300 L0 300 Z" fill="#4ADE80" />
        <path d="M0 245 Q200 230 400 245 L400 300 L0 300 Z" fill="#22C55E" />

        {/* Pagar Putih Memanjang di Belakang */}
        <rect x="0" y="168" width="400" height="6" fill="#FFFFFF" />
        <rect x="0" y="182" width="400" height="6" fill="#FFFFFF" />
        {[20, 60, 100, 140, 180, 220, 260, 300, 340, 380].map((x) => (
          <rect
            key={x}
            x={x}
            y="154"
            width="10"
            height="42"
            rx="3"
            fill="#FFFFFF"
          />
        ))}

        {/* Kucing Oranye Lucu Bermain Bola di Halaman */}
        <g transform="translate(82, 200)">
          <path
            d="M8 38 Q-6 24 2 14"
            stroke="#F97316"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          />
          <ellipse cx="26" cy="34" rx="18" ry="14" fill="#FB923C" />
          <circle cx="40" cy="20" r="14" fill="#FB923C" />
          <path d="M30 10 L32 0 L39 8 Z" fill="#EA580C" />
          <path d="M43 8 L50 0 L51 10 Z" fill="#EA580C" />
          <circle cx="36" cy="18" r="2" fill="#1E293B" />
          <circle cx="45" cy="18" r="2" fill="#1E293B" />
          <circle cx="40.5" cy="22" r="2" fill="#F43F5E" />
          <path
            d="M37 25 Q40.5 28 44 25"
            stroke="#1E293B"
            strokeWidth="1.5"
            fill="none"
          />
          {/* Bola Mainan Kucing */}
          <circle
            cx="68"
            cy="42"
            r="10"
            fill="#38BDF8"
            stroke="#0284C7"
            strokeWidth="2"
          />
        </g>

        {/* Ibu Membawa Sesisir Pisang Kuning Manis */}
        <g transform="translate(245, 118)">
          {/* Badan Ibu */}
          <path d="M22 58 L58 58 L68 128 L12 128 Z" fill="#EC4899" />
          {/* Kepala & Kerudung */}
          <circle cx="40" cy="34" r="20" fill="#F472B6" />
          <circle cx="40" cy="36" r="14" fill="#FDE68A" />
          <circle cx="35" cy="34" r="2" fill="#1E293B" />
          <circle cx="45" cy="34" r="2" fill="#1E293B" />
          <path
            d="M35 41 Q40 46 45 41"
            stroke="#9F1239"
            strokeWidth="2"
            fill="none"
          />
          {/* Nampan & Buah Pisang */}
          <ellipse cx="14" cy="76" rx="26" ry="6" fill="#CBD5E1" />
          <path
            d="M0 72 Q12 56 26 70 Q14 66 0 72 Z"
            fill="#FACC15"
            stroke="#CA8A04"
            strokeWidth="1.5"
          />
          <path
            d="M4 68 Q16 52 30 66 Q18 62 4 68 Z"
            fill="#FDE047"
            stroke="#CA8A04"
            strokeWidth="1.5"
          />
          {/* Simbol Hati Sayang */}
          <text x="-14" y="42" fontSize="22">
            ❤️
          </text>
        </g>
      </svg>
    );
  }

  // LEVEL 2 - HALAMAN 3:
  // "Paman datang jauh dari Bandung menuju kota Malang."
  // "Sebelum pulang, paman mampir ke rumah di Pondok Gading."
  if (scene === "l2_paman_trip") {
    return (
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full rounded-3xl bg-gradient-to-b from-sky-200 via-amber-50 to-emerald-100"
      >
        <circle cx="335" cy="52" r="26" fill="#FACC15" />
        <path d="M0 205 Q200 185 400 205 L400 300 L0 300 Z" fill="#4ADE80" />
        {/* Jalan Raya Desa */}
        <path d="M0 242 L400 242 L400 286 L0 286 Z" fill="#64748B" />
        <line
          x1="15"
          y1="264"
          x2="385"
          y2="264"
          stroke="#FACC15"
          strokeWidth="4"
          strokeDasharray="18 14"
        />

        {/* Papan Rute Bandung -> Malang */}
        <rect
          x="26"
          y="138"
          width="118"
          height="38"
          rx="6"
          fill="#0284C7"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        <text
          x="85"
          y="155"
          textAnchor="middle"
          fontSize="11"
          fontWeight="bold"
          fill="#FFFFFF"
        >
          BANDUNG ➔ MALANG
        </text>
        <text
          x="85"
          y="169"
          textAnchor="middle"
          fontSize="10"
          fontWeight="bold"
          fill="#FDE047"
        >
          Desa Pondok Gading
        </text>
        <rect x="81" y="176" width="8" height="42" fill="#475569" />

        {/* Rumah di Pondok Gading */}
        <rect
          x="235"
          y="128"
          width="112"
          height="78"
          rx="6"
          fill="#FEF3C7"
          stroke="#D97706"
          strokeWidth="3"
        />
        <path d="M222 132 L291 84 L360 132 Z" fill="#EA580C" />
        <rect x="278" y="162" width="26" height="44" rx="3" fill="#78350F" />
        <rect x="262" y="114" width="58" height="16" rx="4" fill="#FFFFFF" />
        <text
          x="291"
          y="125"
          textAnchor="middle"
          fontSize="9"
          fontWeight="bold"
          fill="#9A3412"
        >
          PONDOK GADING
        </text>

        {/* Mobil Paman Datang */}
        <g transform="translate(88, 206)">
          <rect x="10" y="14" width="76" height="24" rx="8" fill="#3B82F6" />
          <path d="M22 14 L32 2 L64 2 L74 14 Z" fill="#60A5FA" />
          <rect x="34" y="5" width="14" height="8" rx="2" fill="#E0F2FE" />
          <rect x="52" y="5" width="14" height="8" rx="2" fill="#E0F2FE" />
          <circle cx="26" cy="38" r="9" fill="#1E293B" />
          <circle cx="26" cy="38" r="4" fill="#CBD5E1" />
          <circle cx="70" cy="38" r="9" fill="#1E293B" />
          <circle cx="70" cy="38" r="4" fill="#CBD5E1" />
        </g>

        {/* Paman Melambai */}
        <g transform="translate(192, 162)">
          <rect x="8" y="24" width="20" height="32" rx="6" fill="#10B981" />
          <circle cx="18" cy="14" r="10" fill="#FDE68A" />
          <path d="M8 10 Q18 2 28 10 Z" fill="#1E293B" />
          <line
            x1="8"
            y1="28"
            x2="-2"
            y2="14"
            stroke="#10B981"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </g>
      </svg>
    );
  }

  // LEVEL 3 - HALAMAN 1:
  // "Hari Minggu, Rina datang dari Bandung ke Malang."
  // "Ia mengunjungi rumah Kakek Gading di desa Pondok Gading."
  if (scene === "l3_rina_arrive" || scene === "pondokGading") {
    return (
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full rounded-3xl bg-gradient-to-b from-sky-200 via-amber-50 to-emerald-100"
      >
        <circle cx="64" cy="54" r="28" fill="#FACC15" />
        <path d="M0 205 Q200 185 400 205 L400 300 L0 300 Z" fill="#4ADE80" />

        {/* Gapura Desa Pondok Gading */}
        <rect x="28" y="118" width="12" height="96" fill="#92400E" />
        <rect x="148" y="118" width="12" height="96" fill="#92400E" />
        <rect
          x="20"
          y="102"
          width="148"
          height="28"
          rx="6"
          fill="#0284C7"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        <text
          x="94"
          y="120"
          textAnchor="middle"
          fontSize="12"
          fontWeight="bold"
          fill="#FFFFFF"
        >
          PONDOK GADING
        </text>

        {/* Rumah Kakek Gading */}
        <rect
          x="242"
          y="124"
          width="124"
          height="84"
          rx="8"
          fill="#FEF3C7"
          stroke="#D97706"
          strokeWidth="3"
        />
        <path d="M228 128 L304 76 L380 128 Z" fill="#DC2626" />
        <rect x="290" y="160" width="28" height="48" rx="4" fill="#78350F" />

        {/* Rina (Anak SD) Baru Datang Membawa Ransel */}
        <g transform="translate(88, 174)">
          <rect x="2" y="26" width="10" height="22" rx="4" fill="#F43F5E" />
          <path d="M8 26 L28 26 L32 56 L4 56 Z" fill="#38BDF8" />
          <circle cx="18" cy="14" r="12" fill="#FDE68A" />
          <path d="M6 12 Q18 0 30 12" fill="#1E293B" />
          <circle cx="14" cy="14" r="1.8" fill="#1E293B" />
          <circle cx="22" cy="14" r="1.8" fill="#1E293B" />
          <path
            d="M14 19 Q18 23 22 19"
            stroke="#9F1239"
            strokeWidth="1.8"
            fill="none"
          />
          <line
            x1="28"
            y1="30"
            x2="40"
            y2="20"
            stroke="#38BDF8"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </g>

        {/* Kakek Gading Menyambut di Depan Rumah */}
        <g transform="translate(182, 158)">
          <rect x="8" y="28" width="28" height="42" rx="8" fill="#A16207" />
          <circle cx="22" cy="16" r="13" fill="#FDE68A" />
          <rect x="10" y="2" width="24" height="7" rx="3" fill="#1E293B" />
          <circle
            cx="17"
            cy="16"
            r="3.5"
            stroke="#1E293B"
            strokeWidth="1.5"
            fill="none"
          />
          <circle
            cx="27"
            cy="16"
            r="3.5"
            stroke="#1E293B"
            strokeWidth="1.5"
            fill="none"
          />
          <path
            d="M17 23 Q22 27 27 23"
            stroke="#78350F"
            strokeWidth="1.8"
            fill="none"
          />
          <line
            x1="8"
            y1="34"
            x2="-4"
            y2="24"
            stroke="#A16207"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </g>
      </svg>
    );
  }

  // LEVEL 3 - HALAMAN 2:
  // "Rumah kakek dekat gunung dengan suasana yang tenang."
  // "Di sana ada kucing, burung, dan kandang kambing yang bersih."
  if (scene === "l3_kakek_yard") {
    return (
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full rounded-3xl bg-gradient-to-b from-sky-200 to-emerald-100"
      >
        {/* Gunung Dekat Rumah Kakek */}
        <path d="M30 205 L180 55 L330 205 Z" fill="#15803D" />
        <path d="M195 205 L310 82 L420 205 Z" fill="#16A34A" />
        <path d="M0 200 Q200 182 400 200 L400 300 L0 300 Z" fill="#4ADE80" />

        {/* Kandang Kambing Bersih */}
        <rect x="26" y="148" width="112" height="74" rx="4" fill="#D97706" />
        <rect x="36" y="160" width="92" height="62" fill="#FEF3C7" />
        <path d="M16 152 L82 112 L148 152 Z" fill="#B45309" />
        {/* Kambing di Dalam Kandang Bersih */}
        <circle
          cx="82"
          cy="186"
          r="14"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="2"
        />
        <ellipse
          cx="76"
          cy="204"
          rx="20"
          ry="12"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="2"
        />
        <circle cx="86" cy="184" r="2" fill="#1E293B" />
        {/* Jeruji Kandang */}
        <line
          x1="56"
          y1="160"
          x2="56"
          y2="222"
          stroke="#92400E"
          strokeWidth="4"
        />
        <line
          x1="82"
          y1="160"
          x2="82"
          y2="222"
          stroke="#92400E"
          strokeWidth="4"
        />
        <line
          x1="108"
          y1="160"
          x2="108"
          y2="222"
          stroke="#92400E"
          strokeWidth="4"
        />

        {/* Kucing Manis Duduk Tenang di Rumput */}
        <g transform="translate(185, 204)">
          <ellipse cx="20" cy="30" rx="15" ry="13" fill="#FB923C" />
          <circle cx="20" cy="14" r="12" fill="#FB923C" />
          <path d="M10 6 L12 -3 L18 5 Z" fill="#EA580C" />
          <path d="M22 5 L28 -3 L30 6 Z" fill="#EA580C" />
          <circle cx="16" cy="13" r="1.8" fill="#1E293B" />
          <circle cx="24" cy="13" r="1.8" fill="#1E293B" />
          <path
            d="M34 34 Q46 24 42 14"
            stroke="#F97316"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
        </g>

        {/* Pohon Rindang & Burung */}
        <rect x="318" y="135" width="18" height="85" fill="#78350F" />
        <circle cx="327" cy="118" r="44" fill="#22C55E" />
        <g transform="translate(268, 92)">
          <ellipse cx="12" cy="10" rx="10" ry="7" fill="#38BDF8" />
          <circle cx="20" cy="8" r="6" fill="#38BDF8" />
          <path d="M26 8 L31 10 L26 12 Z" fill="#FACC15" />
          <text x="32" y="8" fontSize="14" fill="#0369A1">
            ♪
          </text>
        </g>
      </svg>
    );
  }

  // LEVEL 3 - HALAMAN 3:
  // "Kakek bercerita tentang kebun pisang di jalan yang panjang."
  // "Sebelum pulang, kakek memeluk Rina dengan penuh sayang."
  return (
    <svg
      viewBox="0 0 400 300"
      className="w-full h-full rounded-3xl bg-gradient-to-b from-sky-200 via-amber-50 to-emerald-100"
    >
      <circle cx="332" cy="54" r="26" fill="#FACC15" />
      <path d="M0 195 Q200 175 400 195 L400 300 L0 300 Z" fill="#4ADE80" />

      {/* Jalan Setapak Panjang */}
      <path
        d="M125 300 Q175 235 195 190 L215 190 Q215 235 275 300 Z"
        fill="#FDE68A"
      />

      {/* Pohon Pisang & Tandan Pisang di Kiri-Kanan Jalan */}
      <g transform="translate(34, 102)">
        <rect x="26" y="42" width="12" height="84" fill="#65A30D" />
        <ellipse
          cx="14"
          cy="40"
          rx="24"
          ry="8"
          transform="rotate(-20 14 40)"
          fill="#22C55E"
        />
        <ellipse
          cx="50"
          cy="40"
          rx="24"
          ry="8"
          transform="rotate(20 50 40)"
          fill="#22C55E"
        />
        <ellipse cx="32" cy="28" rx="8" ry="22" fill="#16A34A" />
        {/* Tandan Pisang Kuning */}
        <ellipse
          cx="42"
          cy="58"
          rx="9"
          ry="14"
          fill="#FACC15"
          stroke="#CA8A04"
          strokeWidth="1.5"
        />
      </g>

      <g transform="translate(302, 108)">
        <rect x="26" y="42" width="12" height="82" fill="#65A30D" />
        <ellipse
          cx="14"
          cy="40"
          rx="24"
          ry="8"
          transform="rotate(-20 14 40)"
          fill="#22C55E"
        />
        <ellipse
          cx="50"
          cy="40"
          rx="24"
          ry="8"
          transform="rotate(20 50 40)"
          fill="#22C55E"
        />
        <ellipse
          cx="22"
          cy="58"
          rx="9"
          ry="14"
          fill="#FACC15"
          stroke="#CA8A04"
          strokeWidth="1.5"
        />
      </g>

      {/* Kakek Memeluk Rina dengan Penuh Sayang */}
      <g transform="translate(158, 166)">
        {/* Kakek */}
        <rect x="6" y="28" width="28" height="48" rx="8" fill="#A16207" />
        <circle cx="20" cy="15" r="13" fill="#FDE68A" />
        <rect x="8" y="1" width="24" height="7" rx="3" fill="#1E293B" />
        <path
          d="M16 21 Q20 25 24 21"
          stroke="#78350F"
          strokeWidth="1.8"
          fill="none"
        />

        {/* Rina Dipeluk Hangat */}
        <path d="M36 38 L56 38 L60 76 L32 76 Z" fill="#38BDF8" />
        <circle cx="46" cy="26" r="11" fill="#FDE68A" />
        <path d="M35 24 Q46 13 57 24" fill="#1E293B" />
        <path
          d="M42 30 Q46 34 50 30"
          stroke="#9F1239"
          strokeWidth="1.8"
          fill="none"
        />

        {/* Lengan Pelukan Kakek */}
        <path
          d="M24 38 Q42 44 54 46"
          stroke="#A16207"
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
        />

        {/* Simbol Hati Kasih Sayang */}
        <text x="24" y="-6" fontSize="26">
          ❤️
        </text>
      </g>
    </svg>
  );
}
