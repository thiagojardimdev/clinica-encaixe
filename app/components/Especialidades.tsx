"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { AREAS, ESPECIALIDADES, whats, type Area } from "@/lib/clinica";
import { COR, Peca, Rotulo, Seta, Titulo } from "./ui";

export default function Especialidades() {
  const [area, setArea] = useState<Area | "todas">("todas");

  useEffect(() => {
    const ouvir = (e: Event) => setArea((e as CustomEvent<Area>).detail);
    window.addEventListener("encaixe:area", ouvir);
    return () => window.removeEventListener("encaixe:area", ouvir);
  }, []);

  const ordem = ESPECIALIDADES.filter((e) => area === "todas" || e.areas.includes(area)).map((e) => e.id);

  return (
    <section id="especialidades" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Rotulo cor="text-azul-e">Especialidades</Rotulo>
            <Titulo texto="Uma equipe inteira olhando para a mesma criança." giz="mesma" cor="#2b6fd6" className="text-4xl leading-[1.08] sm:text-5xl" />
          </div>
          <p className="reveal max-w-sm text-tinta-2" data-reveal>
            Quando a fono, a psicopedagoga e o médico conversam entre si, o cuidado anda mais rápido e a família não precisa repetir a história em cada lugar.
          </p>
        </div>

        <div className="reveal -mx-4 mt-10 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0" data-reveal role="group" aria-label="Filtrar por área">
          <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
            {AREAS.map((a) => (
              <button
                key={a.id}
                type="button"
                aria-pressed={area === a.id}
                onClick={() => setArea(a.id)}
                className={`chip whitespace-nowrap rounded-full border-2 px-4 py-2 text-sm font-bold ${area === a.id ? "border-tinta bg-tinta text-papel" : "border-tinta/15 bg-papel hover:border-tinta/50"}`}
              >
                {a.nome}
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ESPECIALIDADES.map((e, i) => {
            const mostra = area === "todas" || e.areas.includes(area);
            const c = COR[e.cor];
            return (
              <li key={e.id} className={`reveal ${mostra ? "" : "hidden"}`} data-reveal style={{ "--i": i % 3 } as CSSProperties}>
                <article key={area} className="cartao entra relative flex h-full flex-col overflow-hidden rounded-[1.6rem] border-2 border-tinta/[0.07] bg-white/70 p-6" style={{ "--i": ordem.indexOf(e.id) } as CSSProperties}>
                  <div className={`encaixe absolute -right-4 -top-6 w-20`} aria-hidden="true">
                    <Peca cor={c.hex} girar={i * 40} />
                  </div>
                  <span className={`inline-flex w-fit rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${c.claro} ${c.texto}`}>
                    {AREAS.find((a) => a.id === e.areas[0])?.nome}
                  </span>
                  <h3 className="mt-4 max-w-[85%] font-title text-[1.55rem] font-semibold leading-tight">{e.nome}</h3>
                  <p className="mt-2 flex-1 text-[0.98rem] text-tinta-2">{e.texto}</p>
                  <div className="mt-5 flex items-center justify-between gap-3 border-t-2 border-dashed border-tinta/10 pt-4">
                    <span className="text-sm font-semibold text-tinta-2">{e.quem ? e.quem : "Profissional a confirmar"}</span>
                    <a
                      href={whats(`Olá! Vim pelo site e gostaria de saber sobre ${e.nome} na Clínica Encaixe.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group inline-flex shrink-0 items-center gap-1.5 text-sm font-bold ${c.texto}`}
                      aria-label={`Perguntar sobre ${e.nome} pelo WhatsApp`}
                    >
                      Perguntar <Seta className="h-4 w-4 transition group-hover:translate-x-1" />
                    </a>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
