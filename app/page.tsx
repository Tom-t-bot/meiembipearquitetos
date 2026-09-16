import Image from "next/image";
import Link from "next/link";
import { studio } from "@/content/studio";
import { projects } from "@/content/projects";
import PatternDivider from "@/components/PatternDivider";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative flex h-[85vh] min-h-[520px] items-end overflow-hidden">
        <Image
          src="/projects/cabral/cabral-01.webp"
          alt="Projeto Cabral, Meiembipe Arquitetos"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-verde-escuro/70 via-verde-escuro/10 to-transparent" />
        <div className="relative z-10 flex flex-col gap-3 px-6 pb-14 sm:px-10">
          <p className="font-display text-3xl text-off-white sm:text-5xl">
            {studio.name}
          </p>
          <p className="max-w-md text-base text-off-white/90 sm:text-lg">
            {studio.tagline}
          </p>
        </div>
      </section>

      <PatternDivider className="max-w-xs mx-auto mt-10" />

      {/* Philosophy teaser */}
      <section className="mx-auto flex max-w-2xl flex-col gap-6 px-6 py-16 text-center sm:px-10">
        <p className="text-lg leading-relaxed text-verde-escuro sm:text-xl">
          {studio.manifesto[0]}
        </p>
        <Link
          href="/sobre"
          className="font-display text-sm tracking-wide text-terracota hover:text-verde-escuro"
        >
          Conheça o estúdio →
        </Link>
      </section>

      {/* Featured projects */}
      <section className="px-6 pb-20 sm:px-10">
        <h2 className="font-display mb-8 text-xl text-verde-escuro sm:text-2xl">
          Projetos
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/projetos/${project.slug}`}
              className="group flex flex-col gap-3"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-verde-escuro/5">
                <Image
                  src={project.cover}
                  alt={project.name}
                  fill
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex items-baseline justify-between">
                <span className="font-display text-sm text-verde-escuro">
                  {project.name}
                </span>
                <span className="text-xs uppercase tracking-wide text-verde-escuro/60">
                  {project.category}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Services strip */}
      <section className="border-y border-verde-escuro/10 px-6 py-10 sm:px-10">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-x-10 gap-y-3">
          {studio.services.map((service) => (
            <span
              key={service}
              className="font-display text-sm text-verde-escuro sm:text-base"
            >
              {service}
            </span>
          ))}
        </div>
      </section>

      {/* CTA band */}
      <section className="flex flex-col items-center gap-6 px-6 py-20 text-center sm:px-10">
        <p className="font-display max-w-md text-xl text-verde-escuro sm:text-2xl">
          Vamos conversar sobre o seu projeto.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={studio.contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-verde-escuro px-6 py-3 text-sm text-off-white transition hover:bg-terracota"
          >
            WhatsApp
          </a>
          <a
            href={`mailto:${studio.contact.email}`}
            className="rounded-full border border-verde-escuro/30 px-6 py-3 text-sm text-verde-escuro transition hover:bg-verde-escuro hover:text-off-white"
          >
            {studio.contact.email}
          </a>
        </div>
      </section>
    </div>
  );
}
