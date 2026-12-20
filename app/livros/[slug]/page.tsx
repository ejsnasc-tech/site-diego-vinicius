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
      ...(livro.imagem ? { images: [{ url: livro.imagem, width: 600, height: 900 }] } : {}),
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
    numberOfPages: livro.paginas,
    datePublished: String(livro.ano),
    url: `${SITE_URL}/livros/${livro.slug}`,
    author: { "@type": "Person", name: autor.nome },
    ...(livro.imagem ? { image: `${SITE_URL}${livro.imagem}` } : {}),
    ...(livro.isbn ? { isbn: livro.isbn } : {}),
    workExample: livro.formatos.map((f) => ({
      "@type": "Book",
      bookFormat: f.tipo === "ebook" ? "https://schema.org/EBook" : "https://schema.org/Paperback",
      offers: {
        "@type": "Offer",
        price: f.preco.toFixed(2),
        priceCurrency: "BRL",
        availability: livro.linkCompra
          ? "https://schema.org/InStock"
          : "https://schema.org/PreOrder",
        url: `${SITE_URL}/livros/${livro.slug}`,
      },
    })),
  };

  return (
    <article className="mx-auto max-w-5xl px-5 py-12">
      <JsonLd data={jsonLd} />
      <Link href="/#livros" className="text-sm text-tinta-2 hover:text-destaque">
        ← Todos os livros
      </Link>

      <div className="mt-8 grid gap-12 md:grid-cols-[18rem_1fr]">
        <div className="mx-auto w-60 text-[1rem] md:w-full">
          <Capa livro={livro} prioridade />
        </div>

        <div>
          <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">{livro.titulo}</h1>
          {livro.subtitulo && <p className="mt-2 text-xl text-tinta-2">{livro.subtitulo}</p>}

          {/* Compra logo no topo, visível sem rolar */}
          <div className="mt-6 max-w-md">
            <BotaoCompra livro={livro} />
          </div>

          <h2 className="mt-10 text-2xl font-semibold">Sobre o livro</h2>
          <p className="mt-3 text-lg leading-relaxed">{livro.sinopse}</p>

          {livro.trecho && (
            <blockquote className="mt-6 border-l-4 border-destaque pl-4 font-serif text-lg italic text-tinta-2">
              {livro.trecho}
            </blockquote>
          )}

          <h2 className="mt-10 text-2xl font-semibold">Ficha técnica</h2>
          <dl className="mt-3 grid max-w-sm grid-cols-[8rem_1fr] gap-y-2 text-sm">
            <dt className="text-tinta-2">Autor</dt>
            <dd>{autor.nome}</dd>
            <dt className="text-tinta-2">Ano</dt>
            <dd>{livro.ano}</dd>
            <dt className="text-tinta-2">Páginas</dt>
            <dd>{livro.paginas}</dd>
            {livro.isbn && (
              <>
                <dt className="text-tinta-2">ISBN</dt>
                <dd>{livro.isbn}</dd>
              </>
            )}
            <dt className="text-tinta-2">Idioma</dt>
            <dd>Português</dd>
          </dl>
        </div>
      </div>
    </article>
  );
}
