"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { studio } from "@/content/studio";

const links = [
  { href: "/", label: "Home" },
  { href: "/projetos", label: "Projetos" },
  { href: "/sobre", label: "Sobre" },
  { href: "/contato", label: "Contato" },
] as const;

export default function MenuOverlay({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-off-white">
      <div className="flex items-center justify-end px-6 py-6 sm:px-10">
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Fechar menu"
          className="text-3xl text-verde-escuro"
        >
          &times;
        </button>
      </div>
      <nav className="flex flex-1 flex-col items-center justify-center gap-8">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={onClose}
            className="font-display text-3xl text-verde-escuro transition hover:text-terracota sm:text-4xl"
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center justify-center gap-6 pb-10 text-sm text-verde-escuro">
        <a
          href={studio.contact.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-terracota"
        >
          Instagram
        </a>
        <a
          href={studio.contact.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-terracota"
        >
          WhatsApp
        </a>
      </div>
    </div>
  );
}
