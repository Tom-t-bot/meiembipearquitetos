import { useId } from "react";
import {
  KEY_TILE_W,
  KEY_TILE_H,
  KeyPatternDefs,
  KeyPatternPaths,
} from "./patterns/keyPatternData";

// The Greek-key weave is only available as a dense tile in the brand file —
// it turns to illegible noise if stretched/squeezed non-uniformly, so this
// component always renders it at true scale (both axes sized together,
// cropped by an overflow-hidden wrapper rather than stretched to fit).
const MIN_COVERAGE_PX = 5000;

export default function PatternDivider({
  color = "var(--color-accent)",
  className = "",
  orientation = "horizontal",
  scale = 1,
  repeat,
}: {
  color?: string;
  className?: string;
  orientation?: "horizontal" | "vertical";
  /** Uniform size multiplier (no distortion, since both axes scale
   * together) — e.g. 0.3 for a slim divider vs. 1 for full native size. */
  scale?: number;
  repeat?: number;
}) {
  // Unique per instance — two dividers on the same page (e.g. a light/dark
  // pair) must not share a <pattern> id, or `fill="url(#id)"` resolves to
  // whichever one the browser saw first and the other renders blank.
  // (useId() includes colons, which aren't safe inside a url(#...) ref.)
  const id = `meiembipe-pattern-divider-${useId().replace(/:/g, "")}`;

  const repeatCount =
    repeat ?? Math.max(3, Math.ceil(MIN_COVERAGE_PX / (KEY_TILE_W * scale)));
  const length = KEY_TILE_W * repeatCount;
  const thicknessPx = KEY_TILE_H * scale;
  const lengthPx = length * scale;
  const isHorizontal = orientation === "horizontal";

  return (
    <div
      className={`overflow-hidden ${isHorizontal ? "w-full" : "h-full"} ${className}`}
      style={isHorizontal ? { height: thicknessPx } : { width: thicknessPx }}
    >
      <svg
        width={isHorizontal ? lengthPx : thicknessPx}
        height={isHorizontal ? thicknessPx : lengthPx}
        viewBox={`0 0 ${isHorizontal ? length : KEY_TILE_H} ${isHorizontal ? KEY_TILE_H : length}`}
        style={{ color }}
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={id}
            x="0"
            y="0"
            // Always the content's own natural (un-rotated) extents — SVG
            // clips pattern content to this declared box *before*
            // patternTransform runs, so it must match the content, not the
            // post-rotation footprint. patternTransform alone handles the
            // 90° turn for vertical use.
            width={KEY_TILE_W}
            height={KEY_TILE_H}
            patternUnits="userSpaceOnUse"
            patternTransform={
              orientation === "vertical" ? "matrix(0,1,1,0,0,0)" : undefined
            }
          >
            <KeyPatternDefs id={id} />
            <KeyPatternPaths id={id} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </svg>
    </div>
  );
}
