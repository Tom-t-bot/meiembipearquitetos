import { useId } from "react";
import {
  LATTICE_TILE_W,
  LATTICE_TILE_H,
  LatticePatternDefs,
  LatticePatternPaths,
} from "./patterns/latticePatternData";
import {
  KEY_TILE_W,
  KEY_TILE_H,
  KeyPatternDefs,
  KeyPatternPaths,
} from "./patterns/keyPatternData";

const VARIANTS = {
  // Diamond/chevron motif, pre-authored by the studio as a thin single-row
  // strip — deliberately squeezed to a slim divider width; it's designed to
  // stretch, so scaling it to fit a container isn't a fidelity problem.
  lattice: {
    tileW: LATTICE_TILE_W,
    tileH: LATTICE_TILE_H,
    thickness: 32,
    nativeScale: false,
    Defs: LatticePatternDefs,
    Paths: LatticePatternPaths,
  },
  // Greek-key / labyrinth weave, only available as a dense all-over tile in
  // the brand file — turns to illegible noise if squeezed thin, so this one
  // must render at true native scale (fixed pixel size, cropped rather than
  // stretched) instead of the lattice's stretch-to-fit behavior.
  key: {
    tileW: KEY_TILE_W,
    tileH: KEY_TILE_H,
    thickness: 202,
    nativeScale: true,
    Defs: KeyPatternDefs,
    Paths: KeyPatternPaths,
  },
} as const;

export default function PatternDivider({
  color = "var(--color-accent)",
  className = "",
  orientation = "horizontal",
  variant = "lattice",
  repeat,
}: {
  color?: string;
  className?: string;
  orientation?: "horizontal" | "vertical";
  variant?: keyof typeof VARIANTS;
  repeat?: number;
}) {
  // Unique per instance — two dividers on the same page (e.g. a light/dark
  // pair) must not share a <pattern> id, or `fill="url(#id)"` resolves to
  // whichever one the browser saw first and the other renders blank.
  // (useId() includes colons, which aren't safe inside a url(#...) ref.)
  const id = `meiembipe-pattern-divider-${useId().replace(/:/g, "")}`;

  const { tileW, tileH, thickness, nativeScale, Defs, Paths } =
    VARIANTS[variant];

  const patternDef = (
    <defs>
      <pattern
        id={id}
        x="0"
        y="0"
        width={orientation === "horizontal" ? tileW : tileH}
        height={orientation === "horizontal" ? tileH : tileW}
        patternUnits="userSpaceOnUse"
        // Transposes the tile (x,y) -> (y,x) so the same authored artwork —
        // built assuming a horizontal run — reads correctly top-to-bottom
        // instead, with no cropped/partial shapes at the seams since it's a
        // real rotation of the whole tile.
        patternTransform={
          orientation === "vertical" ? "matrix(0,1,1,0,0,0)" : undefined
        }
      >
        <Defs id={id} />
        <Paths id={id} />
      </pattern>
    </defs>
  );

  if (orientation === "vertical" && nativeScale) {
    // True 1:1 scale: the SVG's own pixel size matches its viewBox exactly
    // (no preserveAspectRatio stretching), sized tall enough to outrun any
    // realistic container height, then simply cropped by the overflow-
    // hidden wrapper — so the pattern never gets stretched or squeezed.
    const repeatCount = repeat ?? 3;
    const height = tileW * repeatCount;
    return (
      <div className={`overflow-hidden ${className}`} style={{ width: thickness }}>
        <svg
          width={thickness}
          height={height}
          viewBox={`0 0 ${thickness} ${height}`}
          style={{ color }}
          aria-hidden="true"
        >
          {patternDef}
          <rect width="100%" height="100%" fill={`url(#${id})`} />
        </svg>
      </div>
    );
  }

  const repeatCount = repeat ?? (orientation === "horizontal" ? 4 : 6);
  const viewBox =
    orientation === "horizontal"
      ? `0 0 ${tileW * repeatCount} ${tileH}`
      : `0 0 ${tileH} ${tileW * repeatCount}`;

  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio="none"
      className={
        orientation === "horizontal"
          ? `w-full ${className}`
          : `h-full ${className}`
      }
      style={{
        color,
        ...(orientation === "horizontal"
          ? { height: thickness }
          : { width: thickness }),
      }}
      aria-hidden="true"
    >
      {patternDef}
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
