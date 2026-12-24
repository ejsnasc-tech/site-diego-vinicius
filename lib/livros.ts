// Dados do site. Quando o Diego mandar mais informações (sinopse, preço, páginas,
// outros livros, e-book), é só editar aqui.

export type Formato = "fisico" | "ebook";

export type Livro = {
  slug: string;
  titulo: string;
  subtitulo?: string;
  sinopse: string;
  trecho?: string;
  ano?: number;
  paginas?: number;
  /** preco ausente = mostra "Preço em breve" */
  formatos: { tipo: Formato; preco?: number }[];
  /** Foto do livro em /public */
  imagem: string;
  /** Link de pagamento (Mercado Pago, etc). Vazio = botão "Em breve" */
  linkCompra?: string;
  isbn?: string;
  /** Para cotação de frete futura (livro físico) */
  pesoGramas?: number;
};

export const SITE_URL = "https://escritordiegovinicius.com.br";

export const livros: Livro[] = [
  {
    slug: "despertar-para-uma-vida-extraordinaria",
    titulo: "Despertar para uma vida extraordinária",
    // TODO(Diego): trocar pela sinopse oficial
    sinopse:
      "Um convite para acordar para o que realmente importa e transformar a rotina em uma vida extraordinária.",
    formatos: [{ tipo: "fisico", preco: 24.99 }],
    imagem: "/livro-despertar.jpg",
    linkCompra: "https://pag.ae/82ttQbYzr", // link de pagamento PagBank
  },
];

export const autor = {
  nome: "Diego Vinicius",
  chamada: "Despertar para uma vida extraordinária",
  // TODO(Diego): trocar pela biografia real
  bio: "Diego Vinicius é escritor e autor de “Despertar para uma vida extraordinária”.",
  foto: "/diego.jpg",
  email: "contato@escritordiegovinicius.com.br",
  instagram: "",
};

export const faq = [
  {
    p: "Como compro?",
    r: "Escolha o livro e clique em Comprar. O pagamento é por Pix ou cartão.",
  },
  {
    p: "Qual o prazo do livro físico?",
    r: "O prazo e o frete serão calculados pelo CEP antes do pagamento (em breve).",
  },
  {
    p: "Posso desistir da compra?",
    r: "Sim. Veja as regras na página de trocas e devoluções.",
  },
];

export const brl = (n: number) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const nomeFormato = (t: Formato) => (t === "fisico" ? "Livro físico" : "E-book");

export const menorPreco = (l: Livro): number | undefined => {
  const precos = l.formatos.map((f) => f.preco).filter((p): p is number => p !== undefined);
  return precos.length ? Math.min(...precos) : undefined;
};
