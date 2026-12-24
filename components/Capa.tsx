import type { Livro } from "@/lib/livros";

/** Foto do livro. decorativa=true quando o título já aparece em texto ao lado. */
export default function Capa({
  livro,
  className = "",
  prioridade = false,
  decorativa = false,
}: {
  livro: Livro;
  className?: string;
  prioridade?: boolean;
  decorativa?: boolean;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={livro.imagem}
      alt={decorativa ? "" : `Livro ${livro.titulo}, de Diego Vinicius`}
      width={900}
      height={1300}
      loading={prioridade ? "eager" : "lazy"}
      fetchPriority={prioridade ? "high" : "auto"}
      className={`aspect-[9/13] w-full rounded-2xl object-cover shadow-xl ring-1 ring-black/10 ${className}`}
    />
  );
}
