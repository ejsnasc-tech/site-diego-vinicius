"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Carrossel simples: desliza com o dedo (scroll-snap), tem setas e bolinhas e
 * passa sozinho a cada 6s (pausa ao passar o mouse/focar e respeita
 * "reduzir movimento"). Com um só slide, não mostra controles.
 */
export default function Carrossel({ children, rotulo }: { children: ReactNode; rotulo: string }) {
  const slides = Children.toArray(children);
  const n = slides.length;
  const pista = useRef<HTMLDivElement>(null);
  const [atual, setAtual] = useState(0);
  const [pausado, setPausado] = useState(false);

  const reduzir = () =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const irPara = useCallback((k: number) => {
    const el = pista.current;
    if (!el) return;
    const alvo = (k + n) % n;
    el.scrollTo({ left: alvo * el.clientWidth, behavior: reduzir() ? "auto" : "smooth" });
  }, [n]);

  useEffect(() => {
    if (n < 2 || pausado || reduzir()) return;
    const t = setInterval(() => irPara(atual + 1), 6000);
    return () => clearInterval(t);
  }, [n, pausado, atual, irPara]);

  if (n < 2) return <>{slides[0]}</>;

  return (
    <div
      role="group"
      aria-roledescription="carrossel"
      aria-label={rotulo}
      className="relative"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocus={() => setPausado(true)}
      onBlur={() => setPausado(false)}
      onTouchStart={() => setPausado(true)}
    >
      <div
        ref={pista}
        onScroll={(e) => {
          const el = e.currentTarget;
          setAtual(Math.round(el.scrollLeft / el.clientWidth));
        }}
        className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((s, k) => (
          <div
            key={k}
            role="group"
            aria-roledescription="slide"
            aria-label={`${k + 1} de ${n}`}
            aria-hidden={k !== atual}
            className="w-full shrink-0 snap-center"
          >
            {s}
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => irPara(atual - 1)}
        aria-label="Slide anterior"
        className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-noite/80 px-3 py-2 text-lg font-bold text-white hover:bg-noite"
      >
        ‹
      </button>
      <button
        type="button"
        onClick={() => irPara(atual + 1)}
        aria-label="Próximo slide"
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-noite/80 px-3 py-2 text-lg font-bold text-white hover:bg-noite"
      >
        ›
      </button>

      <div className="mt-4 flex justify-center gap-2">
        {slides.map((_, k) => (
          <button
            key={k}
            type="button"
            onClick={() => irPara(k)}
            aria-label={`Ir para o slide ${k + 1}`}
            aria-current={k === atual}
            className={`h-2.5 rounded-full transition-all ${k === atual ? "w-6 bg-noite" : "w-2.5 bg-noite/30 hover:bg-noite/60"}`}
          />
        ))}
      </div>
    </div>
  );
}
