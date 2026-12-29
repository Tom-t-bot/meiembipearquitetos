"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import MenuOverlay from "./MenuOverlay";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 grid grid-cols-[1fr_auto_1fr] items-center bg-background px-6 py-5 sm:px-10">
      <div aria-hidden="true" />
      <Link href="/" className="block w-36 justify-self-center sm:w-48">
        <Image
          src="/brand/logo-verde.png"
          alt="Meiembipe Arquitetos"
          width={420}
          height={100}
          className="h-auto w-full dark:hidden"
          priority
        />
        <Image
          src="/brand/logo-off-white.png"
          alt="Meiembipe Arquitetos"
          width={420}
          height={100}
          className="hidden h-auto w-full dark:block"
          priority
        />
      </Link>
      <div className="flex items-center gap-3 justify-self-end">
        <ThemeToggle />
        <button
          onClick={() => setOpen(true)}
          aria-label="Abrir menu"
          className="grid grid-cols-2 gap-1 p-2"
        >
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i} className="h-1.5 w-1.5 rounded-full bg-foreground" />
          ))}
        </button>
      </div>
      <MenuOverlay open={open} onClose={() => setOpen(false)} />
    </header>
  );
}
