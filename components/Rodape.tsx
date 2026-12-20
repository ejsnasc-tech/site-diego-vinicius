import Link from "next/link";
import { autor, livros } from "@/lib/livros";


export default function Rodape() {
  return (
    <footer className="mt-24 bg-noite text-papel">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-serif text-2xl font-semibold">{autor.nome}</p>
          <p className="mt-3 text-sm text-papel/70">{autor.chamada}</p>
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-papel/60">Livros</p>
          <ul className="space-y-2 text-sm">
            {livros.map((l) => (
              <li key={l.slug}>
                <Link href={`/livros/${l.slug}`} className="text-papel/85 hover:text-white">
                  {l.titulo}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-papel/60">Ajuda</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/trocas-e-devolucoes" className="text-papel/85 hover:text-white">Trocas e devoluções</Link></li>
            <li><Link href="/privacidade" className="text-papel/85 hover:text-white">Privacidade</Link></li>
            <li><Link href="/termos" className="text-papel/85 hover:text-white">Termos de uso</Link></li>
            <li><Link href="/contato" className="text-papel/85 hover:text-white">Contato</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-papel/60">Fale comigo</p>
          <p className="text-sm">
            <a href={`mailto:${autor.email}`} className="text-papel/85 hover:text-white">
              {autor.email}
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-papel/60">
        © {new Date().getFullYear()} {autor.nome}. Todos os direitos reservados.
      </div>
    </footer>
  );
}
