import type { Metadata } from "next";
import { autor } from "@/lib/livros";

export const metadata: Metadata = { title: "Contato" };

export default function Contato() {
  return (
    <section className="mx-auto max-w-2xl px-5 py-16">
      <h1 className="text-4xl font-semibold sm:text-5xl">Contato</h1>
      <p className="mt-6 text-lg leading-relaxed text-tinta-2">
        Dúvidas sobre um pedido, convites para eventos ou só vontade de conversar sobre um livro?
        Escreva:
      </p>
      <p className="mt-4 text-xl">
        <a href={`mailto:${autor.email}`} className="font-semibold text-destaque hover:underline">
          {autor.email}
        </a>
      </p>
    </section>
  );
}
