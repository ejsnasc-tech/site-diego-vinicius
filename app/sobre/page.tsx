import type { Metadata } from "next";
import { autor } from "@/lib/livros";

export const metadata: Metadata = { title: "Sobre o autor" };

export default function Sobre() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="text-4xl font-semibold sm:text-5xl">Sobre {autor.nome}</h1>
      <div className="mt-8 grid gap-8 sm:grid-cols-[12rem_1fr]">
        <div
          role="img"
          aria-label="Foto do autor (a ser adicionada)"
          className="flex aspect-square items-center justify-center rounded-lg bg-papel-2 text-center text-sm text-tinta-2"
        >
          Foto do autor
        </div>
        <div className="space-y-4 text-lg leading-relaxed text-tinta-2">
          <p>{autor.bio}</p>
          <p>
            Para convites, parcerias e imprensa, escreva para{" "}
            <a href={`mailto:${autor.email}`} className="font-semibold text-destaque hover:underline">
              {autor.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
