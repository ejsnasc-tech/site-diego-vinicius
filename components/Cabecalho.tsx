import Link from "next/link";
import { autor } from "@/lib/livros";

export default function Cabecalho() {
  return (
    <>
      <div className="bg-noite px-5 py-2 text-center text-xs text-papel sm:text-sm">
        Compre direto com o autor · Pix e cartão · E-book com entrega imediata
      </div>
      <header className="sticky top-0 z-30 border-b border-linha bg-papel/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
          <Link href="/" className="font-serif text-lg font-semibold tracking-tight sm:text-xl">
            {autor.nome}
          </Link>
          <nav aria-label="Principal" className="flex items-center gap-4 text-sm sm:gap-8">
            <Link href="/#livros" className="text-tinta-2 transition hover:text-destaque">
              Livros
            </Link>
            <Link href="/sobre" className="text-tinta-2 transition hover:text-destaque">
              Sobre
            </Link>
            <Link href="/contato" className="text-tinta-2 transition hover:text-destaque">
              Contato
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}
