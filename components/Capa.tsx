import type { Livro } from "@/lib/livros";

const sombra = "shadow-[0_18px_40px_-12px_rgba(35,26,20,0.45)]";

/**
 * Capa do livro. Usa a imagem real se existir; senão desenha uma capa de exemplo.
 * decorativa=true quando o título já aparece em texto ao lado (evita leitura dupla).
 */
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
  if (livro.imagem) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={livro.imagem}
        alt={decorativa ? "" : `Capa do livro ${livro.titulo}`}
        width={600}
        height={900}
        loading={prioridade ? "eager" : "lazy"}
        fetchPriority={prioridade ? "high" : "auto"}
        className={`aspect-[2/3] w-full rounded-sm object-cover ${sombra} ${className}`}
      />
    );
  }
  return (
    <div
      {...(decorativa
        ? { "aria-hidden": true }
        : { role: "img", "aria-label": `Capa do livro ${livro.titulo}` })}
      className={`relative flex aspect-[2/3] w-full flex-col justify-between overflow-hidden rounded-sm p-[9%] ${sombra} ${className}`}
      style={{
        background: `linear-gradient(155deg, ${livro.capa.de}, ${livro.capa.para})`,
        color: livro.capa.texto,
      }}
    >
      <span className="absolute inset-y-0 left-0 w-[5%] bg-black/20" aria-hidden />
      <span className="pl-[4%] text-[0.65em] uppercase tracking-[0.25em] opacity-80">
        Diego Vinicius
      </span>
      <span className="pl-[4%] font-serif text-[1.5em] font-semibold leading-tight">
        {livro.titulo}
      </span>
      <span className="pl-[4%] text-[0.6em] uppercase tracking-[0.25em] opacity-70">
        {livro.ano}
      </span>
    </div>
  );
}
