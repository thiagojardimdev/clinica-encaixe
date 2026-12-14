"use client";

import { useId, useState, type CSSProperties } from "react";
import { DUVIDAS, whats } from "@/lib/clinica";
import { IconeZap, Rotulo, Titulo } from "./ui";

export default function Duvidas() {
  const [aberta, setAberta] = useState(0);
  const base = useId();

  return (
    <section id="duvidas" className="py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <div>
          <Rotulo cor="text-verm-e">Dúvidas frequentes</Rotulo>
          <Titulo texto="Perguntas que toda família faz antes de marcar." giz="família" cor="#f4b223" className="text-4xl leading-[1.08] sm:text-5xl" />
          <p className="reveal mt-5 text-tinta-2" data-reveal>
            Não achou a sua? Pergunte direto para a recepção.
          </p>
          <a
            href={whats("Olá! Tenho uma dúvida sobre os atendimentos da Clínica Encaixe.")}
            target="_blank"
            rel="noopener noreferrer"
            className="reveal mt-6 inline-flex items-center gap-2 rounded-full border-2 border-tinta/15 px-5 py-3 font-bold transition hover:border-tinta"
            data-reveal
          >
            <IconeZap className="h-5 w-5 text-zap" /> Tirar uma dúvida
          </a>
        </div>

        <ul className="space-y-3">
          {DUVIDAS.map((d, i) => {
            const on = aberta === i;
            const id = `${base}-${i}`;
            return (
              <li key={d.p} className={`reveal rounded-[1.4rem] border-2 transition-colors duration-300 ${on ? "border-tinta bg-white/80" : "border-tinta/[0.08] bg-white/40"}`} data-reveal style={{ "--i": i * 0.4 } as CSSProperties}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={id}
                    onClick={() => setAberta(on ? -1 : i)}
                    className="flex w-full items-center justify-between gap-4 rounded-[1.4rem] px-5 py-4 text-left font-bold sm:px-6 sm:py-5"
                  >
                    <span>{d.p}</span>
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition duration-500 ${on ? "rotate-45 bg-amar" : "bg-tinta/[0.06]"}`} aria-hidden="true">
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div id={id} role="region" className={`sanfona ${on ? "aberta" : ""}`}>
                  <div>
                    <p className="px-5 pb-5 text-tinta-2 sm:px-6">{d.r}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
