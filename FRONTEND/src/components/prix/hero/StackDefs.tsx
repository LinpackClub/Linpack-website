export function StackDefs({ isDark }: { isDark: boolean }) {
  return (
    <defs>
      <filter id="violetComet" x="-80%" y="-80%" width="260%" height="260%">
        <feGaussianBlur stdDeviation="8" result="blur1" />
        <feGaussianBlur stdDeviation="3" result="blur2" />
        <feMerge>
          <feMergeNode in="blur1" />
          <feMergeNode in="blur2" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>

      <filter id="limeBloom" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="12" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>

      <radialGradient id="stackFloorShadow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor={isDark ? "#000000" : "#5c4b6e"} stopOpacity={isDark ? "0.8" : "0.28"} />
        <stop offset="65%" stopColor={isDark ? "#000000" : "#5c4b6e"} stopOpacity={isDark ? "0.35" : "0.1"} />
        <stop offset="100%" stopColor="#000000" stopOpacity="0" />
      </radialGradient>

      <linearGradient id="limeTop" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ecff75" />
        <stop offset="48%" stopColor="#d4f636" />
        <stop offset="100%" stopColor="#b8e116" />
      </linearGradient>

      <linearGradient id="limeLeft" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#c4ec1f" />
        <stop offset="100%" stopColor="#92bd09" />
      </linearGradient>
      <linearGradient id="limeRight" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#a7d213" />
        <stop offset="100%" stopColor="#7da308" />
      </linearGradient>

      <linearGradient id="limeRay" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#d9f747" stopOpacity="0.88" />
        <stop offset="60%" stopColor="#c9ef36" stopOpacity="0.32" />
        <stop offset="100%" stopColor="#b8e116" stopOpacity="0" />
      </linearGradient>

      <linearGradient id="baseTop" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={isDark ? "#2d2a3a" : "#f4f2f7"} />
        <stop offset="100%" stopColor={isDark ? "#1e1b28" : "#dcd7e5"} />
      </linearGradient>
      <linearGradient id="baseLeft" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor={isDark ? "#221f2e" : "#dcd7e5"} />
        <stop offset="100%" stopColor={isDark ? "#15131e" : "#b8b0c7"} />
      </linearGradient>
      <linearGradient id="baseRight" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor={isDark ? "#1b1825" : "#cac3d6"} />
        <stop offset="100%" stopColor={isDark ? "#110f19" : "#a89fb8"} />
      </linearGradient>

      <linearGradient id="tileTop" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={isDark ? "#2b2638" : "#ffffff"} />
        <stop offset="100%" stopColor={isDark ? "#1c1826" : "#efeaf5"} />
      </linearGradient>
    </defs>
  );
}
