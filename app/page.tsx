import Link from "next/link";
import Capa from "@/components/Capa";
import { autor, brl, faq, livros, menorPreco, nomeFormato } from "@/lib/livros";

const confianca = [
  { t: "Pix e cartão", d: "Pagamento seguro, direto com o autor" },
  { t: "E-book na hora", d: "Link de download logo após o pagamento" },
  { t: "Livro físico", d: "Enviado para todo o Brasil" },
];

export default function Home() {
  const destaque = livros.find((l) => l.destaque) ?? livros[0];

  return (
    <>
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 md:grid-cols-2 md:py-20">
        <div>
          <p className="mb-4 text-sm uppercase tracking-[0.25em] text-destaque">Escritor</p>
          <h1 className="text-5xl font-semibold leading-[1.05] sm:text-6xl">{autor.chamada}</h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-tinta-2">
            Romances e histórias de {autor.nome}. Compre direto com o autor e receba em casa ou
            leia agora mesmo no e-book.
          </p>

          <div className="mt-8 max-w-md rounded-lg border border-borda/50 bg-white/60 p-4">
            <p className="text-xs uppercase tracking-widest text-tinta-2">Lançamento</p>
            <p className="mt-1 font-serif text-xl font-semibold">{destaque.titulo}</p>
            <p className="mt-1 text-sm text-tinta-2">
              {destaque.formatos.map((f) => `${nomeFormato(f.tipo)} ${brl(f.preco)}`).join(" · ")}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href={`/livros/${destaque.slug}`}
                className="rounded-md bg-destaque px-6 py-3 font-semibold text-white transition hover:bg-destaque-2"
              >
                Comprar
              </Link>
              <Link
                href="/#livros"
                className="rounded-md border border-borda px-6 py-3 font-semibold transition hover:border-destaque hover:text-destaque"
              >
                Ver todos os livros
              </Link>
            </div>
          </div>
        </div>
        <div className="mx-auto w-56 text-[1.1rem] sm:w-64 md:w-72">
          <Capa livro={destaque} prioridade decorativa />
        </div>
      </section>

      {/* Faixa de confiança */}
      <section aria-label="Como funciona" className="border-y border-linha bg-papel-2">
        <ul className="mx-auto grid max-w-6xl gap-6 px-5 py-8 sm:grid-cols-3">
          {confianca.map((c) => (
            <li key={c.t} className="text-center sm:text-left">
              <p className="font-serif text-lg font-semibold">{c.t}</p>
              <p className="text-sm text-tinta-2">{c.d}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Catálogo */}
      <section id="livros" className="mx-auto max-w-6xl scroll-mt-28 px-5 pt-16">
        <div className="mb-10 flex items-end justify-between border-b border-linha pb-4">
          <h2 className="text-3xl font-semibold">Livros</h2>
          <span className="text-sm text-tinta-2">{livros.length} títulos</span>
        </div>
        <ul className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {livros.map((l) => (
            <li key={l.slug} className="flex flex-col">
              <Link href={`/livros/${l.slug}`} className="group block">
                <div className="mx-auto w-48 text-[0.9rem] transition duration-300 group-hover:-translate-y-1">
                  <Capa livro={l} decorativa />
                </div>
                <h3 className="mt-5 text-xl font-semibold group-hover:text-destaque">{l.titulo}</h3>
              </Link>
              <div className="mt-2 flex flex-wrap gap-2">
                {l.formatos.map((f) => (
                  <span
                    key={f.tipo}
                    className="rounded-full border border-borda/60 px-2.5 py-0.5 text-xs text-tinta-2"
                  >
                    {nomeFormato(f.tipo)}
                  </span>
                ))}
              </div>
              <p className="mt-3 line-clamp-2 text-sm text-tinta-2">{l.sinopse}</p>
              <div className="mt-4 flex items-center justify-between">
                <p className="text-sm font-semibold text-destaque">a partir de {brl(menorPreco(l))}</p>
                <Link
                  href={`/livros/${l.slug}`}
                  className="rounded-md bg-destaque px-4 py-2 text-sm font-semibold text-white transition hover:bg-destaque-2"
                >
                  Ver livro
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Sobre */}
      <section className="mx-auto mt-24 grid max-w-5xl items-center gap-10 px-5 md:grid-cols-[14rem_1fr]">
        <div
          role="img"
          aria-label="Foto do autor (a ser adicionada)"
          className="mx-auto flex aspect-square w-48 items-center justify-center rounded-full bg-papel-2 text-center text-sm text-tinta-2 md:w-full"
        >
          Foto do autor
        </div>
        <div>
          <h2 className="text-3xl font-semibold">Sobre o autor</h2>
          <p className="mt-4 text-lg leading-relaxed text-tinta-2">{autor.bio}</p>
          <Link href="/sobre" className="mt-4 inline-block font-semibold text-destaque hover:underline">
            Ler mais →
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto mt-24 max-w-3xl px-5">
        <h2 className="text-3xl font-semibold">Perguntas frequentes</h2>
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
      <section className="mx-auto mt-20 max-w-3xl rounded-lg bg-papel-2 px-6 py-10 text-center">
        <h2 className="text-2xl font-semibold">Receba novidades</h2>
        <p className="mt-2 text-tinta-2">Lançamentos, trechos inéditos e promoções.</p>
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
            className="flex-1 rounded-md border border-borda bg-white px-4 py-3 focus:border-destaque"
          />
          <button className="rounded-md bg-noite px-6 py-3 font-semibold text-papel transition hover:bg-destaque">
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
