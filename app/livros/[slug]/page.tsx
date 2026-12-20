import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BotaoCompra from "@/components/BotaoCompra";
import Capa from "@/components/Capa";
import JsonLd from "@/components/JsonLd";
import { SITE_URL, autor, livros } from "@/lib/livros";

export function generateStaticParams() {
  return livros.map((l) => ({ slug: l.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const livro = livros.find((l) => l.slug === slug);
  if (!livro) return {};
  const url = `/livros/${livro.slug}`;
  return {
    title: livro.titulo,
    description: livro.sinopse,
    alternates: { canonical: url },
    openGraph: {
      type: "book",
      url,
      title: livro.titulo,
      description: livro.sinopse,
      images: [{ url: livro.imagem, width: 960, height: 1280 }],
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function LivroPage({ params }: Props) {
  const { slug } = await params;
  const livro = livros.find((l) => l.slug === slug);
  if (!livro) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: livro.titulo,
    description: livro.sinopse,
    inLanguage: "pt-BR",
    url: `${SITE_URL}/livros/${livro.slug}`,
    author: { "@type": "Person", name: autor.nome },
    image: `${SITE_URL}${livro.imagem}`,
    ...(livro.paginas ? { numberOfPages: livro.paginas } : {}),
    ...(livro.ano ? { datePublished: String(livro.ano) } : {}),
    ...(livro.isbn ? { isbn: livro.isbn } : {}),
    workExample: livro.formatos.map((f) => ({
      "@type": "Book",
      bookFormat: f.tipo === "ebook" ? "https://schema.org/EBook" : "https://schema.org/Paperback",
      ...(f.preco !== undefined
        ? {
            offers: {
              "@type": "Offer",
              price: f.preco.toFixed(2),
              priceCurrency: "BRL",
              availability: livro.linkCompra
                ? "https://schema.org/InStock"
                : "https://schema.org/PreOrder",
              url: `${SITE_URL}/livros/${livro.slug}`,
            },
          }
        : {}),
    })),
  };

  const ficha: [string, string][] = [
    ["Autor", autor.nome],
    ...(livro.ano ? ([["Ano", String(livro.ano)]] as [string, string][]) : []),
    ...(livro.paginas ? ([["Páginas", String(livro.paginas)]] as [string, string][]) : []),
    ...(livro.isbn ? ([["ISBN", livro.isbn]] as [string, string][]) : []),
    ["Idioma", "Português"],
  ];

  return (
    <article className="mx-auto max-w-5xl px-5 py-12">
      <JsonLd data={jsonLd} />
      <Link href="/#livros" className="text-sm text-tinta-2 hover:text-destaque">
        ← Todos os livros
      </Link>

      <div className="mt-8 grid gap-12 md:grid-cols-[20rem_1fr]">
        <div className="mx-auto w-64 md:w-full">
          <Capa livro={livro} prioridade className="shadow-[0_24px_50px_-12px_rgba(28,10,3,0.5)]" />
        </div>

        <div>
          <h1 className="font-display text-4xl uppercase leading-tight sm:text-5xl">{livro.titulo}</h1>
          <p className="mt-2 text-lg text-tinta-2">por {autor.nome}</p>
          {livro.subtitulo && <p className="mt-1 text-lg text-tinta-2">{livro.subtitulo}</p>}

          <div className="mt-6 max-w-md">
            <BotaoCompra livro={livro} />
          </div>

          <h2 className="mt-10 font-display text-2xl uppercase">Sobre o livro</h2>
          <p className="mt-3 text-lg leading-relaxed">{livro.sinopse}</p>

          {livro.trecho && (
            <blockquote className="mt-6 border-l-4 border-sol pl-4 text-lg italic text-tinta-2">
              {livro.trecho}
            </blockquote>
          )}

          <h2 className="mt-10 font-display text-2xl uppercase">Ficha técnica</h2>
          <dl className="mt-3 grid max-w-sm grid-cols-[8rem_1fr] gap-y-2 text-sm">
            {ficha.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="text-tinta-2">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </article>
  );
}
