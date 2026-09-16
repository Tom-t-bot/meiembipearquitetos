import type { Metadata } from "next";
import Link from "next/link";
import { studio } from "@/content/studio";
import PatternDivider from "@/components/PatternDivider";

export const metadata: Metadata = {
  title: "Sobre",
  description: studio.tagline,
};

export default function Sobre() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-16 px-6 py-20 sm:px-10">
      <header className="flex flex-col gap-6">
        <p className="font-display text-2xl text-verde-escuro sm:text-3xl">
          {studio.tagline}
        </p>
        <PatternDivider className="max-w-[220px]" />
      </header>

      <section className="flex flex-col gap-6 text-base leading-relaxed text-verde-escuro sm:text-lg">
        {studio.manifesto.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </section>

      <section>
        <h2 className="font-display mb-6 text-sm uppercase tracking-wide text-verde-escuro/60">
          Serviços
        </h2>
        <div className="flex flex-wrap gap-x-8 gap-y-2">
          {studio.services.map((service) => (
            <span key={service} className="font-display text-lg text-verde-escuro">
              {service}
            </span>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-display mb-6 text-sm uppercase tracking-wide text-verde-escuro/60">
          Equipe
        </h2>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          {studio.founders.map((founder) => (
            <div key={founder.cau} className="flex flex-col gap-1">
              <div className="mb-3 aspect-square w-24 rounded-full bg-verde-escuro/10" />
              <p className="font-display text-lg text-verde-escuro">
                {founder.name}
              </p>
              <p className="text-sm text-verde-escuro/60">Arquiteto</p>
              <p className="text-sm text-verde-escuro/60">CAU {founder.cau}</p>
            </div>
          ))}
        </div>
      </section>

      <Link
        href="/contato"
        className="font-display text-sm tracking-wide text-terracota hover:text-verde-escuro"
      >
        Vamos conversar →
      </Link>
    </div>
  );
}
