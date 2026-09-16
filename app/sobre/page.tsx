import type { Metadata } from "next";
import Image from "next/image";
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
        <p className="font-display text-2xl text-foreground sm:text-3xl">
          {studio.tagline}
        </p>
        <PatternDivider scale={0.3} className="max-w-[220px]" />
      </header>

      <section className="flex flex-col gap-6 text-base leading-relaxed text-foreground sm:text-lg">
        {studio.manifesto.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </section>

      <section>
        <h2 className="font-display mb-6 text-sm uppercase tracking-wide text-foreground/60">
          Serviços
        </h2>
        <div className="flex flex-wrap gap-x-8 gap-y-2">
          {studio.services.map((service) => (
            <span key={service} className="font-display text-lg text-foreground">
              {service}
            </span>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-display mb-6 text-sm uppercase tracking-wide text-foreground/60">
          Equipe
        </h2>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          {studio.founders.map((founder) => (
            <div key={founder.cau} className="flex flex-col gap-1">
              <div className="relative mb-3 aspect-square w-24 overflow-hidden rounded-full bg-foreground/10">
                <Image
                  src={founder.photo}
                  alt={founder.name}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>
              <p className="font-display text-lg text-foreground">
                {founder.name}
              </p>
              <p className="text-sm text-foreground/60">Arquiteto</p>
              <p className="text-sm text-foreground/60">CAU {founder.cau}</p>
            </div>
          ))}
        </div>
      </section>

      <Link
        href="/contato"
        className="font-display text-sm tracking-wide text-accent hover:text-foreground"
      >
        Vamos conversar →
      </Link>
    </div>
  );
}
