import type { Metadata } from "next";
import { studio } from "@/content/studio";

export const metadata: Metadata = {
  title: "Contato",
  description: "Fale com a Meiembipe Arquitetos.",
};

export default function Contato() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-10 px-6 py-24 text-center sm:px-10">
      <p className="font-display text-2xl text-verde-escuro sm:text-3xl">
        Vamos conversar sobre o seu projeto.
      </p>

      <div className="flex flex-col items-center gap-4">
        <a
          href={studio.contact.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="w-64 rounded-full bg-verde-escuro px-6 py-3 text-sm text-off-white transition hover:bg-terracota"
        >
          WhatsApp
        </a>
        <a
          href={`mailto:${studio.contact.email}`}
          className="w-64 rounded-full border border-verde-escuro/30 px-6 py-3 text-sm text-verde-escuro transition hover:bg-verde-escuro hover:text-off-white"
        >
          {studio.contact.email}
        </a>
        <a
          href={studio.contact.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="w-64 rounded-full border border-verde-escuro/30 px-6 py-3 text-sm text-verde-escuro transition hover:bg-verde-escuro hover:text-off-white"
        >
          Instagram
        </a>
      </div>

      <p className="max-w-sm text-sm text-verde-escuro/60">
        {studio.contact.address}
      </p>
    </div>
  );
}
