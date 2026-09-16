import Image from "next/image";
import Link from "next/link";
import { studio } from "@/content/studio";
import PatternDivider from "./PatternDivider";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto px-6 pb-10 sm:px-10">
      <PatternDivider className="mx-auto mb-10 max-w-xs opacity-70" />
      <div className="mx-auto flex max-w-5xl flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-4">
          <Image
            src="/brand/logo-verde.png"
            alt="Meiembipe Arquitetos"
            width={280}
            height={70}
            className="h-auto w-40"
          />
          <p className="max-w-xs text-sm text-verde-escuro/70">
            {studio.contact.address}
          </p>
        </div>

        <nav className="flex flex-col gap-2 text-sm text-verde-escuro">
          <Link href="/" className="hover:text-terracota">
            Home
          </Link>
          <Link href="/projetos" className="hover:text-terracota">
            Projetos
          </Link>
          <Link href="/sobre" className="hover:text-terracota">
            Sobre
          </Link>
          <Link href="/contato" className="hover:text-terracota">
            Contato
          </Link>
        </nav>

        <div className="flex flex-col gap-2 text-sm text-verde-escuro">
          <a href={`mailto:${studio.contact.email}`} className="hover:text-terracota">
            {studio.contact.email}
          </a>
          <a
            href={studio.contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-terracota"
          >
            WhatsApp
          </a>
          <a
            href={studio.contact.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-terracota"
          >
            Instagram
          </a>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-5xl flex-col gap-2 border-t border-verde-escuro/10 pt-6 text-xs text-verde-escuro/60 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {studio.name}. Todos os direitos reservados.
        </p>
        <p>
          {studio.founders.map((f) => `${f.name} — CAU ${f.cau}`).join(" · ")}
        </p>
      </div>
    </footer>
  );
}
