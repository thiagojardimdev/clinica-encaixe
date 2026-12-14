import Link from "next/link";
import type { CSSProperties } from "react";
import { CLINICA, DEMO, ENDERECO_LINHA, MARQUEE, whats } from "@/lib/clinica";
import Abertura from "./components/Abertura";
import BotaoZap from "./components/BotaoZap";
import Duvidas from "./components/Duvidas";
import Equipe from "./components/Equipe";
import Especialidades from "./components/Especialidades";
import Guia from "./components/Guia";
import Movimento from "./components/Movimento";
import Topo from "./components/Topo";
import Trilha from "./components/Trilha";
import { IconeZap, Logo, Marca, Peca, Rotulo, Seta, Titulo } from "./components/ui";

const CORES = ["#e04a33", "#f4b223", "#2f9e57", "#2b6fd6"];

function Letreiro() {
  const itens = [...MARQUEE, ...MARQUEE];
  return (
    <div className="letreiro-wrap overflow-hidden border-y-2 border-tinta bg-amar py-4" aria-hidden="true">
      <div className="letreiro">
        {itens.map((t, i) => (
          <span key={i} className="flex items-center gap-6 pr-6 font-title text-xl font-semibold whitespace-nowrap sm:text-2xl">
            {t}
            <span className="inline-block h-4 w-4 rotate-12 rounded-[5px]" style={{ background: i % 4 === 1 ? "#1f2340" : CORES[i % 4] }} />
          </span>
        ))}
      </div>
    </div>
  );
}

