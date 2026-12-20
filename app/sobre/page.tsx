import type { Metadata } from "next";
import { autor } from "@/lib/livros";

export const metadata: Metadata = { title: "Sobre o autor", alternates: { canonical: "/sobre" } };

export default function Sobre() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-16">
      <h1 className="font-display text-4xl uppercase sm:text-5xl">Sobre {autor.nome}</h1>
      <div className="mt-8 grid items-start gap-8 sm:grid-cols-[16rem_1fr]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={autor.foto}
          alt={`Retrato de ${autor.nome}`}
          width={900}
          height={1600}
          className="aspect-[3/4] w-full rounded-2xl object-cover object-[50%_45%]"
        />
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
