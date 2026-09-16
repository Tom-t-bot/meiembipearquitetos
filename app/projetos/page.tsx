import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projetos",
  description: "Projetos residenciais, comerciais, de interiores e paisagismo assinados pela Meiembipe Arquitetos.",
};

export default function Projetos() {
  return (
    <div className="px-6 py-20 sm:px-10">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <p className="text-base leading-relaxed text-verde-escuro sm:text-lg">
          Cada projeto nasce do encontro entre o lugar, as pessoas e a
          paisagem. Abaixo, uma seleção do trabalho da Meiembipe.
        </p>
      </div>

      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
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
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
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
    </div>
  );
}
