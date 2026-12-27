interface KingCrownIconProps {
  className?: string;
  animated?: boolean;
}

export function KingCrownIcon({ className = "h-12 w-12", animated = true }: KingCrownIconProps) {
  return (
    <span className={`relative inline-flex items-center justify-center ${className}`}>
      {animated && (
        <span
          aria-hidden="true"
          className="animate-crown-glow pointer-events-none absolute -inset-2 rounded-full bg-gradient-to-tr from-crimson-500/35 via-gold-400/30 to-crimson-400/20 blur-xl"
        />
      )}

      <svg
        viewBox="0 0 80 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Royal crown emblem"
        className={`relative z-10 h-full w-full drop-shadow-[0_4px_18px_rgba(251,191,36,0.45)] ${
          animated ? "animate-crown-float" : ""
        }`}
      >
        <defs>
          <linearGradient id="crownGoldBody" x1="12" y1="12" x2="68" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="28%" stopColor="#FBBF24" />
            <stop offset="68%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#92400E" />
          </linearGradient>
          <linearGradient id="crownGoldEdge" x1="40" y1="8" x2="40" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFBEB" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
          <linearGradient id="crownRuby" x1="40" y1="30" x2="40" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDA4AF" />
            <stop offset="45%" stopColor="#F43F5E" />
            <stop offset="100%" stopColor="#9F1239" />
          </linearGradient>
          <linearGradient id="crownBand" x1="14" y1="48" x2="66" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#B45309" />
            <stop offset="50%" stopColor="#FCD34D" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>
          <clipPath id="crownClip">
            <path d="M13 46L8 21L26 32L40 12L54 32L72 21L67 46H13Z" />
          </clipPath>
        </defs>

        {/* Floating ambient sparkle particles */}
        {animated && (
          <>
            <circle cx="15" cy="11" r="1.7" fill="#FDE68A" className="animate-sparkle-1" />
            <circle cx="66" cy="10" r="1.5" fill="#FDA4AF" className="animate-sparkle-2" />
            <circle cx="40" cy="4" r="1.4" fill="#FEF08A" className="animate-sparkle-3" />
          </>
        )}

        {/* Outer metallic crown silhouette */}
        <path
          d="M13 46L8 21L26 32L40 12L54 32L72 21L67 46H13Z"
          fill="url(#crownGoldBody)"
          stroke="url(#crownGoldEdge)"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />

        {/* Subtle inner ridge lines */}
        <path
          d="M26 32L29 46M54 32L51 46M40 12V28"
          stroke="#FFFBEB"
          strokeOpacity="0.38"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* Specular shine sweep clipped to crown body */}
        {animated && (
          <g clipPath="url(#crownClip)">
            <rect
              x="0"
              y="8"
              width="22"
              height="44"
              fill="#FFFFFF"
              fillOpacity="0.34"
              className="animate-sheen"
            />
          </g>
        )}

        {/* Base crown band */}
        <rect
          x="13"
          y="46"
          width="54"
          height="7.5"
          rx="3.75"
          fill="url(#crownBand)"
          stroke="#FEF08A"
          strokeOpacity="0.7"
          strokeWidth="1.1"
        />

        {/* Band inset rivets/gems */}
        <circle cx="24" cy="49.75" r="1.7" fill="#0F172A" stroke="#FDE68A" strokeWidth="0.9" />
        <circle cx="40" cy="49.75" r="2.1" fill="#F43F5E" stroke="#FFF1F2" strokeWidth="0.9" />
        <circle cx="56" cy="49.75" r="1.7" fill="#0F172A" stroke="#FDE68A" strokeWidth="0.9" />

        {/* Center faceted ruby emblem */}
        <path
          d="M40 29L46.5 36.5L40 43.5L33.5 36.5L40 29Z"
          fill="url(#crownRuby)"
          stroke="#FFE4E6"
          strokeOpacity="0.9"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path
          d="M40 31.5L43 35.5L40 37L37 35.5L40 31.5Z"
          fill="#FFF1F2"
          fillOpacity="0.55"
        />

        {/* Side diamond inlays */}
        <path d="M21 37L24 40L21 43L18 40L21 37Z" fill="#34D399" stroke="#ECFDF5" strokeWidth="0.8" />
        <path d="M59 37L62 40L59 43L56 40L59 37Z" fill="#34D399" stroke="#ECFDF5" strokeWidth="0.8" />

        {/* Crown tip pearls/finials */}
        <circle cx="8" cy="19.5" r="3.4" fill="url(#crownGoldEdge)" stroke="#78350F" strokeWidth="0.8" />
        <circle cx="7" cy="18.3" r="1" fill="#FFFFFF" fillOpacity="0.85" />

        <circle cx="40" cy="10.5" r="4.2" fill="url(#crownGoldEdge)" stroke="#78350F" strokeWidth="0.9" />
        <circle cx="38.7" cy="9.2" r="1.25" fill="#FFFFFF" fillOpacity="0.9" />

        <circle cx="72" cy="19.5" r="3.4" fill="url(#crownGoldEdge)" stroke="#78350F" strokeWidth="0.8" />
        <circle cx="71" cy="18.3" r="1" fill="#FFFFFF" fillOpacity="0.85" />
      </svg>
    </span>
  );
}
