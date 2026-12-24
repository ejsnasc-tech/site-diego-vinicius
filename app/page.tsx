import Link from "next/link";
import Capa from "@/components/Capa";
import Carrossel from "@/components/Carrossel";
import { autor, brl, faq, livros, menorPreco, nomeFormato } from "@/lib/livros";

const confianca = [
  { t: "Pix e cartão", d: "Pagamento seguro, direto com o autor" },
  { t: "Frete para todo o Brasil", d: "Calculado pelo CEP antes de pagar" },
  { t: "Compra direta", d: "Você fala com quem escreveu o livro" },
];

export default function Home() {
  const destaque = livros[0];

  return (
    <>
      {/* Destaque: painel creme, para a capa laranja do livro se destacar */}
      <section className="mx-auto max-w-6xl px-5 pt-8">
        <div className="grid items-center gap-8 overflow-hidden rounded-3xl border border-linha bg-papel-2 px-6 py-10 text-noite sm:px-12 md:grid-cols-[1.2fr_0.8fr] md:py-14">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em]">Novo livro</p>
            <h1 className="mt-3 font-display text-5xl uppercase leading-[0.98] sm:text-6xl">
              {destaque.titulo}
            </h1>
            <p className="mt-4 text-lg font-medium">por {autor.nome}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              {destaque.linkCompra ? (
                <a
                  href={destaque.linkCompra}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-noite px-7 py-3 font-bold text-white transition hover:bg-noite-2"
                >
                  Comprar agora
                </a>
              ) : (
                <Link
                  href={`/livros/${destaque.slug}`}
                  className="rounded-full bg-noite px-7 py-3 font-bold text-white transition hover:bg-noite-2"
                >
                  Comprar agora
                </Link>
              )}
              <Link
                href="/#sobre"
                className="rounded-full border-2 border-noite px-7 py-3 font-bold transition hover:bg-noite hover:text-white"
              >
                Conhecer o autor
              </Link>
            </div>
          </div>
          <div className="mx-auto w-60 sm:w-72">
            <Carrossel rotulo={`Capa e páginas de ${destaque.titulo}`}>
              <Capa
                livro={destaque}
                prioridade
                decorativa
                className="shadow-lg"
              />
              {(destaque.amostras ?? []).map((a, k) =>
                a.tipo === "imagem" ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={k}
                    src={a.src}
                    alt={a.alt}
                    width={900}
                    height={1300}
                    loading="lazy"
                    className="aspect-[9/13] w-full rounded-2xl object-cover shadow-lg ring-1 ring-black/10"
                  />
                ) : (
                  <figure
                    key={k}
                    className="flex aspect-[9/13] w-full flex-col justify-center rounded-2xl bg-white p-6 shadow-lg ring-1 ring-black/10"
                  >
                    <blockquote className="whitespace-pre-line text-base leading-relaxed text-tinta sm:text-lg">
                      {a.texto}
                    </blockquote>
                    <figcaption className="mt-4 text-sm font-semibold text-destaque">
                      {a.fonte ?? `${autor.nome}, ${destaque.titulo}`}
                    </figcaption>
                  </figure>
                ),
              )}
            </Carrossel>
          </div>
        </div>
      </section>

      {/* Vitrine de livros */}
      <section id="livros" className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-16">
        <h2 className="font-display text-3xl uppercase">Livros</h2>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {livros.map((l) => {
            const preco = menorPreco(l);
            return (
              <li key={l.slug} className="group flex flex-col">
                <Link href={`/livros/${l.slug}`} className="block">
                  <Capa
                    livro={l}
                    decorativa
                    className="shadow-[0_12px_28px_-10px_rgba(28,10,3,0.45)] transition duration-300 group-hover:-translate-y-1"
                  />
                  <h3 className="mt-4 text-xl leading-tight group-hover:text-destaque">{l.titulo}</h3>
                </Link>
                <p className="mt-1 text-sm text-tinta-2">
                  {l.formatos.map((f) => nomeFormato(f.tipo)).join(" · ")}
                </p>
                <p className="mt-2 text-lg font-bold">
                  {!l.linkCompra ? (
                    <span className="text-tinta-2">Em breve</span>
                  ) : preco !== undefined ? (
                    brl(preco)
                  ) : (
                    <span className="text-tinta-2">Preço em breve</span>
                  )}
                </p>
                <Link
                  href={`/livros/${l.slug}`}
                  className="mt-3 inline-block self-start rounded-full bg-sol px-5 py-2 text-sm font-bold text-noite transition hover:bg-sol-2"
                >
                  Ver livro
                </Link>
              </li>
            );
          })}
          <li className="flex min-h-48 items-center justify-center rounded-2xl border-2 border-dashed border-linha p-6 text-center text-sm text-tinta-2">
            Novos títulos em breve
          </li>
        </ul>
      </section>

      {/* Confiança */}
      <section aria-label="Como funciona" className="mx-auto mt-16 max-w-6xl px-5">
        <ul className="grid gap-4 rounded-2xl bg-papel-2 p-6 sm:grid-cols-3">
          {confianca.map((c) => (
            <li key={c.t}>
              <p className="font-display text-lg uppercase">{c.t}</p>
              <p className="text-sm text-tinta-2">{c.d}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Autor + história + sinopse (parte de baixo) */}
      <section id="sobre" className="mt-20 scroll-mt-20 bg-noite text-papel">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[0.8fr_1.2fr] md:py-20">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={autor.foto}
            alt={`Retrato de ${autor.nome}`}
            width={900}
            height={1600}
            loading="lazy"
            className="mx-auto aspect-[3/4] w-full max-w-sm rounded-2xl object-cover object-[50%_45%]"
          />
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sol">O autor</p>
            <h2 className="mt-2 font-display text-4xl uppercase sm:text-5xl">{autor.nome}</h2>
            <p className="mt-5 text-lg leading-relaxed text-papel/85">{autor.bio}</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto mt-20 max-w-3xl px-5">
        <h2 className="font-display text-3xl uppercase">Perguntas frequentes</h2>
        <div className="mt-6 divide-y divide-linha border-y border-linha">
          {faq.map((f) => (
            <details key={f.p} className="group py-4">
              <summary className="cursor-pointer list-none font-medium marker:hidden">
                <span className="mr-2 text-destaque group-open:hidden">+</span>
                <span className="mr-2 hidden text-destaque group-open:inline">−</span>
                {f.p}
              </summary>
              <p className="mt-2 pl-5 text-tinta-2">{f.r}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="mx-auto my-20 max-w-3xl rounded-2xl bg-papel-2 px-6 py-10 text-center">
        <h2 className="font-display text-2xl uppercase">Receba novidades</h2>
        <p className="mt-2 text-tinta-2">Lançamentos e promoções do autor.</p>
        <form
          action={`mailto:${autor.email}`}
          method="post"
          encType="text/plain"
          className="mx-auto mt-5 flex max-w-md flex-col gap-3 sm:flex-row"
        >
          <label htmlFor="email" className="sr-only">
            Seu e-mail
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="seu@email.com"
            className="flex-1 rounded-full border border-borda bg-white px-5 py-3 focus:border-destaque"
          />
          <button className="rounded-full bg-noite px-6 py-3 font-bold text-white transition hover:bg-noite-2">
            Quero receber
          </button>
        </form>
        <p className="mt-3 text-xs text-tinta-2">
          Ao enviar, você concorda com a{" "}
          <Link href="/privacidade" className="underline hover:text-destaque">
            Política de Privacidade
          </Link>
          .
        </p>
      </section>
    </>
  );
}
