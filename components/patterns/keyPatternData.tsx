// Vector path data for the Greek-key / labyrinth-weave brand pattern,
// extracted from 00_ARQUIVOS_MARCA/06_PATTERN/Pattern - MEIEMBIPE ARQUITETOS.pdf
// (page 11) via pdftocairo. The source page is one large canvas containing
// many repeats of the motif; only one clean horizontal row was kept (the
// paths below all fall within y: 0-202 of the original page) since that's
// all a single seamless tile needs — the rest was duplicate geometry.
//
// Native tile size, before any rotation: 1706.642578125 wide x 202 tall.
// The row holds 9 repeats of a ~189.627-unit motif (measured from the
// paths' own x-offsets: 1517.015625 / 8 ≈ 189.626953125). The PDF page's
// declared width (1698.3) was cropped to the last *visible* pixel of the
// 9th repeat rather than to a full period, so tiling at 1698.3 butted the
// last leg against the first leg of the next tile with almost no gap —
// visible as a seam wherever the pattern repeats. Using 9× the true period
// restores the same spacing the motif has everywhere else.

export const KEY_TILE_W = 1706.642578125;
export const KEY_TILE_H = 202;

export function KeyPatternDefs({ id }: { id: string }) {
  return (
    <defs>
<clipPath id={`${id}-mp-key-clip-0`}>
<path d="M 0 0.25 L 15 0.25 L 15 84 L 0 84 Z M 0 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-1`}>
<path d="M 22 0.25 L 37 0.25 L 37 84 L 22 84 Z M 22 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-2`}>
<path d="M 0 0.25 L 37 0.25 L 37 15 L 0 15 Z M 0 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-3`}>
<path d="M 47 0.25 L 87 0.25 L 87 15 L 47 15 Z M 47 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-4`}>
<path d="M 47 0.25 L 62 0.25 L 62 84 L 47 84 Z M 47 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-5`}>
<path d="M 72 0.25 L 87 0.25 L 87 84 L 72 84 Z M 72 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-6`}>
<path d="M 96 0.25 L 112 0.25 L 112 84 L 96 84 Z M 96 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-7`}>
<path d="M 166 0.25 L 181 0.25 L 181 84 L 166 84 Z M 166 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-8`}>
<path d="M 119 0.25 L 135 0.25 L 135 62 L 119 62 Z M 119 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-9`}>
<path d="M 143 0.25 L 158 0.25 L 158 62 L 143 62 Z M 143 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-10`}>
<path d="M 189 0.25 L 204 0.25 L 204 84 L 189 84 Z M 189 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-11`}>
<path d="M 212 0.25 L 227 0.25 L 227 84 L 212 84 Z M 212 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-12`}>
<path d="M 189 0.25 L 227 0.25 L 227 15 L 189 15 Z M 189 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-13`}>
<path d="M 237 0.25 L 277 0.25 L 277 15 L 237 15 Z M 237 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-14`}>
<path d="M 237 0.25 L 252 0.25 L 252 84 L 237 84 Z M 237 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-15`}>
<path d="M 261 0.25 L 277 0.25 L 277 84 L 261 84 Z M 261 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-16`}>
<path d="M 286 0.25 L 301 0.25 L 301 84 L 286 84 Z M 286 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-17`}>
<path d="M 355 0.25 L 371 0.25 L 371 84 L 355 84 Z M 355 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-18`}>
<path d="M 309 0.25 L 324 0.25 L 324 62 L 309 62 Z M 309 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-19`}>
<path d="M 332 0.25 L 348 0.25 L 348 62 L 332 62 Z M 332 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-20`}>
<path d="M 379 0.25 L 394 0.25 L 394 84 L 379 84 Z M 379 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-21`}>
<path d="M 401 0.25 L 417 0.25 L 417 84 L 401 84 Z M 401 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-22`}>
<path d="M 379 0.25 L 417 0.25 L 417 15 L 379 15 Z M 379 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-23`}>
<path d="M 426 0.25 L 466 0.25 L 466 15 L 426 15 Z M 426 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-24`}>
<path d="M 426 0.25 L 441 0.25 L 441 84 L 426 84 Z M 426 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-25`}>
<path d="M 451 0.25 L 466 0.25 L 466 84 L 451 84 Z M 451 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-26`}>
<path d="M 476 0.25 L 491 0.25 L 491 84 L 476 84 Z M 476 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-27`}>
<path d="M 545 0.25 L 560 0.25 L 560 84 L 545 84 Z M 545 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-28`}>
<path d="M 499 0.25 L 514 0.25 L 514 62 L 499 62 Z M 499 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-29`}>
<path d="M 522 0.25 L 537 0.25 L 537 62 L 522 62 Z M 522 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-30`}>
<path d="M 568 0.25 L 584 0.25 L 584 84 L 568 84 Z M 568 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-31`}>
<path d="M 591 0.25 L 606 0.25 L 606 84 L 591 84 Z M 591 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-32`}>
<path d="M 568 0.25 L 606 0.25 L 606 15 L 568 15 Z M 568 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-33`}>
<path d="M 616 0.25 L 656 0.25 L 656 15 L 616 15 Z M 616 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-34`}>
<path d="M 616 0.25 L 631 0.25 L 631 84 L 616 84 Z M 616 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-35`}>
<path d="M 641 0.25 L 656 0.25 L 656 84 L 641 84 Z M 641 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-36`}>
<path d="M 665 0.25 L 680 0.25 L 680 84 L 665 84 Z M 665 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-37`}>
<path d="M 735 0.25 L 750 0.25 L 750 84 L 735 84 Z M 735 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-38`}>
<path d="M 688 0.25 L 704 0.25 L 704 62 L 688 62 Z M 688 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-39`}>
<path d="M 712 0.25 L 727 0.25 L 727 62 L 712 62 Z M 712 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-40`}>
<path d="M 758 0.25 L 773 0.25 L 773 84 L 758 84 Z M 758 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-41`}>
<path d="M 781 0.25 L 796 0.25 L 796 84 L 781 84 Z M 781 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-42`}>
<path d="M 758 0.25 L 796 0.25 L 796 15 L 758 15 Z M 758 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-43`}>
<path d="M 806 0.25 L 846 0.25 L 846 15 L 806 15 Z M 806 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-44`}>
<path d="M 806 0.25 L 821 0.25 L 821 84 L 806 84 Z M 806 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-45`}>
<path d="M 830 0.25 L 846 0.25 L 846 84 L 830 84 Z M 830 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-46`}>
<path d="M 855 0.25 L 870 0.25 L 870 84 L 855 84 Z M 855 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-47`}>
<path d="M 924 0.25 L 940 0.25 L 940 84 L 924 84 Z M 924 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-48`}>
<path d="M 878 0.25 L 893 0.25 L 893 62 L 878 62 Z M 878 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-49`}>
<path d="M 901 0.25 L 916 0.25 L 916 62 L 901 62 Z M 901 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-50`}>
<path d="M 948 0.25 L 963 0.25 L 963 84 L 948 84 Z M 948 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-51`}>
<path d="M 970 0.25 L 986 0.25 L 986 84 L 970 84 Z M 970 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-52`}>
<path d="M 948 0.25 L 985 0.25 L 985 15 L 948 15 Z M 948 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-53`}>
<path d="M 995 0.25 L 1035 0.25 L 1035 15 L 995 15 Z M 995 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-54`}>
<path d="M 995 0.25 L 1010 0.25 L 1010 84 L 995 84 Z M 995 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-55`}>
<path d="M 1020 0.25 L 1035 0.25 L 1035 84 L 1020 84 Z M 1020 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-56`}>
<path d="M 1044 0.25 L 1060 0.25 L 1060 84 L 1044 84 Z M 1044 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-57`}>
<path d="M 1114 0.25 L 1129 0.25 L 1129 84 L 1114 84 Z M 1114 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-58`}>
<path d="M 1068 0.25 L 1083 0.25 L 1083 62 L 1068 62 Z M 1068 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-59`}>
<path d="M 1091 0.25 L 1106 0.25 L 1106 62 L 1091 62 Z M 1091 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-60`}>
<path d="M 1137 0.25 L 1152 0.25 L 1152 84 L 1137 84 Z M 1137 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-61`}>
<path d="M 1160 0.25 L 1175 0.25 L 1175 84 L 1160 84 Z M 1160 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-62`}>
<path d="M 1137 0.25 L 1175 0.25 L 1175 15 L 1137 15 Z M 1137 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-63`}>
<path d="M 1185 0.25 L 1225 0.25 L 1225 15 L 1185 15 Z M 1185 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-64`}>
<path d="M 1185 0.25 L 1200 0.25 L 1200 84 L 1185 84 Z M 1185 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-65`}>
<path d="M 1210 0.25 L 1225 0.25 L 1225 84 L 1210 84 Z M 1210 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-66`}>
<path d="M 1234 0.25 L 1249 0.25 L 1249 84 L 1234 84 Z M 1234 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-67`}>
<path d="M 1304 0.25 L 1319 0.25 L 1319 84 L 1304 84 Z M 1304 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-68`}>
<path d="M 1257 0.25 L 1272 0.25 L 1272 62 L 1257 62 Z M 1257 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-69`}>
<path d="M 1280 0.25 L 1296 0.25 L 1296 62 L 1280 62 Z M 1280 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-70`}>
<path d="M 1327 0.25 L 1342 0.25 L 1342 84 L 1327 84 Z M 1327 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-71`}>
<path d="M 1350 0.25 L 1365 0.25 L 1365 84 L 1350 84 Z M 1350 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-72`}>
<path d="M 1327 0.25 L 1365 0.25 L 1365 15 L 1327 15 Z M 1327 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-73`}>
<path d="M 1374 0.25 L 1414 0.25 L 1414 15 L 1374 15 Z M 1374 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-74`}>
<path d="M 1374 0.25 L 1390 0.25 L 1390 84 L 1374 84 Z M 1374 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-75`}>
<path d="M 1399 0.25 L 1414 0.25 L 1414 84 L 1399 84 Z M 1399 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-76`}>
<path d="M 1424 0.25 L 1439 0.25 L 1439 84 L 1424 84 Z M 1424 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-77`}>
<path d="M 1493 0.25 L 1508 0.25 L 1508 84 L 1493 84 Z M 1493 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-78`}>
<path d="M 1447 0.25 L 1462 0.25 L 1462 62 L 1447 62 Z M 1447 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-79`}>
<path d="M 1470 0.25 L 1485 0.25 L 1485 62 L 1470 62 Z M 1470 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-80`}>
<path d="M 1517 0.25 L 1532 0.25 L 1532 84 L 1517 84 Z M 1517 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-81`}>
<path d="M 1539 0.25 L 1554 0.25 L 1554 84 L 1539 84 Z M 1539 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-82`}>
<path d="M 1517 0.25 L 1554 0.25 L 1554 15 L 1517 15 Z M 1517 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-83`}>
<path d="M 1564 0.25 L 1604 0.25 L 1604 15 L 1564 15 Z M 1564 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-84`}>
<path d="M 1564 0.25 L 1579 0.25 L 1579 84 L 1564 84 Z M 1564 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-85`}>
<path d="M 1589 0.25 L 1604 0.25 L 1604 84 L 1589 84 Z M 1589 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-86`}>
<path d="M 1613 0.25 L 1629 0.25 L 1629 84 L 1613 84 Z M 1613 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-87`}>
<path d="M 1683 0.25 L 1697.601562 0.25 L 1697.601562 84 L 1683 84 Z M 1683 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-88`}>
<path d="M 1613 69 L 1697.601562 69 L 1697.601562 84 L 1613 84 Z M 1613 69 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-89`}>
<path d="M 1636 0.25 L 1652 0.25 L 1652 62 L 1636 62 Z M 1636 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-90`}>
<path d="M 1660 0.25 L 1675 0.25 L 1675 62 L 1660 62 Z M 1660 0.25 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-91`}>
<path d="M 1683 100 L 1697.601562 100 L 1697.601562 185 L 1683 185 Z M 1683 100 "/>
</clipPath>
<clipPath id={`${id}-mp-key-clip-92`}>
<path d="M 1613 100 L 1697.601562 100 L 1697.601562 115 L 1613 115 Z M 1613 100 "/>
</clipPath>
    </defs>
  );
}

