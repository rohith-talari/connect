export function VoxelHeroArt() {
  return (
    <svg
      viewBox="0 0 520 440"
      className="w-full max-w-lg h-auto select-none drop-shadow-[0_24px_48px_rgba(56,176,0,0.12)]"
      role="img"
      aria-label="Minecraft-style BVRIT students on floating grass block"
    >
      <defs>
        <radialGradient id="mcGlow" cx="50%" cy="55%" r="50%">
          <stop offset="0%" stopColor="#38B000" stopOpacity="0.24" />
          <stop offset="70%" stopColor="#6366F1" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#08080A" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Ambient Glow */}
      <circle cx="270" cy="240" r="210" fill="url(#mcGlow)" />

      {/* Sparkles */}
      <g fill="#FDE047">
        <rect x="428" y="108" width="6" height="6" />
        <rect x="448" y="132" width="4" height="4" />
        <rect x="415" y="84" width="5" height="5" />
        <rect x="458" y="96" width="5" height="5" />
      </g>

      {/* Floating Voxel Grass & Dirt Island */}
      <g transform="translate(85, 325)">
        {/* Top Grass Layer */}
        <polygon points="180,0 350,38 180,76 10,38" fill="#4ADE80" />
        <polygon points="180,0 350,38 180,76 10,38" fill="#22C55E" opacity="0.35" />
        {/* Left Grass Edge */}
        <polygon points="10,38 180,76 180,94 10,56" fill="#16A34A" />
        {/* Right Grass Edge */}
        <polygon points="350,38 180,76 180,94 350,56" fill="#15803D" />
        {/* Dirt Base Left */}
        <polygon points="10,56 180,94 180,115 10,77" fill="#78350F" />
        {/* Dirt Base Right */}
        <polygon points="350,56 180,94 180,115 350,77" fill="#5C280B" />
      </g>

      {/* Character 1 (Left - Cyan Hoodie Student Pointing) */}
      <g transform="translate(115, 115)">
        {/* Legs */}
        <rect x="45" y="160" width="24" height="68" fill="#1D4ED8" />
        <rect x="74" y="160" width="24" height="68" fill="#1E40AF" />
        {/* Torso */}
        <rect x="42" y="92" width="58" height="72" fill="#06B6D4" />
        <rect x="52" y="106" width="38" height="44" fill="#0891B2" />
        {/* "B" emblem */}
        <text x="64" y="136" fill="#FFFFFF" fontSize="22" fontWeight="900" fontFamily="monospace">
          B
        </text>
        {/* Pointing Left Arm */}
        <rect x="-14" y="96" width="58" height="22" fill="#0891B2" />
        <rect x="-26" y="96" width="16" height="22" fill="#FDBA74" />
        {/* Right Arm */}
        <rect x="100" y="96" width="20" height="58" fill="#0E7490" />
        {/* Head */}
        <rect x="38" y="22" width="66" height="66" fill="#FDBA74" />
        {/* Hair & Beard */}
        <rect x="38" y="22" width="66" height="18" fill="#78350F" />
        <rect x="38" y="38" width="12" height="20" fill="#78350F" />
        <rect x="46" y="68" width="50" height="20" fill="#78350F" />
        <rect x="60" y="72" width="22" height="8" fill="#FDBA74" />
        {/* Eyes */}
        <rect x="50" y="48" width="10" height="8" fill="#FFFFFF" />
        <rect x="54" y="48" width="6" height="8" fill="#15803D" />
        <rect x="78" y="48" width="10" height="8" fill="#FFFFFF" />
        <rect x="78" y="48" width="6" height="8" fill="#15803D" />
      </g>

      {/* Character 2 (Right - Student with Enchanted Book & Diamond Sword) */}
      <g transform="translate(275, 105)">
        {/* Legs */}
        <rect x="34" y="165" width="22" height="68" fill="#7C3AED" />
        <rect x="60" y="165" width="22" height="68" fill="#6D28D9" />
        {/* Torso */}
        <rect x="30" y="96" width="56" height="72" fill="#FACC15" />
        <text x="51" y="140" fill="#A855F7" fontSize="22" fontWeight="900" fontFamily="monospace">
          S
        </text>
        {/* Left Arm */}
        <rect x="10" y="100" width="20" height="58" fill="#EAB308" />
        {/* Right Arm Holding Diamond Sword */}
        <rect x="86" y="98" width="20" height="56" fill="#CA8A04" />
        <rect x="98" y="66" width="10" height="36" fill="#78350F" />
        <rect x="90" y="64" width="26" height="8" fill="#06B6D4" />
        <polygon points="103,14 114,26 114,64 92,64 92,26" fill="#22D3EE" />
        <polygon points="103,14 114,26 114,64 103,64" fill="#67E8F9" />
        {/* Head */}
        <rect x="26" y="26" width="64" height="64" fill="#D97706" />
        {/* Purple Hair + Bow */}
        <rect x="24" y="18" width="68" height="22" fill="#9333EA" />
        <rect x="24" y="38" width="12" height="30" fill="#9333EA" />
        <rect x="82" y="38" width="10" height="24" fill="#9333EA" />
        <rect x="28" y="14" width="16" height="10" fill="#60A5FA" />
        {/* Eyes */}
        <rect x="38" y="52" width="10" height="8" fill="#FFFFFF" />
        <rect x="42" y="52" width="6" height="8" fill="#1E293B" />
        <rect x="66" y="52" width="10" height="8" fill="#FFFFFF" />
        <rect x="66" y="52" width="6" height="8" fill="#1E293B" />
      </g>

      {/* Cute Blocky Companion Wolf */}
      <g transform="translate(215, 272)">
        {/* Body */}
        <rect x="18" y="34" width="38" height="38" fill="#CBD5E1" />
        <rect x="22" y="56" width="10" height="26" fill="#94A3B8" />
        <rect x="42" y="56" width="10" height="26" fill="#94A3B8" />
        {/* Red Collar */}
        <rect x="18" y="32" width="38" height="6" fill="#EF4444" />
        {/* Head */}
        <rect x="14" y="0" width="44" height="34" fill="#E2E8F0" />
        <rect x="14" y="-8" width="12" height="10" fill="#94A3B8" />
        <rect x="46" y="-8" width="12" height="10" fill="#94A3B8" />
        {/* Snout */}
        <rect x="24" y="16" width="24" height="14" fill="#CBD5E1" />
        <rect x="32" y="18" width="8" height="6" fill="#1E293B" />
        {/* Eyes */}
        <rect x="20" y="10" width="6" height="6" fill="#1E293B" />
        <rect x="46" y="10" width="6" height="6" fill="#1E293B" />
      </g>

      {/* Speech Bubble */}
      <g transform="translate(152, 232)">
        <rect x="0" y="0" width="64" height="28" rx="4" fill="#FFFFFF" />
        <polygon points="48,28 58,28 54,36" fill="#FFFFFF" />
        <text
          x="10"
          y="19"
          fill="#08080A"
          fontSize="12"
          fontWeight="800"
          fontFamily="monospace"
        >
          A+ GG!
        </text>
      </g>
    </svg>
  );
}
