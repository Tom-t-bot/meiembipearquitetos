"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import MenuOverlay from "./MenuOverlay";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between bg-off-white px-6 py-5 sm:px-10">
      <Link href="/" className="block w-40 sm:w-48">
        <Image
          src="/brand/logo-verde.png"
          alt="Meiembipe Arquitetos"
          width={420}
          height={100}
          className="h-auto w-full"
          priority
        />
      </Link>
      <button
        onClick={() => setOpen(true)}
        aria-label="Abrir menu"
        className="grid grid-cols-2 gap-1 p-2"
      >
        {Array.from({ length: 4 }).map((_, i) => (
          <span key={i} className="h-1.5 w-1.5 rounded-full bg-verde-escuro" />
        ))}
      </button>
      <MenuOverlay open={open} onClose={() => setOpen(false)} />
    </header>
  );
}
