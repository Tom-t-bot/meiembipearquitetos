import Image from "next/image";
import Link from "next/link";
import { studio } from "@/content/studio";
import { projects } from "@/content/projects";
import PatternDivider from "@/components/PatternDivider";
import Wordmark from "@/components/Wordmark";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero — day shot in light mode, night shot in dark mode (both are
          the same Mamede facade angle, so the swap is a straight cut). */}
      <section className="relative flex h-[85vh] min-h-[520px] items-end overflow-hidden">
        <Image
          src="/projects/mamede/mamede-01.webp"
          alt="Projeto Casa RMA, Meiembipe Arquitetos"
          fill
          priority
          sizes="100vw"
          className="object-cover dark:hidden"
        />
        <Image
          src="/projects/mamede/mamede-02.webp"
          alt="Projeto Casa RMA, Meiembipe Arquitetos"
          fill
          priority
          sizes="100vw"
          className="hidden object-cover dark:block"
        />
        {/* Dark scrim always on — this is about photo legibility, not page
            theme. Wordmark and tagline do follow theme now, matching the
            pattern's light blue in dark mode. */}
        <div className="absolute inset-0 bg-gradient-to-t from-verde-escuro/70 via-verde-escuro/10 to-transparent" />
        <div className="relative z-10 flex flex-col gap-4 px-6 pb-14 sm:px-10">
          <Wordmark className="h-7 w-auto text-off-white dark:text-azul-suave sm:h-10" />
          <p className="max-w-md text-base text-off-white/90 dark:text-azul-suave sm:text-lg">
            {studio.tagline}
          </p>
        </div>
        {/* Brand pattern as a continuous vertical strip along the hero's
            edge, instead of a horizontal banner beneath it — the Greek-key
            weave at native scale (rotated 90°, not squeezed thin), rather
            than the diamond/chevron strip. Terracota in light mode,
            azul-suave in dark mode, matching the studio's own business-card
            pairing. Hidden below `sm`: at 202px native width it would
            swallow most of a phone screen and collide with the hero text. */}
        <div className="absolute inset-y-0 right-[50px] z-10 hidden sm:block">
          <PatternDivider
            orientation="vertical"
            scale={0.65}
            color="var(--color-terracota)"
            className="h-full dark:hidden"
          />
          <PatternDivider
            orientation="vertical"
            scale={0.65}
            color="var(--color-azul-suave)"
            className="hidden h-full dark:block"
          />
        </div>
      </section>

      {/* Philosophy teaser */}
      <section className="mx-auto flex max-w-2xl flex-col gap-6 px-6 py-20 text-center sm:px-10">
        <p className="text-lg leading-relaxed text-foreground sm:text-xl">
          {studio.manifesto[0]}
        </p>
        <Link
          href="/sobre"
          className="font-display text-sm tracking-wide text-accent hover:text-foreground"
        >
          Conheça o estúdio →
        </Link>
      </section>

      {/* Featured projects */}
      <section className="px-6 pb-20 sm:px-10">
        <h2 className="font-display mb-8 text-xl text-foreground sm:text-2xl">
          Projetos
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/projetos/${project.slug}`}
              className="group flex flex-col gap-3"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-foreground/5">
                <Image
                  src={project.cover}
                  alt={project.name}
                  fill
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex items-baseline justify-between">
                <span className="font-display text-sm text-foreground">
                  {project.name}
                </span>
                <span className="text-xs uppercase tracking-wide text-foreground/60">
                  {project.category}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Services strip */}
      <section className="border-y border-foreground/10 px-6 py-10 sm:px-10">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-x-10 gap-y-3">
          {studio.services.map((service) => (
            <span
              key={service}
              className="font-display text-sm text-foreground sm:text-base"
            >
              {service}
            </span>
          ))}
        </div>
      </section>

      {/* CTA band */}
      <section className="flex flex-col items-center gap-6 px-6 py-20 text-center sm:px-10">
        <p className="font-display max-w-md text-xl text-foreground sm:text-2xl">
          Vamos conversar sobre o seu projeto.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={studio.contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-foreground px-6 py-3 text-sm text-background transition hover:bg-accent"
          >
            WhatsApp
          </a>
          <a
            href={`mailto:${studio.contact.email}`}
            className="rounded-full border border-foreground/30 px-6 py-3 text-sm text-foreground transition hover:bg-foreground hover:text-background"
          >
            {studio.contact.email}
          </a>
        </div>
      </section>
    </div>
  );
}
