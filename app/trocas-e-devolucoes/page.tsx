import type { Metadata } from "next";
import PaginaTexto from "@/components/PaginaTexto";
import { autor } from "@/lib/livros";

export const metadata: Metadata = { title: "Trocas e devoluções", alternates: { canonical: "/trocas-e-devolucoes" } };

export default function Trocas() {
  return (
    <PaginaTexto titulo="Trocas e devoluções">
      <h2>Direito de arrependimento</h2>
      <p>Pelo Código de Defesa do Consumidor (art. 49), compras feitas pela internet podem ser desfeitas em até 7 dias após o recebimento, com devolução dos valores pagos.</p>
      <h2>Livro físico</h2>
      <p>Devolva o livro em bom estado dentro do prazo. Livro com defeito de impressão ou dano no transporte é trocado sem custo.</p>
      <h2>E-book</h2>
      <p>As regras específicas para e-book serão definidas após orientação jurídica. Em caso de arquivo com defeito ou compra duplicada, escreva para {autor.email}.</p>
    </PaginaTexto>
  );
}
