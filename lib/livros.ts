// Dados do site. Quando o Diego mandar mais informações (sinopse, preço, páginas,
// outros livros, e-book), é só editar aqui.

export type Formato = "fisico" | "ebook";

/** Página/trecho do livro que passa no carrossel do destaque (depois da capa). */
export type Amostra =
  | { tipo: "imagem"; src: string; alt: string }
  | { tipo: "texto"; texto: string; fonte?: string };

export type Livro = {
  /** Páginas ou trechos do livro, mostrados depois da capa no destaque da home */
  amostras?: Amostra[];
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
    imagem: "/livro-despertar-capa.jpg",
    linkCompra: "https://pag.ae/82ttQbYzr", // link de pagamento PagBank
  },
  // Livros anteriores: ainda não estão à venda no site (sem linkCompra = "Em breve").
  // TODO(Diego): sinopse, preço e link de compra quando voltarem a ser vendidos.
  {
    slug: "e-sobre-amar-a-vida-e-ressignificar-o-mundo",
    titulo: "É sobre amar a vida e ressignificar o mundo",
    sinopse: "Livro de Diego Vinicius, publicado em 2024. Em breve disponível para compra neste site.",
    ano: 2024,
    formatos: [{ tipo: "fisico" }],
    imagem: "/livro-sobre-amar-a-vida-capa.jpg",
  },
  {
    slug: "365-dias-de-uma-vida-com-proposito",
    titulo: "365 dias de uma vida com propósito",
    sinopse: "Livro de Diego Vinicius, publicado em 2023. Em breve disponível para compra neste site.",
    ano: 2023,
    formatos: [{ tipo: "fisico" }],
    imagem: "/livro-365-dias-capa.jpg",
  },
];

export const autor = {
  nome: "Diego Vinicius",
  chamada: "Despertar para uma vida extraordinária",
  bio: "Diego Vinicius, 36 anos, é natural da cidade de Estância/SE. Historiador por formação, Filósofo por vocação e Poeta por descuido. Palestrante e autor dos livros: 100 Poemas Para Uma Pessoa Só (2014), Tão à Flor Da Pele (2016), Te Fiz Uma Oração De Amor (2017), Luz Do Bem (2018), Ainda É Cedo, Amor (2019), 1 Milhão De Motivos Para Ser Feliz (2020), 1 Milhão De Motivos Para Ser Grato (2021), 1 Milhão De Motivos Para Ter Fé (2022), 365 Dias De Uma Vida Com Propósito (2023), É Sobre Amar a Vida e Ressignificar o Mundo (2024) e Despertar para uma Vida Extraordinária (2026).",
  foto: "/diego.jpg",
  email: "contato@escritordiegovinicius.com.br",
  /** Usuário do Instagram, sem o @ (ex.: "diegovinicius"). Vazio = não aparece no site. */
  instagram: "escritordiegovinicius",
  /** Link da página do Facebook. Vazio = não aparece no site. */
  facebook: "https://www.facebook.com/share/1JvqKHj4Bh/",
  /** WhatsApp só com números, com 55 + DDD (ex.: "5579999999999"). Vazio = não aparece no site. */
  whatsapp: "",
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
