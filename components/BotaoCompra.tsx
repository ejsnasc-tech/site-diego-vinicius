import Link from "next/link";
import type { Livro } from "@/lib/livros";
import { brl, nomeFormato } from "@/lib/livros";

export default function BotaoCompra({ livro }: { livro: Livro }) {
  return (
    <div className="space-y-3">
      {livro.formatos.map((f) => (
        <div
          key={f.tipo}
          className="flex items-center justify-between gap-4 rounded-md border border-borda/60 bg-white/70 px-4 py-3"
        >
          <div>
            <p className="font-medium">{nomeFormato(f.tipo)}</p>
            <p className="text-lg font-semibold text-destaque">{brl(f.preco)}</p>
          </div>
          {livro.linkCompra ? (
            <a
              href={livro.linkCompra}
              className="rounded-md bg-destaque px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-destaque-2"
            >
              Comprar
            </a>
          ) : (
            <span className="rounded-md border border-borda/60 px-5 py-2.5 text-sm font-medium text-tinta-2">
              Em breve
            </span>
          )}
        </div>
      ))}
      <p className="text-xs text-tinta-2">
        Pagamento por Pix ou cartão. Compra direta com o autor.{" "}
        <Link href="/trocas-e-devolucoes" className="underline hover:text-destaque">
          Política de trocas
        </Link>
      </p>
    </div>
  );
}
