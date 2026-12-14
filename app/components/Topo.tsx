"use client";

import { useEffect, useRef, useState } from "react";
import { whats } from "@/lib/clinica";
import { IconeZap, Logo } from "./ui";

const LINKS = [
  { href: "#comecar", nome: "Por onde começar" },
  { href: "#especialidades", nome: "Especialidades" },
  { href: "#equipe", nome: "Equipe" },
  { href: "#como-funciona", nome: "Como funciona" },
  { href: "#duvidas", nome: "Dúvidas" },
  { href: "#contato", nome: "Contato" },
];

export default function Topo() {
  const [rolou, setRolou] = useState(false);
  const [aberto, setAberto] = useState(false);
  const [ativo, setAtivo] = useState("");
  const [progresso, setProgresso] = useState(0);
  const fechar = useRef<HTMLButtonElement>(null);
  const abrir = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const aoRolar = () => {
      const y = window.scrollY;
      setRolou(y > 12);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgresso(max > 0 ? Math.min(1, y / max) : 0);
    };
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });

    const secoes = LINKS.map((l) => document.querySelector(l.href)).filter((s): s is Element => !!s);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setAtivo(`#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    secoes.forEach((s) => io.observe(s));
    return () => {
      window.removeEventListener("scroll", aoRolar);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!aberto) return;
    document.body.style.overflow = "hidden";
    fechar.current?.focus();
    const botao = abrir.current;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    window.addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", esc);
      botao?.focus();
    };
  }, [aberto]);

  return (
    <>
      <a href="#conteudo" className="sr-only z-[70] rounded-lg bg-tinta px-4 py-2 text-papel focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Pular para o conteúdo
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${rolou ? "bg-papel/90 shadow-[0_8px_30px_-20px_rgb(31_35_64/0.5)] backdrop-blur-md" : "bg-transparent"}`}
        style={{ animation: "entra 0.8s var(--ease-suave) both" }}
      >
        <div className={`mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 transition-all duration-500 sm:px-6 ${rolou ? "py-2.5" : "py-4"}`}>
          <a href="#inicio" className="rounded-lg">
            <Logo />
            <span className="sr-only">, voltar ao início</span>
          </a>
          <nav aria-label="Seções" className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className={`relative whitespace-nowrap rounded-full px-3 py-2 text-[0.92rem] font-semibold transition-colors hover:text-azul-e ${ativo === l.href ? "text-azul-e" : "text-tinta"}`}
                    aria-current={ativo === l.href ? "location" : undefined}
                  >
                    {l.nome}
                    <span className={`absolute inset-x-3 -bottom-0.5 h-[3px] origin-left rounded-full bg-amar transition-transform duration-500 ${ativo === l.href ? "scale-x-100" : "scale-x-0"}`} />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <a
              href={whats()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full bg-zap px-4 py-2.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:shadow-lg sm:inline-flex"
            >
              <IconeZap className="h-4 w-4" /> Agendar avaliação
            </a>
            <button
              ref={abrir}
              type="button"
              onClick={() => setAberto(true)}
              className="grid h-11 w-11 place-items-center rounded-full border-2 border-tinta/15 bg-papel xl:hidden"
              aria-label="Abrir menu"
              aria-expanded={aberto}
              aria-controls="menu-celular"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <path d="M4 7h16M4 12h10M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-[3px] overflow-hidden" aria-hidden="true">
          <div
            className="h-full origin-left bg-[linear-gradient(90deg,#e04a33_0_25%,#f4b223_25%_50%,#2f9e57_50%_75%,#2b6fd6_75%)]"
            style={{ transform: `scaleX(${progresso})` }}
          />
        </div>
      </header>

      <div
        id="menu-celular"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`fixed inset-0 z-[60] flex flex-col bg-tinta px-6 pb-8 pt-5 text-papel transition-[clip-path] duration-700 xl:hidden ${aberto ? "menu-aberto [clip-path:circle(150%_at_92%_5%)]" : "pointer-events-none invisible [clip-path:circle(0%_at_92%_5%)]"}`}
        style={{ transitionTimingFunction: "var(--ease-suave)" }}
      >
        <div className="flex items-center justify-between">
          <Logo claro />
          <button ref={fechar} type="button" onClick={() => setAberto(false)} className="grid h-11 w-11 place-items-center rounded-full bg-papel/10" aria-label="Fechar menu">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <nav aria-label="Seções" className="mt-10 flex-1">
          <ul className="space-y-1">
            {LINKS.map((l, i) => (
              <li key={l.href} className="menu-link" style={{ "--i": i } as React.CSSProperties}>
                <a href={l.href} onClick={() => setAberto(false)} className="flex items-center gap-4 py-2.5 font-title text-3xl font-semibold">
                  <span className="h-3 w-3 rounded-[4px]" style={{ background: ["#e04a33", "#f4b223", "#2f9e57", "#2b6fd6"][i % 4] }} aria-hidden="true" />
                  {l.nome}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={whats()}
          target="_blank"
          rel="noopener noreferrer"
          className="menu-link flex items-center justify-center gap-2 rounded-full bg-zap px-6 py-4 font-bold text-white"
          style={{ "--i": LINKS.length } as React.CSSProperties}
        >
          <IconeZap /> Agendar pelo WhatsApp
        </a>
      </div>
    </>
  );
}