export function KeyPatternPaths({ id }: { id: string }) {
  return (
    <>
<g clipPath={`url(#${id}-mp-key-clip-0)`}>
<path fill="currentColor" d="M 0 84 L 14.222656 84 L 14.222656 0.25 L 0 0.25 Z M 0 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-1)`}>
<path fill="currentColor" d="M 22.648438 84 L 36.871094 84 L 36.871094 0.25 L 22.648438 0.25 Z M 22.648438 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-2)`}>
<path fill="currentColor" d="M 0 14.472656 L 36.804688 14.472656 L 36.804688 0.25 L 0 0.25 Z M 0 14.472656 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-3)`}>
<path fill="currentColor" d="M 47.496094 14.472656 L 86.5625 14.472656 L 86.5625 0.25 L 47.496094 0.25 Z M 47.496094 14.472656 "/>
</g>
<path fill="currentColor" d="M 22.648438 69.777344 L 61.714844 69.777344 L 61.714844 84 L 22.648438 84 Z M 22.648438 69.777344 "/>
<g clipPath={`url(#${id}-mp-key-clip-4)`}>
<path fill="currentColor" d="M 47.496094 84 L 61.714844 84 L 61.714844 0.25 L 47.496094 0.25 Z M 47.496094 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-5)`}>
<path fill="currentColor" d="M 72.339844 84 L 86.5625 84 L 86.5625 0.25 L 72.339844 0.25 Z M 72.339844 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-6)`}>
<path fill="currentColor" d="M 96.832031 84 L 111.054688 84 L 111.054688 0.25 L 96.832031 0.25 Z M 96.832031 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-7)`}>
<path fill="currentColor" d="M 166.363281 84 L 180.585938 84 L 180.585938 0.25 L 166.363281 0.25 Z M 166.363281 84 "/>
</g>
<path fill="currentColor" d="M 96.832031 69.777344 L 180.585938 69.777344 L 180.585938 84 L 96.832031 84 Z M 96.832031 69.777344 "/>
<g clipPath={`url(#${id}-mp-key-clip-8)`}>
<path fill="currentColor" d="M 119.964844 61.285156 L 134.1875 61.285156 L 134.1875 0.25 L 119.964844 0.25 Z M 119.964844 61.285156 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-9)`}>
<path fill="currentColor" d="M 143.230469 61.285156 L 157.453125 61.285156 L 157.453125 0.25 L 143.230469 0.25 Z M 143.230469 61.285156 "/>
</g>
<path fill="currentColor" d="M 119.964844 47.0625 L 157.453125 47.0625 L 157.453125 61.285156 L 119.964844 61.285156 Z M 119.964844 47.0625 "/>
<path fill="currentColor" d="M 166.363281 100.328125 L 180.585938 100.328125 L 180.585938 184.082031 L 166.363281 184.082031 Z M 166.363281 100.328125 "/>
<path fill="currentColor" d="M 96.832031 100.328125 L 111.054688 100.328125 L 111.054688 184.082031 L 96.832031 184.082031 Z M 96.832031 100.328125 "/>
<path fill="currentColor" d="M 180.585938 114.550781 L 96.832031 114.550781 L 96.832031 100.328125 L 180.585938 100.328125 Z M 180.585938 114.550781 "/>
<path fill="currentColor" d="M 143.230469 123.046875 L 157.453125 123.046875 L 157.453125 184.082031 L 143.230469 184.082031 Z M 143.230469 123.046875 "/>
<path fill="currentColor" d="M 119.964844 123.046875 L 134.1875 123.046875 L 134.1875 184.082031 L 119.964844 184.082031 Z M 119.964844 123.046875 "/>
<path fill="currentColor" d="M 157.453125 137.265625 L 119.964844 137.265625 L 119.964844 123.046875 L 157.453125 123.046875 Z M 157.453125 137.265625 "/>
<path fill="currentColor" d="M 72.339844 100.328125 L 86.5625 100.328125 L 86.5625 184.082031 L 72.339844 184.082031 Z M 72.339844 100.328125 "/>
<path fill="currentColor" d="M 49.691406 100.328125 L 63.910156 100.328125 L 63.910156 184.082031 L 49.691406 184.082031 Z M 49.691406 100.328125 "/>
<path fill="currentColor" d="M 86.5625 184.082031 L 49.753906 184.082031 L 49.753906 169.859375 L 86.5625 169.859375 Z M 86.5625 184.082031 "/>
<path fill="currentColor" d="M 0 184.082031 L 39.066406 184.082031 L 39.066406 169.859375 L 0 169.859375 Z M 0 184.082031 "/>
<path fill="currentColor" d="M 63.910156 114.550781 L 24.84375 114.550781 L 24.84375 100.328125 L 63.910156 100.328125 Z M 63.910156 114.550781 "/>
<path fill="currentColor" d="M 24.84375 100.328125 L 39.066406 100.328125 L 39.066406 184.082031 L 24.84375 184.082031 Z M 24.84375 100.328125 "/>
<path fill="currentColor" d="M 0 184.082031 L 14.222656 184.082031 L 14.222656 100.328125 L 0 100.328125 Z M 0 184.082031 "/>
<g clipPath={`url(#${id}-mp-key-clip-10)`}>
<path fill="currentColor" d="M 189.625 84 L 203.847656 84 L 203.847656 0.25 L 189.625 0.25 Z M 189.625 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-11)`}>
<path fill="currentColor" d="M 212.277344 84 L 226.5 84 L 226.5 0.25 L 212.277344 0.25 Z M 212.277344 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-12)`}>
<path fill="currentColor" d="M 189.625 14.472656 L 226.433594 14.472656 L 226.433594 0.25 L 189.625 0.25 Z M 189.625 14.472656 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-13)`}>
<path fill="currentColor" d="M 237.121094 14.472656 L 276.1875 14.472656 L 276.1875 0.25 L 237.121094 0.25 Z M 237.121094 14.472656 "/>
</g>
<path fill="currentColor" d="M 212.277344 69.777344 L 251.34375 69.777344 L 251.34375 84 L 212.277344 84 Z M 212.277344 69.777344 "/>
<g clipPath={`url(#${id}-mp-key-clip-14)`}>
<path fill="currentColor" d="M 237.121094 84 L 251.34375 84 L 251.34375 0.25 L 237.121094 0.25 Z M 237.121094 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-15)`}>
<path fill="currentColor" d="M 261.964844 84 L 276.1875 84 L 276.1875 0.25 L 261.964844 0.25 Z M 261.964844 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-16)`}>
<path fill="currentColor" d="M 286.460938 84 L 300.679688 84 L 300.679688 0.25 L 286.460938 0.25 Z M 286.460938 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-17)`}>
<path fill="currentColor" d="M 355.988281 84 L 370.210938 84 L 370.210938 0.25 L 355.988281 0.25 Z M 355.988281 84 "/>
</g>
<path fill="currentColor" d="M 286.460938 69.777344 L 370.210938 69.777344 L 370.210938 84 L 286.460938 84 Z M 286.460938 69.777344 "/>
<g clipPath={`url(#${id}-mp-key-clip-18)`}>
<path fill="currentColor" d="M 309.59375 61.285156 L 323.816406 61.285156 L 323.816406 0.25 L 309.59375 0.25 Z M 309.59375 61.285156 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-19)`}>
<path fill="currentColor" d="M 332.855469 61.285156 L 347.078125 61.285156 L 347.078125 0.25 L 332.855469 0.25 Z M 332.855469 61.285156 "/>
</g>
<path fill="currentColor" d="M 309.59375 47.0625 L 347.078125 47.0625 L 347.078125 61.285156 L 309.59375 61.285156 Z M 309.59375 47.0625 "/>
<path fill="currentColor" d="M 355.988281 100.328125 L 370.210938 100.328125 L 370.210938 184.082031 L 355.988281 184.082031 Z M 355.988281 100.328125 "/>
<path fill="currentColor" d="M 286.460938 100.328125 L 300.683594 100.328125 L 300.683594 184.082031 L 286.460938 184.082031 Z M 286.460938 100.328125 "/>
<path fill="currentColor" d="M 370.210938 114.550781 L 286.460938 114.550781 L 286.460938 100.328125 L 370.210938 100.328125 Z M 370.210938 114.550781 "/>
<path fill="currentColor" d="M 332.855469 123.046875 L 347.078125 123.046875 L 347.078125 184.082031 L 332.855469 184.082031 Z M 332.855469 123.046875 "/>
<path fill="currentColor" d="M 309.59375 123.046875 L 323.816406 123.046875 L 323.816406 184.082031 L 309.59375 184.082031 Z M 309.59375 123.046875 "/>
<path fill="currentColor" d="M 347.078125 137.265625 L 309.59375 137.265625 L 309.59375 123.046875 L 347.078125 123.046875 Z M 347.078125 137.265625 "/>
<path fill="currentColor" d="M 261.964844 100.328125 L 276.1875 100.328125 L 276.1875 184.082031 L 261.964844 184.082031 Z M 261.964844 100.328125 "/>
<path fill="currentColor" d="M 239.316406 100.328125 L 253.539062 100.328125 L 253.539062 184.082031 L 239.316406 184.082031 Z M 239.316406 100.328125 "/>
<path fill="currentColor" d="M 276.1875 184.082031 L 239.382812 184.082031 L 239.382812 169.859375 L 276.1875 169.859375 Z M 276.1875 184.082031 "/>
<path fill="currentColor" d="M 228.695312 184.082031 L 189.625 184.082031 L 189.625 169.859375 L 228.695312 169.859375 Z M 228.695312 184.082031 "/>
<path fill="currentColor" d="M 253.539062 114.550781 L 214.472656 114.550781 L 214.472656 100.328125 L 253.539062 100.328125 Z M 253.539062 114.550781 "/>
<path fill="currentColor" d="M 214.472656 100.328125 L 228.695312 100.328125 L 228.695312 184.082031 L 214.472656 184.082031 Z M 214.472656 100.328125 "/>
<path fill="currentColor" d="M 189.625 100.328125 L 203.847656 100.328125 L 203.847656 184.082031 L 189.625 184.082031 Z M 189.625 100.328125 "/>
<g clipPath={`url(#${id}-mp-key-clip-20)`}>
<path fill="currentColor" d="M 379.253906 84 L 393.476562 84 L 393.476562 0.25 L 379.253906 0.25 Z M 379.253906 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-21)`}>
<path fill="currentColor" d="M 401.90625 84 L 416.125 84 L 416.125 0.25 L 401.90625 0.25 Z M 401.90625 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-22)`}>
<path fill="currentColor" d="M 379.253906 14.472656 L 416.058594 14.472656 L 416.058594 0.25 L 379.253906 0.25 Z M 379.253906 14.472656 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-23)`}>
<path fill="currentColor" d="M 426.75 14.472656 L 465.816406 14.472656 L 465.816406 0.25 L 426.75 0.25 Z M 426.75 14.472656 "/>
</g>
<path fill="currentColor" d="M 401.902344 69.777344 L 440.96875 69.777344 L 440.96875 84 L 401.902344 84 Z M 401.902344 69.777344 "/>
<g clipPath={`url(#${id}-mp-key-clip-24)`}>
<path fill="currentColor" d="M 426.75 84 L 440.96875 84 L 440.96875 0.25 L 426.75 0.25 Z M 426.75 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-25)`}>
<path fill="currentColor" d="M 451.59375 84 L 465.816406 84 L 465.816406 0.25 L 451.59375 0.25 Z M 451.59375 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-26)`}>
<path fill="currentColor" d="M 476.085938 84 L 490.308594 84 L 490.308594 0.25 L 476.085938 0.25 Z M 476.085938 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-27)`}>
<path fill="currentColor" d="M 545.617188 84 L 559.839844 84 L 559.839844 0.25 L 545.617188 0.25 Z M 545.617188 84 "/>
</g>
<path fill="currentColor" d="M 476.085938 69.777344 L 559.839844 69.777344 L 559.839844 84 L 476.085938 84 Z M 476.085938 69.777344 "/>
<g clipPath={`url(#${id}-mp-key-clip-28)`}>
<path fill="currentColor" d="M 499.21875 61.285156 L 513.441406 61.285156 L 513.441406 0.25 L 499.21875 0.25 Z M 499.21875 61.285156 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-29)`}>
<path fill="currentColor" d="M 522.484375 61.285156 L 536.703125 61.285156 L 536.703125 0.25 L 522.484375 0.25 Z M 522.484375 61.285156 "/>
</g>
<path fill="currentColor" d="M 499.21875 47.0625 L 536.707031 47.0625 L 536.707031 61.285156 L 499.21875 61.285156 Z M 499.21875 47.0625 "/>
<path fill="currentColor" d="M 545.617188 100.328125 L 559.839844 100.328125 L 559.839844 184.082031 L 545.617188 184.082031 Z M 545.617188 100.328125 "/>
<path fill="currentColor" d="M 476.085938 100.328125 L 490.308594 100.328125 L 490.308594 184.082031 L 476.085938 184.082031 Z M 476.085938 100.328125 "/>
<path fill="currentColor" d="M 559.839844 114.550781 L 476.085938 114.550781 L 476.085938 100.328125 L 559.839844 100.328125 Z M 559.839844 114.550781 "/>
<path fill="currentColor" d="M 522.484375 123.046875 L 536.707031 123.046875 L 536.707031 184.082031 L 522.484375 184.082031 Z M 522.484375 123.046875 "/>
<path fill="currentColor" d="M 499.21875 123.046875 L 513.441406 123.046875 L 513.441406 184.082031 L 499.21875 184.082031 Z M 499.21875 123.046875 "/>
<path fill="currentColor" d="M 536.707031 137.265625 L 499.21875 137.265625 L 499.21875 123.046875 L 536.707031 123.046875 Z M 536.707031 137.265625 "/>
<path fill="currentColor" d="M 451.59375 100.328125 L 465.816406 100.328125 L 465.816406 184.082031 L 451.59375 184.082031 Z M 451.59375 100.328125 "/>
<path fill="currentColor" d="M 428.941406 100.328125 L 443.164062 100.328125 L 443.164062 184.082031 L 428.941406 184.082031 Z M 428.941406 100.328125 "/>
<path fill="currentColor" d="M 465.816406 184.082031 L 429.007812 184.082031 L 429.007812 169.859375 L 465.816406 169.859375 Z M 465.816406 184.082031 "/>
<path fill="currentColor" d="M 418.320312 184.082031 L 379.253906 184.082031 L 379.253906 169.859375 L 418.320312 169.859375 Z M 418.320312 184.082031 "/>
<path fill="currentColor" d="M 443.164062 114.550781 L 404.097656 114.550781 L 404.097656 100.328125 L 443.164062 100.328125 Z M 443.164062 114.550781 "/>
<path fill="currentColor" d="M 404.097656 100.328125 L 418.320312 100.328125 L 418.320312 184.082031 L 404.097656 184.082031 Z M 404.097656 100.328125 "/>
<path fill="currentColor" d="M 379.253906 100.328125 L 393.476562 100.328125 L 393.476562 184.082031 L 379.253906 184.082031 Z M 379.253906 100.328125 "/>
<g clipPath={`url(#${id}-mp-key-clip-30)`}>
<path fill="currentColor" d="M 568.878906 84 L 583.101562 84 L 583.101562 0.25 L 568.878906 0.25 Z M 568.878906 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-31)`}>
<path fill="currentColor" d="M 591.53125 84 L 605.753906 84 L 605.753906 0.25 L 591.53125 0.25 Z M 591.53125 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-32)`}>
<path fill="currentColor" d="M 568.878906 14.472656 L 605.6875 14.472656 L 605.6875 0.25 L 568.878906 0.25 Z M 568.878906 14.472656 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-33)`}>
<path fill="currentColor" d="M 616.375 14.472656 L 655.441406 14.472656 L 655.441406 0.25 L 616.375 0.25 Z M 616.375 14.472656 "/>
</g>
<path fill="currentColor" d="M 591.53125 69.777344 L 630.597656 69.777344 L 630.597656 84 L 591.53125 84 Z M 591.53125 69.777344 "/>
<g clipPath={`url(#${id}-mp-key-clip-34)`}>
<path fill="currentColor" d="M 616.375 84 L 630.597656 84 L 630.597656 0.25 L 616.375 0.25 Z M 616.375 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-35)`}>
<path fill="currentColor" d="M 641.21875 84 L 655.441406 84 L 655.441406 0.25 L 641.21875 0.25 Z M 641.21875 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-36)`}>
<path fill="currentColor" d="M 665.710938 84 L 679.933594 84 L 679.933594 0.25 L 665.710938 0.25 Z M 665.710938 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-37)`}>
<path fill="currentColor" d="M 735.242188 84 L 749.464844 84 L 749.464844 0.25 L 735.242188 0.25 Z M 735.242188 84 "/>
</g>
<path fill="currentColor" d="M 665.714844 69.777344 L 749.464844 69.777344 L 749.464844 84 L 665.714844 84 Z M 665.714844 69.777344 "/>
<g clipPath={`url(#${id}-mp-key-clip-38)`}>
<path fill="currentColor" d="M 688.847656 61.285156 L 703.066406 61.285156 L 703.066406 0.25 L 688.847656 0.25 Z M 688.847656 61.285156 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-39)`}>
<path fill="currentColor" d="M 712.109375 61.285156 L 726.332031 61.285156 L 726.332031 0.25 L 712.109375 0.25 Z M 712.109375 61.285156 "/>
</g>
<path fill="currentColor" d="M 688.847656 47.0625 L 726.332031 47.0625 L 726.332031 61.285156 L 688.847656 61.285156 Z M 688.847656 47.0625 "/>
<path fill="currentColor" d="M 735.242188 100.328125 L 749.464844 100.328125 L 749.464844 184.082031 L 735.242188 184.082031 Z M 735.242188 100.328125 "/>
<path fill="currentColor" d="M 665.714844 100.328125 L 679.9375 100.328125 L 679.9375 184.082031 L 665.714844 184.082031 Z M 665.714844 100.328125 "/>
<path fill="currentColor" d="M 749.464844 114.550781 L 665.714844 114.550781 L 665.714844 100.328125 L 749.464844 100.328125 Z M 749.464844 114.550781 "/>
<path fill="currentColor" d="M 712.109375 123.046875 L 726.332031 123.046875 L 726.332031 184.082031 L 712.109375 184.082031 Z M 712.109375 123.046875 "/>
<path fill="currentColor" d="M 688.847656 123.046875 L 703.066406 123.046875 L 703.066406 184.082031 L 688.847656 184.082031 Z M 688.847656 123.046875 "/>
<path fill="currentColor" d="M 726.332031 137.265625 L 688.847656 137.265625 L 688.847656 123.046875 L 726.332031 123.046875 Z M 726.332031 137.265625 "/>
<path fill="currentColor" d="M 641.21875 100.328125 L 655.441406 100.328125 L 655.441406 184.082031 L 641.21875 184.082031 Z M 641.21875 100.328125 "/>
<path fill="currentColor" d="M 618.570312 100.328125 L 632.792969 100.328125 L 632.792969 184.082031 L 618.570312 184.082031 Z M 618.570312 100.328125 "/>
<path fill="currentColor" d="M 655.441406 184.082031 L 618.636719 184.082031 L 618.636719 169.859375 L 655.441406 169.859375 Z M 655.441406 184.082031 "/>
<path fill="currentColor" d="M 607.949219 184.082031 L 568.878906 184.082031 L 568.878906 169.859375 L 607.949219 169.859375 Z M 607.949219 184.082031 "/>
<path fill="currentColor" d="M 632.792969 114.550781 L 593.726562 114.550781 L 593.726562 100.328125 L 632.792969 100.328125 Z M 632.792969 114.550781 "/>
<path fill="currentColor" d="M 593.726562 100.328125 L 607.949219 100.328125 L 607.949219 184.082031 L 593.726562 184.082031 Z M 593.726562 100.328125 "/>
<path fill="currentColor" d="M 568.878906 100.328125 L 583.101562 100.328125 L 583.101562 184.082031 L 568.878906 184.082031 Z M 568.878906 100.328125 "/>
<g clipPath={`url(#${id}-mp-key-clip-40)`}>
<path fill="currentColor" d="M 758.507812 84 L 772.730469 84 L 772.730469 0.25 L 758.507812 0.25 Z M 758.507812 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-41)`}>
<path fill="currentColor" d="M 781.15625 84 L 795.378906 84 L 795.378906 0.25 L 781.15625 0.25 Z M 781.15625 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-42)`}>
<path fill="currentColor" d="M 758.507812 14.472656 L 795.3125 14.472656 L 795.3125 0.25 L 758.507812 0.25 Z M 758.507812 14.472656 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-43)`}>
<path fill="currentColor" d="M 806 14.472656 L 845.070312 14.472656 L 845.070312 0.25 L 806 0.25 Z M 806 14.472656 "/>
</g>
<path fill="currentColor" d="M 781.15625 69.777344 L 820.222656 69.777344 L 820.222656 84 L 781.15625 84 Z M 781.15625 69.777344 "/>
<g clipPath={`url(#${id}-mp-key-clip-44)`}>
<path fill="currentColor" d="M 806 84 L 820.222656 84 L 820.222656 0.25 L 806 0.25 Z M 806 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-45)`}>
<path fill="currentColor" d="M 830.847656 84 L 845.070312 84 L 845.070312 0.25 L 830.847656 0.25 Z M 830.847656 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-46)`}>
<path fill="currentColor" d="M 855.339844 84 L 869.5625 84 L 869.5625 0.25 L 855.339844 0.25 Z M 855.339844 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-47)`}>
<path fill="currentColor" d="M 924.871094 84 L 939.09375 84 L 939.09375 0.25 L 924.871094 0.25 Z M 924.871094 84 "/>
</g>
<path fill="currentColor" d="M 855.339844 69.777344 L 939.09375 69.777344 L 939.09375 84 L 855.339844 84 Z M 855.339844 69.777344 "/>
<g clipPath={`url(#${id}-mp-key-clip-48)`}>
<path fill="currentColor" d="M 878.472656 61.285156 L 892.695312 61.285156 L 892.695312 0.25 L 878.472656 0.25 Z M 878.472656 61.285156 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-49)`}>
<path fill="currentColor" d="M 901.738281 61.285156 L 915.960938 61.285156 L 915.960938 0.25 L 901.738281 0.25 Z M 901.738281 61.285156 "/>
</g>
<path fill="currentColor" d="M 878.472656 47.0625 L 915.960938 47.0625 L 915.960938 61.285156 L 878.472656 61.285156 Z M 878.472656 47.0625 "/>
<path fill="currentColor" d="M 924.871094 100.328125 L 939.09375 100.328125 L 939.09375 184.082031 L 924.871094 184.082031 Z M 924.871094 100.328125 "/>
<path fill="currentColor" d="M 855.339844 100.328125 L 869.5625 100.328125 L 869.5625 184.082031 L 855.339844 184.082031 Z M 855.339844 100.328125 "/>
<path fill="currentColor" d="M 939.09375 114.550781 L 855.339844 114.550781 L 855.339844 100.328125 L 939.09375 100.328125 Z M 939.09375 114.550781 "/>
<path fill="currentColor" d="M 901.738281 123.046875 L 915.960938 123.046875 L 915.960938 184.082031 L 901.738281 184.082031 Z M 901.738281 123.046875 "/>
<path fill="currentColor" d="M 878.472656 123.046875 L 892.695312 123.046875 L 892.695312 184.082031 L 878.472656 184.082031 Z M 878.472656 123.046875 "/>
<path fill="currentColor" d="M 915.960938 137.265625 L 878.472656 137.265625 L 878.472656 123.046875 L 915.960938 123.046875 Z M 915.960938 137.265625 "/>
<path fill="currentColor" d="M 830.847656 100.328125 L 845.070312 100.328125 L 845.070312 184.082031 L 830.847656 184.082031 Z M 830.847656 100.328125 "/>
<path fill="currentColor" d="M 808.195312 100.328125 L 822.417969 100.328125 L 822.417969 184.082031 L 808.195312 184.082031 Z M 808.195312 100.328125 "/>
<path fill="currentColor" d="M 845.070312 184.082031 L 808.261719 184.082031 L 808.261719 169.859375 L 845.070312 169.859375 Z M 845.070312 184.082031 "/>
<path fill="currentColor" d="M 797.574219 184.082031 L 758.507812 184.082031 L 758.507812 169.859375 L 797.574219 169.859375 Z M 797.574219 184.082031 "/>
<path fill="currentColor" d="M 822.417969 114.550781 L 783.351562 114.550781 L 783.351562 100.328125 L 822.417969 100.328125 Z M 822.417969 114.550781 "/>
<path fill="currentColor" d="M 783.351562 100.328125 L 797.574219 100.328125 L 797.574219 184.082031 L 783.351562 184.082031 Z M 783.351562 100.328125 "/>
<path fill="currentColor" d="M 758.507812 100.328125 L 772.730469 100.328125 L 772.730469 184.082031 L 758.507812 184.082031 Z M 758.507812 100.328125 "/>
<g clipPath={`url(#${id}-mp-key-clip-50)`}>
<path fill="currentColor" d="M 948.132812 84 L 962.355469 84 L 962.355469 0.25 L 948.132812 0.25 Z M 948.132812 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-51)`}>
<path fill="currentColor" d="M 970.785156 84 L 985.007812 84 L 985.007812 0.25 L 970.785156 0.25 Z M 970.785156 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-52)`}>
<path fill="currentColor" d="M 948.132812 14.472656 L 984.941406 14.472656 L 984.941406 0.25 L 948.132812 0.25 Z M 948.132812 14.472656 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-53)`}>
<path fill="currentColor" d="M 995.628906 14.472656 L 1034.695312 14.472656 L 1034.695312 0.25 L 995.628906 0.25 Z M 995.628906 14.472656 "/>
</g>
<path fill="currentColor" d="M 970.785156 69.777344 L 1009.851562 69.777344 L 1009.851562 84 L 970.785156 84 Z M 970.785156 69.777344 "/>
<g clipPath={`url(#${id}-mp-key-clip-54)`}>
<path fill="currentColor" d="M 995.628906 84 L 1009.851562 84 L 1009.851562 0.25 L 995.628906 0.25 Z M 995.628906 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-55)`}>
<path fill="currentColor" d="M 1020.472656 84 L 1034.695312 84 L 1034.695312 0.25 L 1020.472656 0.25 Z M 1020.472656 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-56)`}>
<path fill="currentColor" d="M 1044.96875 84 L 1059.1875 84 L 1059.1875 0.25 L 1044.96875 0.25 Z M 1044.96875 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-57)`}>
<path fill="currentColor" d="M 1114.496094 84 L 1128.71875 84 L 1128.71875 0.25 L 1114.496094 0.25 Z M 1114.496094 84 "/>
</g>
<path fill="currentColor" d="M 1044.96875 69.777344 L 1128.71875 69.777344 L 1128.71875 84 L 1044.96875 84 Z M 1044.96875 69.777344 "/>
<g clipPath={`url(#${id}-mp-key-clip-58)`}>
<path fill="currentColor" d="M 1068.101562 61.285156 L 1082.320312 61.285156 L 1082.320312 0.25 L 1068.101562 0.25 Z M 1068.101562 61.285156 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-59)`}>
<path fill="currentColor" d="M 1091.363281 61.285156 L 1105.585938 61.285156 L 1105.585938 0.25 L 1091.363281 0.25 Z M 1091.363281 61.285156 "/>
</g>
<path fill="currentColor" d="M 1068.101562 47.0625 L 1105.585938 47.0625 L 1105.585938 61.285156 L 1068.101562 61.285156 Z M 1068.101562 47.0625 "/>
<path fill="currentColor" d="M 1114.496094 100.328125 L 1128.71875 100.328125 L 1128.71875 184.082031 L 1114.496094 184.082031 Z M 1114.496094 100.328125 "/>
<path fill="currentColor" d="M 1044.96875 100.328125 L 1059.1875 100.328125 L 1059.1875 184.082031 L 1044.96875 184.082031 Z M 1044.96875 100.328125 "/>
<path fill="currentColor" d="M 1128.71875 114.550781 L 1044.96875 114.550781 L 1044.96875 100.328125 L 1128.71875 100.328125 Z M 1128.71875 114.550781 "/>
<path fill="currentColor" d="M 1091.363281 123.046875 L 1105.585938 123.046875 L 1105.585938 184.082031 L 1091.363281 184.082031 Z M 1091.363281 123.046875 "/>
<path fill="currentColor" d="M 1068.101562 123.046875 L 1082.320312 123.046875 L 1082.320312 184.082031 L 1068.101562 184.082031 Z M 1068.101562 123.046875 "/>
<path fill="currentColor" d="M 1105.585938 137.265625 L 1068.101562 137.265625 L 1068.101562 123.046875 L 1105.585938 123.046875 Z M 1105.585938 137.265625 "/>
<path fill="currentColor" d="M 1020.472656 100.328125 L 1034.695312 100.328125 L 1034.695312 184.082031 L 1020.472656 184.082031 Z M 1020.472656 100.328125 "/>
<path fill="currentColor" d="M 997.824219 100.328125 L 1012.046875 100.328125 L 1012.046875 184.082031 L 997.824219 184.082031 Z M 997.824219 100.328125 "/>
<path fill="currentColor" d="M 1034.695312 184.082031 L 997.890625 184.082031 L 997.890625 169.859375 L 1034.695312 169.859375 Z M 1034.695312 184.082031 "/>
<path fill="currentColor" d="M 987.199219 184.082031 L 948.132812 184.082031 L 948.132812 169.859375 L 987.199219 169.859375 Z M 987.199219 184.082031 "/>
<path fill="currentColor" d="M 1012.046875 114.550781 L 972.980469 114.550781 L 972.980469 100.328125 L 1012.046875 100.328125 Z M 1012.046875 114.550781 "/>
<path fill="currentColor" d="M 972.980469 100.328125 L 987.199219 100.328125 L 987.199219 184.082031 L 972.980469 184.082031 Z M 972.980469 100.328125 "/>
<path fill="currentColor" d="M 948.132812 100.328125 L 962.355469 100.328125 L 962.355469 184.082031 L 948.132812 184.082031 Z M 948.132812 100.328125 "/>
<g clipPath={`url(#${id}-mp-key-clip-60)`}>
<path fill="currentColor" d="M 1137.761719 84 L 1151.984375 84 L 1151.984375 0.25 L 1137.761719 0.25 Z M 1137.761719 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-61)`}>
<path fill="currentColor" d="M 1160.410156 84 L 1174.632812 84 L 1174.632812 0.25 L 1160.410156 0.25 Z M 1160.410156 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-62)`}>
<path fill="currentColor" d="M 1137.761719 14.472656 L 1174.566406 14.472656 L 1174.566406 0.25 L 1137.761719 0.25 Z M 1137.761719 14.472656 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-63)`}>
<path fill="currentColor" d="M 1185.257812 14.472656 L 1224.324219 14.472656 L 1224.324219 0.25 L 1185.257812 0.25 Z M 1185.257812 14.472656 "/>
</g>
<path fill="currentColor" d="M 1160.410156 69.777344 L 1199.480469 69.777344 L 1199.480469 84 L 1160.410156 84 Z M 1160.410156 69.777344 "/>
<g clipPath={`url(#${id}-mp-key-clip-64)`}>
<path fill="currentColor" d="M 1185.257812 84 L 1199.480469 84 L 1199.480469 0.25 L 1185.257812 0.25 Z M 1185.257812 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-65)`}>
<path fill="currentColor" d="M 1210.101562 84 L 1224.324219 84 L 1224.324219 0.25 L 1210.101562 0.25 Z M 1210.101562 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-66)`}>
<path fill="currentColor" d="M 1234.59375 84 L 1248.816406 84 L 1248.816406 0.25 L 1234.59375 0.25 Z M 1234.59375 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-67)`}>
<path fill="currentColor" d="M 1304.125 84 L 1318.347656 84 L 1318.347656 0.25 L 1304.125 0.25 Z M 1304.125 84 "/>
</g>
<path fill="currentColor" d="M 1234.59375 69.777344 L 1318.34375 69.777344 L 1318.34375 84 L 1234.59375 84 Z M 1234.59375 69.777344 "/>
<g clipPath={`url(#${id}-mp-key-clip-68)`}>
<path fill="currentColor" d="M 1257.726562 61.285156 L 1271.949219 61.285156 L 1271.949219 0.25 L 1257.726562 0.25 Z M 1257.726562 61.285156 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-69)`}>
<path fill="currentColor" d="M 1280.992188 61.285156 L 1295.214844 61.285156 L 1295.214844 0.25 L 1280.992188 0.25 Z M 1280.992188 61.285156 "/>
</g>
<path fill="currentColor" d="M 1257.726562 47.0625 L 1295.214844 47.0625 L 1295.214844 61.285156 L 1257.726562 61.285156 Z M 1257.726562 47.0625 "/>
<path fill="currentColor" d="M 1304.125 100.328125 L 1318.34375 100.328125 L 1318.34375 184.082031 L 1304.125 184.082031 Z M 1304.125 100.328125 "/>
<path fill="currentColor" d="M 1234.59375 100.328125 L 1248.816406 100.328125 L 1248.816406 184.082031 L 1234.59375 184.082031 Z M 1234.59375 100.328125 "/>
<path fill="currentColor" d="M 1318.34375 114.550781 L 1234.59375 114.550781 L 1234.59375 100.328125 L 1318.34375 100.328125 Z M 1318.34375 114.550781 "/>
<path fill="currentColor" d="M 1280.992188 123.046875 L 1295.214844 123.046875 L 1295.214844 184.082031 L 1280.992188 184.082031 Z M 1280.992188 123.046875 "/>
<path fill="currentColor" d="M 1257.726562 123.046875 L 1271.949219 123.046875 L 1271.949219 184.082031 L 1257.726562 184.082031 Z M 1257.726562 123.046875 "/>
<path fill="currentColor" d="M 1295.214844 137.265625 L 1257.726562 137.265625 L 1257.726562 123.046875 L 1295.214844 123.046875 Z M 1295.214844 137.265625 "/>
<path fill="currentColor" d="M 1210.101562 100.328125 L 1224.324219 100.328125 L 1224.324219 184.082031 L 1210.101562 184.082031 Z M 1210.101562 100.328125 "/>
<path fill="currentColor" d="M 1187.449219 100.328125 L 1201.671875 100.328125 L 1201.671875 184.082031 L 1187.449219 184.082031 Z M 1187.449219 100.328125 "/>
<path fill="currentColor" d="M 1224.324219 184.082031 L 1187.515625 184.082031 L 1187.515625 169.859375 L 1224.324219 169.859375 Z M 1224.324219 184.082031 "/>
<path fill="currentColor" d="M 1176.828125 184.082031 L 1137.761719 184.082031 L 1137.761719 169.859375 L 1176.828125 169.859375 Z M 1176.828125 184.082031 "/>
<path fill="currentColor" d="M 1201.671875 114.550781 L 1162.605469 114.550781 L 1162.605469 100.328125 L 1201.671875 100.328125 Z M 1201.671875 114.550781 "/>
<path fill="currentColor" d="M 1162.605469 100.328125 L 1176.828125 100.328125 L 1176.828125 184.082031 L 1162.605469 184.082031 Z M 1162.605469 100.328125 "/>
<path fill="currentColor" d="M 1137.761719 100.328125 L 1151.984375 100.328125 L 1151.984375 184.082031 L 1137.761719 184.082031 Z M 1137.761719 100.328125 "/>
<g clipPath={`url(#${id}-mp-key-clip-70)`}>
<path fill="currentColor" d="M 1327.390625 84 L 1341.609375 84 L 1341.609375 0.25 L 1327.390625 0.25 Z M 1327.390625 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-71)`}>
<path fill="currentColor" d="M 1350.039062 84 L 1364.261719 84 L 1364.261719 0.25 L 1350.039062 0.25 Z M 1350.039062 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-72)`}>
<path fill="currentColor" d="M 1327.390625 14.472656 L 1364.195312 14.472656 L 1364.195312 0.25 L 1327.390625 0.25 Z M 1327.390625 14.472656 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-73)`}>
<path fill="currentColor" d="M 1374.882812 14.472656 L 1413.949219 14.472656 L 1413.949219 0.25 L 1374.882812 0.25 Z M 1374.882812 14.472656 "/>
</g>
<path fill="currentColor" d="M 1350.039062 69.777344 L 1389.105469 69.777344 L 1389.105469 84 L 1350.039062 84 Z M 1350.039062 69.777344 "/>
<g clipPath={`url(#${id}-mp-key-clip-74)`}>
<path fill="currentColor" d="M 1374.882812 84 L 1389.105469 84 L 1389.105469 0.25 L 1374.882812 0.25 Z M 1374.882812 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-75)`}>
<path fill="currentColor" d="M 1399.726562 84 L 1413.949219 84 L 1413.949219 0.25 L 1399.726562 0.25 Z M 1399.726562 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-76)`}>
<path fill="currentColor" d="M 1424.222656 84 L 1438.441406 84 L 1438.441406 0.25 L 1424.222656 0.25 Z M 1424.222656 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-77)`}>
<path fill="currentColor" d="M 1493.75 84 L 1507.972656 84 L 1507.972656 0.25 L 1493.75 0.25 Z M 1493.75 84 "/>
</g>
<path fill="currentColor" d="M 1424.222656 69.777344 L 1507.972656 69.777344 L 1507.972656 84 L 1424.222656 84 Z M 1424.222656 69.777344 "/>
<g clipPath={`url(#${id}-mp-key-clip-78)`}>
<path fill="currentColor" d="M 1447.355469 61.285156 L 1461.574219 61.285156 L 1461.574219 0.25 L 1447.355469 0.25 Z M 1447.355469 61.285156 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-79)`}>
<path fill="currentColor" d="M 1470.617188 61.285156 L 1484.839844 61.285156 L 1484.839844 0.25 L 1470.617188 0.25 Z M 1470.617188 61.285156 "/>
</g>
<path fill="currentColor" d="M 1447.351562 47.0625 L 1484.839844 47.0625 L 1484.839844 61.285156 L 1447.351562 61.285156 Z M 1447.351562 47.0625 "/>
<path fill="currentColor" d="M 1493.75 100.328125 L 1507.972656 100.328125 L 1507.972656 184.082031 L 1493.75 184.082031 Z M 1493.75 100.328125 "/>
<path fill="currentColor" d="M 1424.222656 100.328125 L 1438.441406 100.328125 L 1438.441406 184.082031 L 1424.222656 184.082031 Z M 1424.222656 100.328125 "/>
<path fill="currentColor" d="M 1507.972656 114.550781 L 1424.222656 114.550781 L 1424.222656 100.328125 L 1507.972656 100.328125 Z M 1507.972656 114.550781 "/>
<path fill="currentColor" d="M 1470.617188 123.046875 L 1484.839844 123.046875 L 1484.839844 184.082031 L 1470.617188 184.082031 Z M 1470.617188 123.046875 "/>
<path fill="currentColor" d="M 1447.351562 123.046875 L 1461.574219 123.046875 L 1461.574219 184.082031 L 1447.351562 184.082031 Z M 1447.351562 123.046875 "/>
<path fill="currentColor" d="M 1484.839844 137.265625 L 1447.351562 137.265625 L 1447.351562 123.046875 L 1484.839844 123.046875 Z M 1484.839844 137.265625 "/>
<path fill="currentColor" d="M 1399.726562 100.328125 L 1413.949219 100.328125 L 1413.949219 184.082031 L 1399.726562 184.082031 Z M 1399.726562 100.328125 "/>
<path fill="currentColor" d="M 1377.078125 100.328125 L 1391.300781 100.328125 L 1391.300781 184.082031 L 1377.078125 184.082031 Z M 1377.078125 100.328125 "/>
<path fill="currentColor" d="M 1413.949219 184.082031 L 1377.144531 184.082031 L 1377.144531 169.859375 L 1413.949219 169.859375 Z M 1413.949219 184.082031 "/>
<path fill="currentColor" d="M 1366.453125 184.082031 L 1327.386719 184.082031 L 1327.386719 169.859375 L 1366.453125 169.859375 Z M 1366.453125 184.082031 "/>
<path fill="currentColor" d="M 1391.300781 114.550781 L 1352.234375 114.550781 L 1352.234375 100.328125 L 1391.300781 100.328125 Z M 1391.300781 114.550781 "/>
<path fill="currentColor" d="M 1352.234375 100.328125 L 1366.453125 100.328125 L 1366.453125 184.082031 L 1352.234375 184.082031 Z M 1352.234375 100.328125 "/>
<path fill="currentColor" d="M 1327.390625 100.328125 L 1341.609375 100.328125 L 1341.609375 184.082031 L 1327.390625 184.082031 Z M 1327.390625 100.328125 "/>
<g clipPath={`url(#${id}-mp-key-clip-80)`}>
<path fill="currentColor" d="M 1517.015625 84 L 1531.238281 84 L 1531.238281 0.25 L 1517.015625 0.25 Z M 1517.015625 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-81)`}>
<path fill="currentColor" d="M 1539.664062 84 L 1553.886719 84 L 1553.886719 0.25 L 1539.664062 0.25 Z M 1539.664062 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-82)`}>
<path fill="currentColor" d="M 1517.015625 14.472656 L 1553.820312 14.472656 L 1553.820312 0.25 L 1517.015625 0.25 Z M 1517.015625 14.472656 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-83)`}>
<path fill="currentColor" d="M 1564.511719 14.472656 L 1603.578125 14.472656 L 1603.578125 0.25 L 1564.511719 0.25 Z M 1564.511719 14.472656 "/>
</g>
<path fill="currentColor" d="M 1539.664062 69.777344 L 1578.730469 69.777344 L 1578.730469 84 L 1539.664062 84 Z M 1539.664062 69.777344 "/>
<g clipPath={`url(#${id}-mp-key-clip-84)`}>
<path fill="currentColor" d="M 1564.511719 84 L 1578.730469 84 L 1578.730469 0.25 L 1564.511719 0.25 Z M 1564.511719 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-85)`}>
<path fill="currentColor" d="M 1589.355469 84 L 1603.574219 84 L 1603.574219 0.25 L 1589.355469 0.25 Z M 1589.355469 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-86)`}>
<path fill="currentColor" d="M 1613.847656 84 L 1628.070312 84 L 1628.070312 0.25 L 1613.847656 0.25 Z M 1613.847656 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-87)`}>
<path fill="currentColor" d="M 1683.378906 84 L 1697.597656 84 L 1697.597656 0.25 L 1683.378906 0.25 Z M 1683.378906 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-88)`}>
<path fill="currentColor" d="M 1613.847656 84 L 1697.597656 84 L 1697.597656 69.777344 L 1613.847656 69.777344 Z M 1613.847656 84 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-89)`}>
<path fill="currentColor" d="M 1636.980469 61.285156 L 1651.203125 61.285156 L 1651.203125 0.25 L 1636.980469 0.25 Z M 1636.980469 61.285156 "/>
</g>
<g clipPath={`url(#${id}-mp-key-clip-90)`}>
<path fill="currentColor" d="M 1660.246094 61.285156 L 1674.46875 61.285156 L 1674.46875 0.25 L 1660.246094 0.25 Z M 1660.246094 61.285156 "/>
</g>
<path fill="currentColor" d="M 1636.980469 47.0625 L 1674.46875 47.0625 L 1674.46875 61.285156 L 1636.980469 61.285156 Z M 1636.980469 47.0625 "/>
<g clipPath={`url(#${id}-mp-key-clip-91)`}>
<path fill="currentColor" d="M 1683.378906 184.082031 L 1697.597656 184.082031 L 1697.597656 100.328125 L 1683.378906 100.328125 Z M 1683.378906 184.082031 "/>
</g>
<path fill="currentColor" d="M 1613.847656 100.328125 L 1628.070312 100.328125 L 1628.070312 184.082031 L 1613.847656 184.082031 Z M 1613.847656 100.328125 "/>
<g clipPath={`url(#${id}-mp-key-clip-92)`}>
<path fill="currentColor" d="M 1613.847656 114.550781 L 1697.597656 114.550781 L 1697.597656 100.328125 L 1613.847656 100.328125 Z M 1613.847656 114.550781 "/>
</g>
<path fill="currentColor" d="M 1660.246094 123.046875 L 1674.46875 123.046875 L 1674.46875 184.082031 L 1660.246094 184.082031 Z M 1660.246094 123.046875 "/>
<path fill="currentColor" d="M 1636.980469 123.046875 L 1651.203125 123.046875 L 1651.203125 184.082031 L 1636.980469 184.082031 Z M 1636.980469 123.046875 "/>
<path fill="currentColor" d="M 1674.46875 137.265625 L 1636.980469 137.265625 L 1636.980469 123.046875 L 1674.46875 123.046875 Z M 1674.46875 137.265625 "/>
<path fill="currentColor" d="M 1589.355469 100.328125 L 1603.578125 100.328125 L 1603.578125 184.082031 L 1589.355469 184.082031 Z M 1589.355469 100.328125 "/>
<path fill="currentColor" d="M 1566.703125 100.328125 L 1580.925781 100.328125 L 1580.925781 184.082031 L 1566.703125 184.082031 Z M 1566.703125 100.328125 "/>
<path fill="currentColor" d="M 1603.574219 184.082031 L 1566.769531 184.082031 L 1566.769531 169.859375 L 1603.574219 169.859375 Z M 1603.574219 184.082031 "/>
<path fill="currentColor" d="M 1556.082031 184.082031 L 1517.015625 184.082031 L 1517.015625 169.859375 L 1556.082031 169.859375 Z M 1556.082031 184.082031 "/>
<path fill="currentColor" d="M 1580.925781 114.550781 L 1541.859375 114.550781 L 1541.859375 100.328125 L 1580.925781 100.328125 Z M 1580.925781 114.550781 "/>
<path fill="currentColor" d="M 1541.859375 100.328125 L 1556.082031 100.328125 L 1556.082031 184.082031 L 1541.859375 184.082031 Z M 1541.859375 100.328125 "/>
<path fill="currentColor" d="M 1517.015625 100.328125 L 1531.238281 100.328125 L 1531.238281 184.082031 L 1517.015625 184.082031 Z M 1517.015625 100.328125 "/>
    </>
  );
}
