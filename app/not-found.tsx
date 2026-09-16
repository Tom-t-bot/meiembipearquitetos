import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 py-24 text-center">
      <p className="font-display text-2xl text-verde-escuro">
        Página não encontrada.
      </p>
      <Link
        href="/"
        className="rounded-full border border-verde-escuro/30 px-6 py-3 text-sm text-verde-escuro transition hover:bg-verde-escuro hover:text-off-white"
      >
        Voltar para o início
      </Link>
    </div>
  );
}
