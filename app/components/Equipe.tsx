"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { EQUIPE } from "@/lib/clinica";
import { COR, Marca, Rotulo, Seta, Titulo } from "./ui";

function iniciais(nome: string) {
  const p = nome.split(" ");
  return (p[0][0] + (p.length > 1 ? p[p.length - 1][0] : "")).toUpperCase();
}

export default function Equipe() {
  const trilho = useRef<HTMLUListElement>(null);
  const [atual, setAtual] = useState(1);
  const arraste = useRef<{ x: number; s: number } | null>(null);

  useEffect(() => {
    const el = trilho.current;
    if (!el) return;
    const aoRolar = () => {
      const card = el.firstElementChild as HTMLElement | null;
      if (!card) return;
      const passo = card.offsetWidth + 16;
      setAtual(Math.min(EQUIPE.length, Math.round(el.scrollLeft / passo) + 1));
    };
    el.addEventListener("scroll", aoRolar, { passive: true });
    return () => el.removeEventListener("scroll", aoRolar);
  }, []);

  const andar = (dir: 1 | -1) => {
    const el = trilho.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: "smooth" });
  };

  const inicio = (e: React.PointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== "mouse" || !trilho.current) return;
    arraste.current = { x: e.clientX, s: trilho.current.scrollLeft };
    trilho.current.classList.add("arrastando");
  };
  const mexe = (e: React.PointerEvent<HTMLUListElement>) => {
    if (!arraste.current || !trilho.current) return;
    trilho.current.scrollLeft = arraste.current.s - (e.clientX - arraste.current.x);
  };
  const solta = () => {
    if (!arraste.current || !trilho.current) return;
    arraste.current = null;
    const el = trilho.current;
    el.classList.remove("arrastando");
    const card = el.firstElementChild as HTMLElement | null;
    if (card) el.scrollTo({ left: Math.round(el.scrollLeft / (card.offsetWidth + 16)) * (card.offsetWidth + 16), behavior: "smooth" });
  };

  return (
    <section id="equipe" className="overflow-hidden bg-areia py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <Rotulo cor="text-verde-e">Equipe</Rotulo>
            <Titulo texto="Gente que conhece o nome de cada criança." giz="nome" cor="#2f9e57" className="text-4xl leading-[1.08] sm:text-5xl" />
          </div>
          <div className="reveal flex items-center gap-3" data-reveal>
            <span className="min-w-[4.5rem] text-center font-title text-lg font-semibold tabular-nums" aria-live="polite">
              {atual} / {EQUIPE.length}
            </span>
            <button type="button" onClick={() => andar(-1)} className="grid h-12 w-12 place-items-center rounded-full border-2 border-tinta/15 bg-papel transition hover:-translate-x-0.5 hover:border-tinta" aria-label="Profissional anterior">
              <Seta dir="esq" />
            </button>
            <button type="button" onClick={() => andar(1)} className="grid h-12 w-12 place-items-center rounded-full bg-tinta text-papel transition hover:translate-x-0.5" aria-label="Próximo profissional">
              <Seta />
            </button>
          </div>
        </div>
      </div>

      <ul
        ref={trilho}
        onPointerDown={inicio}
        onPointerMove={mexe}
        onPointerUp={solta}
        onPointerLeave={solta}
        className="trilho reveal mt-10 flex cursor-grab gap-4 overflow-x-auto px-4 pb-4 sm:px-[max(1.5rem,calc((100vw_-_72rem)/2_+_1.5rem))]"
        data-reveal
        aria-label="Profissionais da clínica"
      >
        {EQUIPE.map((p, i) => {
          const c = COR[p.cor];
          return (
            <li key={p.nome} className="w-[78%] shrink-0 select-none sm:w-[300px]">
              <article className="group h-full rounded-[1.8rem] bg-papel p-5 transition duration-500 hover:-translate-y-1.5">
                <div className={`relative grid aspect-[4/3.4] place-items-center overflow-hidden rounded-[1.3rem] ${c.claro}`}>
                  <div className="absolute -bottom-10 -right-10 w-40 opacity-30 transition duration-700 group-hover:rotate-12 group-hover:scale-110" aria-hidden="true">
                    <Marca className="h-full w-full" />
                  </div>
                  <span
                    className={`relative grid h-28 w-28 place-items-center rounded-[38%_62%_55%_45%/45%_40%_60%_55%] font-title text-4xl font-bold text-white transition duration-700 group-hover:rounded-[55%_45%_40%_60%/60%_55%_45%_40%] ${c.fundo}`}
                    style={{ "--i": i } as CSSProperties}
                    aria-hidden="true"
                  >
                    {iniciais(p.nome)}
                  </span>
                  <span className="absolute bottom-3 left-3 rounded-full bg-papel/85 px-2.5 py-1 text-[0.7rem] font-semibold text-tinta-2">Foto em breve</span>
                </div>
                <h3 className="mt-4 font-title text-xl font-semibold">{p.nome}</h3>
                <p className={`text-[0.95rem] font-semibold ${c.texto}`}>{p.funcao}</p>
              </article>
            </li>
          );
        })}
        <li className="w-[78%] shrink-0 sm:w-[300px]">
          <a
            href="#especialidades"
            className="flex h-full min-h-[320px] flex-col justify-between rounded-[1.8rem] bg-tinta p-6 text-papel transition hover:-translate-y-1.5"
          >
            <span className="font-title text-2xl font-semibold leading-tight">Neuropediatria, fonoaudiologia e terapia ocupacional também fazem parte da equipe.</span>
            <span className="flex items-center gap-2 font-bold text-amar">
              Ver as especialidades <Seta />
            </span>
          </a>
        </li>
      </ul>
      <p className="mx-auto mt-4 max-w-6xl px-4 text-sm text-tinta-2 sm:px-6">
        Profissionais fictícios, criados para a demonstração. Num site de verdade, cada um aparece com foto e número de registro.
      </p>
    </section>
  );
}
