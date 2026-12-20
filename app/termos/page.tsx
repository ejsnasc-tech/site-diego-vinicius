import type { Metadata } from "next";
import PaginaTexto from "@/components/PaginaTexto";
import { autor } from "@/lib/livros";

export const metadata: Metadata = { title: "Termos de uso", alternates: { canonical: "/termos" } };

export default function Termos() {
  return (
    <PaginaTexto titulo="Termos de uso">
      <h2>Compras</h2>
      <p>Os preços são em reais e podem mudar sem aviso, sem afetar pedidos já confirmados. O pedido é confirmado após a aprovação do pagamento.</p>
      <h2>E-books</h2>
      <p>O e-book é de uso pessoal. É proibido copiar, revender ou distribuir o arquivo. Os direitos autorais pertencem a {autor.nome}.</p>
      <h2>Contato</h2>
      <p>Dúvidas: {autor.email}.</p>
    </PaginaTexto>
  );
}
