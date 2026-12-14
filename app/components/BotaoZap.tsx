"use client";

import { useEffect, useState } from "react";
import { whats } from "@/lib/clinica";
import { IconeZap } from "./ui";

/** Botão fixo do WhatsApp; depois de alguns segundos mostra um balão de conversa (que pode ser fechado). */
export default function BotaoZap() {
  const [visivel, setVisivel] = useState(false);
  const [balao, setBalao] = useState(false);

  useEffect(() => {
    const aoRolar = () => setVisivel(window.scrollY > 380);
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    const t = window.setTimeout(() => setBalao(true), 6000);
    return () => {
      window.removeEventListener("scroll", aoRolar);
      window.clearTimeout(t);
    };
  }, []);

  return (
    <div className={`fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 transition-all duration-500 sm:bottom-6 sm:right-6 ${visivel ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}>
      {balao && visivel && (
        <div className="balao relative hidden max-w-[240px] rounded-2xl rounded-br-md bg-papel p-4 pr-9 text-sm sm:block shadow-[0_18px_40px_-16px_rgb(31_35_64/0.45)]">
          <p className="font-bold">Oi! Quer agendar uma avaliação?</p>
          <p className="mt-1 text-tinta-2">A recepção responde pelo WhatsApp.</p>
          <button type="button" onClick={() => setBalao(false)} className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full text-tinta-2 hover:bg-tinta/5" aria-label="Fechar aviso">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
      )}
      <a
        href={whats()}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={visivel ? undefined : -1}
        className="pulso relative isolate grid h-16 w-16 place-items-center rounded-full bg-zap text-white shadow-[0_14px_30px_-10px_rgb(27_127_68/0.9)] transition hover:scale-105"
        aria-label="Conversar com a clínica pelo WhatsApp"
      >
        <IconeZap className="h-8 w-8" />
      </a>
    </div>
  );
}
