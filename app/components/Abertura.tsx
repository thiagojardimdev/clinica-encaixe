"use client";

import { useRef, type CSSProperties } from "react";
import { CLINICA, whats, type Area } from "@/lib/clinica";
import { QUADRO } from "@/lib/puzzle";
import { IconeZap, Peca, Seta, Titulo } from "./ui";

const PECAS: { d: string; cor: string; area: Area; nome: string; dx: string; dy: string; rot: string; atraso: string; icone: React.ReactNode; cx: number; cy: number }[] = [
  {
    d: QUADRO.a, cor: "#e04a33", area: "fala", nome: "Fala e comunicação", dx: "-140px", dy: "-90px", rot: "-35deg", atraso: "0.35s", cx: 50, cy: 50,
    icone: <path d="M-18-14h36a6 6 0 0 1 6 6v16a6 6 0 0 1-6 6H-4l-10 9v-9h-4a6 6 0 0 1-6-6V-8a6 6 0 0 1 6-6Z M-10 0h0 M0 0h0 M10 0h0" />,
  },
  {
    d: QUADRO.b, cor: "#f4b223", area: "aprender", nome: "Aprendizagem", dx: "150px", dy: "-120px", rot: "40deg", atraso: "0.55s", cx: 150, cy: 50,
    icone: <path d="M-22-12q11-6 22 0v26q-11-6-22 0Z M22-12q-11-6-22 0v26q11-6 22 0Z" />,
  },
  {
    d: QUADRO.c, cor: "#2f9e57", area: "emocoes", nome: "Emoções e comportamento", dx: "-120px", dy: "140px", rot: "30deg", atraso: "0.75s", cx: 50, cy: 150,
    icone: <path d="M0 16S-20 4-20-7a10 10 0 0 1 20-3 10 10 0 0 1 20 3C20 4 0 16 0 16Z" />,
  },
  {
    d: QUADRO.d, cor: "#2b6fd6", area: "corpo", nome: "Corpo e sentidos", dx: "160px", dy: "120px", rot: "-40deg", atraso: "0.95s", cx: 150, cy: 150,
    icone: <path d="M0-14a5 5 0 1 0 0-.1Z M-14-2l14 4 14-4 M0 2v8l-9 12 M0 10l9 12" />,
  },
];

function escolherArea(area: Area) {
  window.dispatchEvent(new CustomEvent("encaixe:area", { detail: area }));
}

