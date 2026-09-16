import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 py-24 text-center">
      <p className="font-display text-2xl text-foreground">
        Página não encontrada.
      </p>
      <Link
        href="/"
        className="rounded-full border border-foreground/30 px-6 py-3 text-sm text-foreground transition hover:bg-foreground hover:text-background"
      >
        Voltar para o início
      </Link>
    </div>
  );
}
