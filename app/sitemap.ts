import type { MetadataRoute } from "next";
import { SITE_URL, livros } from "@/lib/livros";

export default function sitemap(): MetadataRoute.Sitemap {
  const fixas = ["", "/sobre", "/contato", "/privacidade", "/termos", "/trocas-e-devolucoes"];
  return [
    ...fixas.map((p) => ({ url: `${SITE_URL}${p}` })),
    ...livros.map((l) => ({ url: `${SITE_URL}/livros/${l.slug}` })),
  ];
}
