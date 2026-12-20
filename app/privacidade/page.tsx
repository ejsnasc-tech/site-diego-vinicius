import type { Metadata } from "next";
import PaginaTexto from "@/components/PaginaTexto";
import { autor } from "@/lib/livros";

export const metadata: Metadata = { title: "Política de Privacidade", alternates: { canonical: "/privacidade" } };

export default function Privacidade() {
  return (
    <PaginaTexto titulo="Política de Privacidade">
      <p>Esta política explica como {autor.nome} trata seus dados pessoais, conforme a Lei Geral de Proteção de Dados (Lei 13.709/2018).</p>
      <h2>Quais dados coletamos</h2>
      <ul>
        <li>E-mail, quando você assina a newsletter.</li>
        <li>Nome, CPF ou CNPJ, e-mail, telefone e endereço, quando você compra um livro (necessários para pagamento, entrega e emissão de nota fiscal).</li>
      </ul>
      <h2>Para que usamos</h2>
      <p>Para processar pedidos, entregar o livro ou o e-book, emitir documentos fiscais, responder contatos e, com seu consentimento, enviar novidades.</p>
      <h2>Com quem compartilhamos</h2>
      <p>Com prestadores necessários ao serviço: hospedagem (Cloudflare), meio de pagamento e transportadora. Não vendemos seus dados.</p>
      <h2>Seus direitos</h2>
      <p>Você pode pedir acesso, correção, exclusão dos seus dados e cancelar a newsletter a qualquer momento, escrevendo para {autor.email}.</p>
      <h2>Cookies</h2>
      <p>Este site não usa cookies de rastreamento ou publicidade. Se isso mudar, esta política será atualizada e o aviso exibido.</p>
    </PaginaTexto>
  );
}
