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
  scale = 1,
}: {
  color?: string;
  className?: string;
  orientation?: "horizontal" | "vertical" | "area";
  variant?: keyof typeof VARIANTS;
  repeat?: number;
  /** nativeScale variants only: uniform size multiplier (no distortion,
   * since both axes scale together) — e.g. 0.6 for a thinner strip. The
   * repeat count auto-extends to keep covering the same real height. */
  scale?: number;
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
        // Always the content's own natural (un-rotated) extents. SVG clips
        // pattern content to this declared box *before* patternTransform
        // ever runs — swapping width/height here for the vertical case (to
        // "pre-account" for the rotation) was the bug: it clipped the row
        // down to a ~202-unit-wide sliver that then repeated on its own
        // short period, cutting glyph legs off mid-stroke at each seam
        // where the next repeat's fresh copy butted up against it, reading
        // as double-thickness. patternTransform alone handles the rotation.
        width={tileW}
        height={tileH}
        patternUnits="userSpaceOnUse"
        patternTransform={
          orientation === "vertical" ? "matrix(0,1,1,0,0,0)" : undefined
        }
      >
        <Defs id={id} />
        <Paths id={id} />
      </pattern>
    </defs>
  );

  if (orientation === "area") {
    // Full-block background use (e.g. a low-opacity texture behind page
    // content): tiles the pattern in its natural orientation across both
    // axes, no rotation. preserveAspectRatio="slice" fills the container
    // completely without stretching individual glyphs — any overflow is
    // simply cropped, same principle as the native-scale strip.
    const repeatX = repeat ?? 4;
    const repeatY = Math.ceil(repeatX * (tileW / tileH) * 0.35);
    return (
      <svg
        viewBox={`0 0 ${tileW * repeatX} ${tileH * repeatY}`}
        preserveAspectRatio="xMidYMid slice"
        className={`h-full w-full ${className}`}
        style={{ color }}
        aria-hidden="true"
      >
        {patternDef}
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </svg>
    );
  }

  if (orientation === "vertical" && nativeScale) {
    // Uniform scale (no preserveAspectRatio stretching, so no distortion):
    // the viewBox stays in native units, while the SVG's own CSS pixel
    // size is that same box multiplied by `scale` in both dimensions —
    // shrinking or growing the whole tile together rather than squeezing
    // one axis. Sized (and, for thinner scales, repeated further) to
    // comfortably outrun any realistic container height, then simply
    // cropped by the overflow-hidden wrapper.
    const MIN_COVERAGE_PX = 5000;
    const repeatCount =
      repeat ?? Math.max(3, Math.ceil(MIN_COVERAGE_PX / (tileW * scale)));
    const height = tileW * repeatCount;
    return (
      <div
        className={`overflow-hidden ${className}`}
        style={{ width: thickness * scale }}
      >
        <svg
          width={thickness * scale}
          height={height * scale}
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
