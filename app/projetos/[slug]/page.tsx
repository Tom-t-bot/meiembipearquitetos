import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";
import { studio } from "@/content/studio";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.name,
    description: `${project.name} — projeto ${project.category.toLowerCase()} da Meiembipe Arquitetos.`,
    openGraph: { images: [project.cover] },
  };
}

export default async function ProjectDetail({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <div className="flex flex-col">
      <div className="px-6 pt-8 sm:px-10">
        <Link
          href="/projetos"
          className="text-sm text-verde-escuro/60 hover:text-terracota"
        >
          ← Projetos
        </Link>
      </div>

      <div className="relative mt-6 aspect-[16/10] w-full overflow-hidden sm:aspect-[16/8]">
        <Image
          src={project.cover}
          alt={project.name}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-6 py-12 sm:px-10">
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-3xl text-verde-escuro sm:text-4xl">
            {project.name}
          </h1>
          <p className="text-sm uppercase tracking-wide text-verde-escuro/60">
            {project.category}
          </p>
        </div>

        <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-y border-verde-escuro/10 py-6 text-sm sm:grid-cols-4">
          <div>
            <dt className="text-verde-escuro/50">Arquitetos</dt>
            <dd className="text-verde-escuro">
              {studio.founders.map((f) => f.name.split(" ")[0]).join(" & ")}
            </dd>
          </div>
          <div>
            <dt className="text-verde-escuro/50">Categoria</dt>
            <dd className="text-verde-escuro">{project.category}</dd>
          </div>
          <div>
            <dt className="text-verde-escuro/50">Status</dt>
            <dd className="text-verde-escuro">{project.status}</dd>
          </div>
        </dl>
      </div>

      {project.images.length > 1 && (
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-4 px-6 pb-16 sm:grid-cols-2 sm:px-10">
          {project.images.slice(1).map((src) => (
            <div key={src} className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={src}
                alt={project.name}
                fill
                sizes="(min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-col items-center gap-6 border-t border-verde-escuro/10 px-6 py-16 text-center sm:px-10">
        <p className="font-display text-xl text-verde-escuro">
          Gostou? Vamos criar o seu projeto.
        </p>
        <a
          href={studio.contact.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-verde-escuro px-6 py-3 text-sm text-off-white transition hover:bg-terracota"
        >
          Fale conosco
        </a>
      </div>

      <div className="flex items-center justify-between border-t border-verde-escuro/10 px-6 py-6 text-sm sm:px-10">
        <Link href={`/projetos/${prev.slug}`} className="text-verde-escuro hover:text-terracota">
          ← {prev.name}
        </Link>
        <Link href={`/projetos/${next.slug}`} className="text-verde-escuro hover:text-terracota">
          {next.name} →
        </Link>
      </div>
    </div>
  );
}
