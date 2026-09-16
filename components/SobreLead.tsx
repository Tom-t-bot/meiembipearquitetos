"use client";

import { useEffect, useRef, useState } from "react";
import XMark from "./XMark";

// X-mark's native aspect ratio (height / width), from its viewBox.
const XMARK_ASPECT = 379.160156 / 384.191406;
const SAFE_MARGIN = 16;

export default function SobreLead({ tagline }: { tagline: string }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [markWidth, setMarkWidth] = useState<number | null>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const recompute = () => {
      const textRect = wrapper.getBoundingClientRect();
      const navHeader = document.querySelector("header.sticky");
      const navBottom = navHeader ? navHeader.getBoundingClientRect().bottom : 0;

      const idealWidth = textRect.width * (2 / 3);
      // The mark's center sits at the text's top-right corner, so it reaches
      // width/2 to the right and past the top, and height/2 above the text.
      const rightSpace = window.innerWidth - textRect.right - SAFE_MARGIN;
      const leftSpace = textRect.right - SAFE_MARGIN;
      const topSpace = textRect.top - navBottom - SAFE_MARGIN;

      const maxWidthFromRight = Math.max(0, rightSpace * 2);
      const maxWidthFromLeft = Math.max(0, leftSpace * 2);
      const maxWidthFromTop = Math.max(0, (topSpace * 2) / XMARK_ASPECT);

      setMarkWidth(
        Math.max(
          0,
          Math.min(idealWidth, maxWidthFromRight, maxWidthFromLeft, maxWidthFromTop),
        ),
      );
    };

    recompute();
    window.addEventListener("resize", recompute);
    const ro = new ResizeObserver(recompute);
    ro.observe(wrapper);
    return () => {
      window.removeEventListener("resize", recompute);
      ro.disconnect();
    };
  }, []);

  return (
    <div ref={wrapperRef} className="relative inline-block max-w-[70%] self-start">
      {markWidth !== null && markWidth > 0 && (
        <XMark
          className="pointer-events-none absolute text-terracota opacity-25 dark:text-off-white"
          style={{
            width: markWidth,
            height: markWidth * XMARK_ASPECT,
            top: 0,
            left: "100%",
            transform: "translate(-50%, -50%)",
          }}
        />
      )}
      <p className="font-display relative text-2xl text-foreground sm:text-3xl">
        {tagline}
      </p>
    </div>
  );
}
