import Link from "next/link";
import { autor } from "@/lib/livros";

const link = "text-papel/80 hover:text-sol";
const icone =
  "flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-papel/90 transition hover:border-sol hover:text-sol";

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
          <p className="text-sm">
            <a href={`mailto:${autor.email}`} className={link}>
              {autor.email}
            </a>
          </p>
          <div className="mt-4 flex gap-3">
            {autor.instagram && (
              <a
                href={`https://instagram.com/${autor.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram @${autor.instagram}`}
                title="Instagram"
                className={icone}
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
            )}
            {autor.facebook && (
              <a
                href={autor.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                title="Facebook"
                className={icone}
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M14 8h2.2V4.5H13.5C11 4.5 9.5 6 9.5 8.5V11H7v3.5h2.5V21H13v-6.5h2.6l.4-3.5h-3V8.9c0-.6.3-.9 1-.9z" />
                </svg>
              </a>
            )}
            {autor.whatsapp && (
              <a
                href={`https://wa.me/${autor.whatsapp}?text=${encodeURIComponent("Olá, Diego! Vim pelo seu site.")}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                title="WhatsApp"
                className={icone}
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" />
                  <path d="M9 8c0 4 3 7 7 7l1-1.6-2.1-1-1 .8c-1-.4-1.9-1.3-2.3-2.3l.8-1-1-2.1z" fill="currentColor" stroke="none" />
                </svg>
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-papel/60">
        © {new Date().getFullYear()} {autor.nome}. Todos os direitos reservados.
      </div>
    </footer>
  );
}
