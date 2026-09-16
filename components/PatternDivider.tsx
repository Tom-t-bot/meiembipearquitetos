const TILE_W = 60;
const TILE_H = 32;

export default function PatternDivider({
  color = "var(--color-terracota)",
  className = "",
}: {
  color?: string;
  className?: string;
}) {
  const id = "meiembipe-pattern-divider";

  return (
    <svg
      viewBox={`0 0 ${TILE_W * 6} ${TILE_H}`}
      preserveAspectRatio="none"
      className={`h-8 w-full ${className}`}
      aria-hidden="true"
    >
      <defs>
        <pattern
          id={id}
          x="0"
          y="0"
          width={TILE_W}
          height={TILE_H}
          patternUnits="userSpaceOnUse"
        >
          <g fill="none" stroke={color} strokeWidth="1.6">
            <rect x="9" y="0.5" width="42" height="2.2" fill={color} stroke="none" />
            <rect x="9" y="29.3" width="42" height="2.2" fill={color} stroke="none" />

            <path d="M12 3.2 L30 12 L48 3.2" />
            <path d="M12 28.8 L30 20 L48 28.8" />

            <path d="M0 9 L21 16 L0 23" />
            <path d="M60 9 L39 16 L60 23" />

            <polygon
              points="30,10.5 36,16 30,21.5 24,16"
              fill={color}
              stroke="none"
            />
            <polygon
              points="0,12.5 4,16 0,19.5 -4,16"
              fill={color}
              stroke="none"
            />
            <polygon
              points="60,12.5 64,16 60,19.5 56,16"
              fill={color}
              stroke="none"
            />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
