import Link from "next/link";
import { autor } from "@/lib/livros";

export default function Cabecalho() {
  return (
    <header className="sticky top-0 z-30 border-b border-linha bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5">
        <Link href="/" className="font-display text-xl uppercase tracking-wide">
          {autor.nome}
        </Link>
        <nav aria-label="Principal" className="flex items-center gap-4 text-sm sm:gap-7">
          <Link href="/#livros" className="hidden text-tinta-2 transition hover:text-destaque sm:inline">
            Livros
          </Link>
          <Link href="/sobre" className="text-tinta-2 transition hover:text-destaque">
            Sobre
          </Link>
          <Link href="/contato" className="text-tinta-2 transition hover:text-destaque">
            Contato
          </Link>
          <Link
            href="/livros/despertar-para-uma-vida-extraordinaria"
            className="rounded-full bg-sol px-4 py-2 font-semibold text-noite transition hover:bg-sol-2"
          >
            Comprar
          </Link>
        </nav>
      </div>
    </header>
  );
}
