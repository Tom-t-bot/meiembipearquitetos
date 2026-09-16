import Image from "next/image";
import { studio } from "@/content/studio";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 px-6 text-center">
      <Image
        src="/brand/logo-verde.png"
        alt={studio.name}
        width={420}
        height={100}
        priority
        className="h-auto w-full max-w-[420px]"
      />
      <p className="font-display max-w-md text-lg text-verde-escuro">
        {studio.tagline}
      </p>
      <p className="max-w-md text-sm tracking-wide text-verde-escuro/70">
        Novo site em construção.
      </p>
      <a
        href={studio.contact.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full border border-verde-escuro/30 px-6 py-2 text-sm text-verde-escuro transition hover:bg-verde-escuro hover:text-off-white"
      >
        Fale conosco
      </a>
    </div>
  );
}