function Familia() {
  const blocos = [
    { t: "A criança inteira", d: "Fala, aprendizagem, emoções e corpo andam juntos. Por isso a equipe troca informações entre si.", c: "#e04a33" },
    { t: "A família no centro", d: "Pais e cuidadores recebem orientação para continuar o trabalho em casa, no dia a dia.", c: "#f4b223" },
    { t: "Quem cuida também", d: "Tem massoterapia para aliviar o cansaço de quem cuida, porque quem cuida também precisa de cuidado.", c: "#2f9e57" },
  ];
  return (
    <section className="relative overflow-hidden bg-lavanda py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <Rotulo cor="text-azul-e">O jeito Encaixe</Rotulo>
            <Titulo texto="Desenvolvimento não é corrida. É encaixe." giz="encaixe." cor="#e04a33" className="text-4xl leading-[1.08] sm:text-5xl" />
            <p className="reveal mt-5 max-w-lg text-tinta-2" data-reveal>
              Cada criança tem o próprio ritmo. O papel da clínica é descobrir quais peças ainda faltam e ajudar a encaixar uma de cada vez, com paciência e carinho.
            </p>
            <div className="reveal mt-8 inline-flex items-center gap-3 rounded-[1.4rem] bg-papel p-3 pr-5" data-reveal>
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[linear-gradient(135deg,#f4b223,#e04a33_55%,#2b6fd6)] text-white" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </span>
              <span>
                <span className="block font-bold">Depoimentos de famílias e fotos do espaço</span>
                <span className="block text-sm text-tinta-2">entram aqui no site de uma clínica de verdade</span>
              </span>
            </div>
          </div>
          <ul className="grid gap-4">
            {blocos.map((b, i) => (
              <li
                key={b.t}
                className="reveal reveal-dir flex items-start gap-5 rounded-[1.6rem] bg-papel p-6"
                data-reveal
                style={{ "--i": i, marginLeft: `${i * 6}%` } as CSSProperties}
              >
                <span className="w-12 shrink-0"><Peca cor={b.c} girar={i * 90} /></span>
                <span>
                  <span className="block font-title text-2xl font-semibold">{b.t}</span>
                  <span className="mt-1 block text-tinta-2">{b.d}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Icone({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

function Contato() {
  const itens = [
    { rot: "WhatsApp", val: CLINICA.whatsappVisivel, href: whats(), cor: "bg-zap", icone: <IconeZap className="h-5 w-5" /> },
    { rot: "Endereço", val: ENDERECO_LINHA, href: "", cor: "bg-verm", icone: <Icone d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z M12 12.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" /> },
  ];
  return (
    <section id="contato" className="bg-tinta py-20 text-papel sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <Rotulo cor="text-amar">Contato</Rotulo>
          <Titulo texto="Vamos montar esse quebra-cabeça juntos?" giz="juntos?" className="text-4xl leading-[1.08] sm:text-5xl" />
          <p className="reveal mt-5 text-papel/80" data-reveal>
            Chame no WhatsApp, conte a idade da criança e o que tem observado. A recepção explica horários, valores e por qual especialidade começar.
          </p>
          <ul className="mt-8 space-y-3">
            {itens.map((it, i) => (
              <li key={it.rot} className="reveal" data-reveal style={{ "--i": i } as CSSProperties}>
                {it.href ? (
                  <a href={it.href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-[1.3rem] border-2 border-papel/10 p-4 transition hover:border-papel/40 hover:bg-papel/5">
                    <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-[0.9rem] text-white ${it.cor}`} aria-hidden="true">
                      {it.icone}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-bold uppercase tracking-[0.16em] text-papel/60">{it.rot}</span>
                      <span className="block font-semibold break-words">{it.val}</span>
                    </span>
                    <Seta className="h-4 w-4 shrink-0 transition group-hover:translate-x-1" />
                  </a>
                ) : (
                  <div className="flex items-center gap-4 rounded-[1.3rem] border-2 border-papel/10 p-4">
                    <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-[0.9rem] text-white ${it.cor}`} aria-hidden="true">
                      {it.icone}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-bold uppercase tracking-[0.16em] text-papel/60">{it.rot}</span>
                      <span className="block font-semibold break-words">{it.val}</span>
                    </span>
                  </div>
                )}
              </li>
            ))}
            <li className="reveal flex items-center gap-4 rounded-[1.3rem] border-2 border-dashed border-papel/15 p-4" data-reveal style={{ "--i": 2 } as CSSProperties}>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[0.9rem] bg-amar text-tinta" aria-hidden="true">
                <Icone d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M12 7v5l3 2" />
              </span>
              <span>
                <span className="block text-xs font-bold uppercase tracking-[0.16em] text-papel/60">Horário</span>
                <span className="block font-semibold">Consulte pelo WhatsApp</span>
              </span>
            </li>
          </ul>
          <a
            href={whats()}
            target="_blank"
            rel="noopener noreferrer"
            className="reveal mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-zap px-7 py-4 text-lg font-bold text-white transition hover:-translate-y-0.5 sm:w-auto"
            data-reveal
          >
            <IconeZap /> Agendar uma avaliação
          </a>
        </div>
        <div className="reveal reveal-pop relative" data-reveal>
          <div className="absolute -left-4 -top-6 z-10 w-16 sm:w-20" aria-hidden="true">
            <Peca cor="#f4b223" girar={-15} />
          </div>
          <div className="relative flex h-full min-h-[360px] flex-col items-center justify-center gap-4 overflow-hidden rounded-[2rem] border-4 border-papel/10 bg-papel/5 px-8 text-center">
            <svg viewBox="0 0 400 360" className="absolute inset-0 h-full w-full text-papel/10" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <path d="M-10 110 H410 M-10 250 H410 M130 -10 V370 M280 -10 V370" stroke="currentColor" strokeWidth="14" strokeLinecap="round" fill="none" />
            </svg>
            <Marca className="relative h-12 w-12" />
            <p className="relative font-title text-2xl font-semibold">Mapa ilustrativo</p>
            <p className="relative max-w-xs text-sm text-papel/75">A clínica é fictícia. Num site de verdade, aqui entra o mapa do Google com o endereço.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Rodape() {
  return (
    <footer className="border-t-2 border-papel/10 bg-tinta pb-28 pt-12 text-papel/75 sm:pb-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <Logo claro />
          <p className="mt-4 text-sm">{CLINICA.completo}. {ENDERECO_LINHA}.</p>
        </div>
        <div className="text-sm md:text-right">
          <p>
            {CLINICA.nome} é uma clínica fictícia, criada para demonstração. Nomes, profissionais e endereço são exemplos. Site por{" "}
            <a href={DEMO.site} className="underline underline-offset-4 hover:text-papel">
              {DEMO.autor}
            </a>
            .
          </p>
          <p className="mt-1">As informações deste site não substituem a avaliação de um profissional.</p>
          <p className="mt-4 text-papel/55">
            Site de demonstração · 2026 ·{" "}
            <Link href="/privacidade" className="underline underline-offset-4 hover:text-papel">Privacidade</Link>
          </p>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-6xl justify-center px-4 opacity-30" aria-hidden="true">
        <Marca className="h-8 w-8" />
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Topo />
      <main id="conteudo" className="overflow-x-clip">
        <Abertura />
        <Letreiro />
        <Guia />
        <Especialidades />
        <Equipe />
        <Familia />
        <Trilha />
        <Duvidas />
        <Contato />
      </main>
      <Rodape />
      <BotaoZap />
      <Movimento />
    </>
  );
}
