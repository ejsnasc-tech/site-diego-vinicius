// ATENÇÃO: conteúdo de EXEMPLO. Trocar pelos livros reais do Diego.
// Quando o Diego mandar títulos, sinopses, preços e capas, é só editar este arquivo.

export type Formato = "fisico" | "ebook";

export type Livro = {
  slug: string;
  titulo: string;
  subtitulo?: string;
  sinopse: string;
  trecho?: string;
  ano: number;
  paginas: number;
  formatos: { tipo: Formato; preco: number }[];
  /** Cores usadas na capa de exemplo (até a capa real chegar) */
  capa: { de: string; para: string; texto: string };
  /** Caminho da capa real em /public, ex: "/capas/meu-livro.jpg" */
  imagem?: string;
  /** Link de pagamento (Mercado Pago, Stripe, etc). Vazio = botão "Em breve" */
  linkCompra?: string;
  destaque?: boolean;
  isbn?: string;
  /** Para cotação de frete futura (livro físico) */
  pesoGramas?: number;
};

export const SITE_URL = "https://escritordiegovinicius.com.br";

export const faq = [
  {
    p: "Como compro?",
    r: "Escolha o livro, o formato (físico ou e-book) e clique em Comprar. O pagamento é por Pix ou cartão.",
  },
  {
    p: "Quando recebo o e-book?",
    r: "Logo após a confirmação do pagamento, por e-mail e na página do pedido.",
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

export const livros: Livro[] = [
  {
    slug: "livro-exemplo-um",
    titulo: "Título do Primeiro Livro",
    subtitulo: "Um subtítulo que convida à leitura",
    sinopse:
      "Aqui entra a sinopse do livro: duas ou três frases que apresentam o conflito, os personagens e o clima da história, sem entregar o final.",
    trecho:
      "Aqui pode entrar o primeiro parágrafo do livro. Um bom trecho faz o leitor querer virar a página.",
    ano: 2022,
    paginas: 240,
    formatos: [
      { tipo: "fisico", preco: 49.9 },
      { tipo: "ebook", preco: 24.9 },
    ],
    capa: { de: "#3b2a1e", para: "#8a5a33", texto: "#f6ecd9" },
    destaque: true,
  },
  {
    slug: "livro-exemplo-dois",
    titulo: "Título do Segundo Livro",
    subtitulo: "Outra história, outro mundo",
    sinopse:
      "Sinopse do segundo livro. Conte em poucas linhas do que ele trata e por que vale a pena ler.",
    ano: 2023,
    paginas: 180,
    formatos: [{ tipo: "ebook", preco: 19.9 }],
    capa: { de: "#1f3a3d", para: "#3f7a73", texto: "#eef6f3" },
  },
  {
    slug: "livro-exemplo-tres",
    titulo: "Título do Terceiro Livro",
    sinopse:
      "Sinopse do terceiro livro. Substitua este texto pelo resumo real da obra.",
    ano: 2024,
    paginas: 310,
    formatos: [
      { tipo: "fisico", preco: 59.9 },
      { tipo: "ebook", preco: 29.9 },
    ],
    capa: { de: "#4a1f2b", para: "#a14558", texto: "#fbeef0" },
  },
];

export const autor = {
  nome: "Diego Vinicius",
  chamada: "Histórias para ler devagar.",
  bio: "Diego Vinicius é escritor. Esta é uma biografia de exemplo: aqui entram de onde ele é, o que o levou a escrever, quais temas o movem e onde publicou. Um parágrafo curto e pessoal funciona melhor do que um currículo.",
  email: "contato@escritordiegovinicius.com.br",
  instagram: "",
};

export const brl = (n: number) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const nomeFormato = (t: Formato) =>
  t === "fisico" ? "Livro físico" : "E-book";

export const menorPreco = (l: Livro) => Math.min(...l.formatos.map((f) => f.preco));
