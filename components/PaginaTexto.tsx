export default function PaginaTexto({
  titulo,
  rascunho = true,
  children,
}: {
  titulo: string;
  rascunho?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="text-4xl font-semibold sm:text-5xl">{titulo}</h1>
      {rascunho && (
        <p className="mt-6 rounded-md border border-destaque/40 bg-destaque/10 px-4 py-3 text-sm text-destaque-2">
          Rascunho em revisão. Este texto será validado com contador e advogado antes da publicação.
        </p>
      )}
      <div className="mt-8 space-y-4 text-lg leading-relaxed text-tinta-2 [&_h2]:mt-8 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-tinta [&_ul]:list-disc [&_ul]:pl-6">
        {children}
      </div>
    </section>
  );
}
