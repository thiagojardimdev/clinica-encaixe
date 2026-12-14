"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { PASSOS, whats } from "@/lib/clinica";
import { IconeZap, Rotulo, Titulo } from "./ui";

const CORES = ["#e04a33", "#f4b223", "#2f9e57", "#2b6fd6"];

/** Os passos do atendimento ligados por uma trilha que se desenha conforme a página rola. */
export default function Trilha() {
  const caixa = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = caixa.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--prog", "1");
      return;
    }
    let raf = 0;
    const atualizar = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.75 - r.top) / (r.height * 0.85)));
      el.style.setProperty("--prog", p.toFixed(3));
    };
    const pedir = () => {
      if (!raf) raf = requestAnimationFrame(atualizar);
    };
    atualizar();
    window.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", pedir);
    return () => {
      window.removeEventListener("scroll", pedir);
      window.removeEventListener("resize", pedir);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="como-funciona" className="papel-pontos py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Rotulo cor="text-amar-e">Como funciona</Rotulo>
          <Titulo texto="Do primeiro oi ao plano de cuidado." giz="oi" cor="#e04a33" className="text-4xl leading-[1.08] sm:text-5xl" />
          <p className="reveal mt-5 text-tinta-2" data-reveal>
            Sem fila de encaminhamentos e sem ficar perdido entre consultórios. A família sabe o que está acontecendo em cada etapa.
          </p>
          <a
            href={whats()}
            target="_blank"
            rel="noopener noreferrer"
            className="reveal mt-8 inline-flex items-center gap-2 rounded-full bg-tinta px-6 py-3.5 font-bold text-papel transition hover:-translate-y-0.5"
            data-reveal
          >
            <IconeZap /> Dar o primeiro passo
          </a>
        </div>

        <div ref={caixa} className="relative">
          <div className="absolute bottom-8 left-[27px] top-8 w-1" aria-hidden="true">
            <div className="absolute inset-0 border-l-4 border-dotted border-tinta/15" />
            <div
              className="absolute inset-0 origin-top rounded-full bg-[linear-gradient(180deg,#e04a33,#f4b223_35%,#2f9e57_65%,#2b6fd6)]"
              style={{ transform: "scaleY(var(--prog, 0))" }}
            />
          </div>
          <ol className="space-y-6">
            {PASSOS.map((p, i) => (
              <li key={p.titulo} className="reveal relative flex gap-5 sm:gap-7" data-reveal style={{ "--i": i * 0.5 } as CSSProperties}>
                <span
                  className="relative z-10 grid h-[58px] w-[58px] shrink-0 place-items-center rounded-[1.1rem] font-title text-2xl font-bold text-white shadow-[0_8px_20px_-10px_rgb(31_35_64/0.6)]"
                  style={{ background: CORES[i], rotate: `${i % 2 ? 6 : -6}deg` }}
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <div className="flex-1 rounded-[1.5rem] border-2 border-tinta/[0.07] bg-papel p-5 sm:p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-tinta-2">Passo {i + 1}</p>
                  <h3 className="mt-1 font-title text-2xl font-semibold">{p.titulo}</h3>
                  <p className="mt-2 text-tinta-2">{p.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
