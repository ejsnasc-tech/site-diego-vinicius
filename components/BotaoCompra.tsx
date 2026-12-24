import Link from "next/link";
import type { Livro } from "@/lib/livros";
import { brl, nomeFormato } from "@/lib/livros";

export default function BotaoCompra({ livro, escuro = false }: { livro: Livro; escuro?: boolean }) {
  const caixa = escuro
    ? "border-white/20 bg-white/5 text-papel"
    : "border-borda/40 bg-white/70 text-tinta";
  const nota = escuro ? "text-papel/70" : "text-tinta-2";

  return (
    <div className="space-y-3">
      {livro.formatos.map((f) => (
        <div
          key={f.tipo}
          className={`flex items-center justify-between gap-4 rounded-xl border px-4 py-3 ${caixa}`}
        >
          <div>
            <p className="font-medium">{nomeFormato(f.tipo)}</p>
            <p className={`text-lg font-bold ${escuro ? "text-sol" : "text-destaque"}`}>
              {!livro.linkCompra ? "Em breve" : f.preco !== undefined ? brl(f.preco) : "Preço em breve"}
            </p>
          </div>
          {livro.linkCompra ? (
            <a
              href={livro.linkCompra}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-sol px-6 py-2.5 text-sm font-bold text-noite transition hover:bg-sol-2"
            >
              Comprar
            </a>
          ) : (
            <span className="rounded-full border border-current/30 px-5 py-2.5 text-sm font-medium opacity-80">
              Em breve
            </span>
          )}
        </div>
      ))}
      <p className={`text-xs ${nota}`}>
        Pagamento por Pix ou cartão. Compra direta com o autor.{" "}
        <Link href="/trocas-e-devolucoes" className="underline hover:text-sol">
          Política de trocas
        </Link>
      </p>
    </div>
  );
}
