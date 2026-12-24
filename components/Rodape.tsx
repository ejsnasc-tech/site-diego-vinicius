import Link from "next/link";
import { autor } from "@/lib/livros";

const link = "text-papel/80 hover:text-sol";

export default function Rodape() {
  return (
    <footer className="bg-noite text-papel">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-3">
        <div>
          <p className="font-display text-2xl uppercase tracking-wide">{autor.nome}</p>
          <p className="mt-3 text-sm text-papel/70">Escritor</p>
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-sol">Ajuda</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/trocas-e-devolucoes" className={link}>Trocas e devoluções</Link></li>
            <li><Link href="/privacidade" className={link}>Privacidade</Link></li>
            <li><Link href="/termos" className={link}>Termos de uso</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-sol">Fale comigo</p>
          <ul className="space-y-2 text-sm">
            {autor.instagram && (
              <li>
                <a
                  href={`https://instagram.com/${autor.instagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={link}
                >
                  Instagram @{autor.instagram}
                </a>
              </li>
            )}
            {autor.whatsapp && (
              <li>
                <a
                  href={`https://wa.me/${autor.whatsapp}?text=${encodeURIComponent("Olá, Diego! Vim pelo seu site.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={link}
                >
                  WhatsApp
                </a>
              </li>
            )}
            <li>
              <a href={`mailto:${autor.email}`} className={link}>
                {autor.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-papel/60">
        © {new Date().getFullYear()} {autor.nome}. Todos os direitos reservados.
      </div>
    </footer>
  );
}