export default function Abertura() {
  const ref = useRef<HTMLElement>(null);

  const mover = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    ref.current.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };

  return (
    <section
      id="inicio"
      ref={ref}
      onPointerMove={mover}
      className="ja papel-pontos relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-36"
      style={{ "--mx": 0, "--my": 0 } as CSSProperties}
    >
      {/* Peças soltas ao fundo (parallax com o mouse) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {[
          { c: "#f4b223", cls: "right-[44%] top-[15%] w-10 hidden lg:block", k: 30, r: -20, a: "0s" },
          { c: "#2b6fd6", cls: "left-[46%] top-[12%] w-8 hidden sm:block", k: -40, r: 25, a: "1s" },
          { c: "#e04a33", cls: "right-[3%] top-[70%] w-10", k: 45, r: 10, a: "2s" },
          { c: "#2f9e57", cls: "left-[8%] bottom-[8%] w-9 hidden sm:block", k: -25, r: -35, a: "1.5s" },
          { c: "#e04a33", cls: "left-[38%] bottom-[14%] w-6 hidden lg:block", k: 55, r: 40, a: "0.5s" },
        ].map((p, i) => (
          <div
            key={i}
            className={`absolute ${p.cls}`}
            style={{ transform: `translate(calc(var(--mx) * ${p.k}px), calc(var(--my) * ${p.k}px))`, transition: "transform 0.6s var(--ease-suave)" }}
          >
            <div className="flutua opacity-70" style={{ "--r": `${p.r}deg`, "--atraso": p.a } as CSSProperties}>
              <Peca cor={p.c} />
            </div>
          </div>
        ))}
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
        <div>
          <p className="reveal mb-6 inline-flex items-center gap-2 rounded-full border-2 border-tinta/10 bg-papel/80 px-4 py-1.5 text-sm font-semibold text-tinta-2" data-reveal>
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-verde opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-verde" />
            </span>
            Clínica fictícia · site de demonstração
          </p>
          <Titulo
            as="h1"
            texto="Cada criança no seu tempo. Cada peça no seu lugar."
            giz="peça"
            className="text-[2.6rem] leading-[1.04] sm:text-6xl lg:text-[4.4rem]"
          />
          <p className="reveal desliza mt-6 max-w-xl text-lg text-tinta-2 sm:text-xl" data-reveal style={{ "--i": 6 } as CSSProperties}>
            {CLINICA.bio}. Neuropediatria, fonoaudiologia, psicopedagogia, terapia ocupacional e outras especialidades trabalhando juntas, no mesmo lugar.
          </p>
          <div className="reveal mt-8 flex flex-col gap-3 sm:flex-row" data-reveal style={{ "--i": 8 } as CSSProperties}>
            <a
              href={whats()}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-zap py-2 pl-6 pr-2 font-bold text-white shadow-[0_12px_30px_-12px_rgb(27_127_68/0.8)] transition hover:-translate-y-0.5"
            >
              Agendar uma avaliação
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white/15 transition group-hover:rotate-[-12deg] group-hover:bg-white/25">
                <IconeZap />
              </span>
            </a>
            <a
              href="#comecar"
              className="group inline-flex items-center justify-center gap-2 rounded-full border-2 border-tinta/15 bg-papel px-6 py-3.5 font-bold transition hover:border-tinta"
            >
              Não sei por onde começar
              <Seta dir="baixo" className="h-4 w-4 transition group-hover:translate-y-1" />
            </a>
          </div>
          <ul className="reveal mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-tinta-2" data-reveal style={{ "--i": 10 } as CSSProperties}>
            <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-verm" aria-hidden="true" />Crianças e adolescentes</li>
            <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-amar" aria-hidden="true" />12 especialidades</li>
            <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-azul" aria-hidden="true" />Vale do Jequitinhonha · MG</li>
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[420px] lg:max-w-[470px]">
          <div
            className="absolute inset-[8%] -z-10 rounded-[38%_62%_55%_45%/45%_40%_60%_55%] bg-lavanda"
            style={{ transform: "translate(calc(var(--mx) * -18px), calc(var(--my) * -18px))", transition: "transform 0.6s var(--ease-suave)" }}
            aria-hidden="true"
          />
          <div className="relative">
          <svg viewBox="-40 -40 280 280" className="w-full overflow-visible" role="group" aria-label="Quebra-cabeça das áreas de cuidado">
            {PECAS.map((p) => (
              <a
                key={p.area}
                href="#especialidades"
                onClick={() => escolherArea(p.area)}
                aria-label={`Ver especialidades de ${p.nome}`}
              >
                <g className="peca-voa" style={{ "--dx": p.dx, "--dy": p.dy, "--rot": p.rot, "--atraso": p.atraso } as CSSProperties}>
                  <g className="peca-hover">
                    <path d={p.d} fill={p.cor} stroke="#fbf6ec" strokeWidth="5" strokeLinejoin="round" />
                    <g transform={`translate(${p.cx} ${p.cy})`} fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
                      {p.icone}
                    </g>
                  </g>
                </g>
              </a>
            ))}
          </svg>
          <ul className="pointer-events-none absolute inset-0 text-[0.8rem] font-bold sm:text-sm" aria-hidden="true">
            <li className="absolute -left-1 top-[2%] rotate-[-6deg] rounded-full bg-papel px-3 py-1 shadow-md entra" style={{ "--i": 16 } as CSSProperties}>Falar</li>
            <li className="absolute -right-1 top-[6%] rotate-[5deg] rounded-full bg-papel px-3 py-1 shadow-md entra" style={{ "--i": 18 } as CSSProperties}>Aprender</li>
            <li className="absolute -left-2 bottom-[8%] rotate-[4deg] rounded-full bg-papel px-3 py-1 shadow-md entra" style={{ "--i": 20 } as CSSProperties}>Sentir</li>
            <li className="absolute -right-2 bottom-[2%] rotate-[-5deg] rounded-full bg-papel px-3 py-1 shadow-md entra" style={{ "--i": 22 } as CSSProperties}>Movimentar</li>
          </ul>
          </div>
          <p className="mt-5 text-center text-sm text-tinta-2">Toque numa peça para ver quem cuida de cada área.</p>
        </div>
      </div>
    </section>
  );
}
