"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { CLINICA, ESPECIALIDADES, SINAIS, whats } from "@/lib/clinica";
import { COR, IconeZap, Peca, Rotulo, Titulo } from "./ui";

export default function Guia() {
  const [marcados, setMarcados] = useState<string[]>([]);

  const indicadas = useMemo(() => {
    const conta = new Map<string, number>();
    for (const s of SINAIS) if (marcados.includes(s.id)) for (const e of s.indica) conta.set(e, (conta.get(e) ?? 0) + 1);
    return ESPECIALIDADES.filter((e) => conta.has(e.id)).sort((a, b) => (conta.get(b.id) ?? 0) - (conta.get(a.id) ?? 0));
  }, [marcados]);

  const alternar = (id: string) => setMarcados((m) => (m.includes(id) ? m.filter((x) => x !== id) : [...m, id]));

  const mensagem = useMemo(() => {
    const sinais = SINAIS.filter((s) => marcados.includes(s.id)).map((s) => `• ${s.texto}`);
    return [
      `Olá! Vim pelo site da ${CLINICA.nome} e gostaria de agendar uma avaliação.`,
      sinais.length ? `\nTenho observado:\n${sinais.join("\n")}` : "",
      "\nIdade da criança: ",
    ].join("\n");
  }, [marcados]);

  return (
    <section id="comecar" className="relative bg-tinta py-20 text-papel sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div>
            <Rotulo cor="text-amar">Por onde começar?</Rotulo>
            <Titulo texto="Conte o que você tem percebido. A gente mostra o caminho." giz="caminho." className="text-4xl leading-[1.08] sm:text-5xl" />
            <p className="reveal mt-5 text-papel/80" data-reveal>
              Marque o que aparece no dia a dia do seu filho ou da sua filha. O guia mostra quais especialidades costumam participar desse cuidado e já prepara a mensagem para a recepção.
            </p>

            <fieldset className="mt-8">
              <legend className="sr-only">O que você tem observado</legend>
              <div className="flex flex-wrap gap-2.5">
                {SINAIS.map((s, i) => {
                  const on = marcados.includes(s.id);
                  return (
                    <button
                      key={s.id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => alternar(s.id)}
                      className={`chip reveal flex items-center gap-2 rounded-2xl border-2 px-4 py-2.5 text-left text-[0.95rem] font-semibold ${on ? "border-amar bg-amar text-tinta" : "border-papel/20 bg-papel/5 text-papel hover:border-papel/50"}`}
                      data-reveal
                      style={{ "--i": i * 0.6 } as CSSProperties}
                    >
                      <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-md border-2 transition ${on ? "border-tinta bg-tinta text-amar" : "border-papel/40"}`} aria-hidden="true">
                        {on && (
                          <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M3 8.5 6.5 12 13 4.5" />
                          </svg>
                        )}
                      </span>
                      {s.texto}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>

          <div className="reveal reveal-dir lg:sticky lg:top-24 lg:self-start lg:pt-14" data-reveal>
            <div className="relative overflow-hidden rounded-[2rem] bg-papel p-6 text-tinta sm:p-8" aria-live="polite">
              <div className="pointer-events-none absolute -right-6 -top-8 w-28 opacity-90" aria-hidden="true">
                <Peca cor="#f4b223" girar={20} />
              </div>
              {indicadas.length === 0 ? (
                <div className="py-6">
                  <p className="font-title text-2xl font-semibold">Seu quebra-cabeça aparece aqui</p>
                  <p className="mt-3 max-w-sm text-tinta-2">Marque um ou mais itens ao lado. Se ainda não sabe dizer o que é, tudo bem: a primeira conversa serve exatamente para isso.</p>
                  <div className="mt-8 grid grid-cols-4 gap-3 opacity-25" aria-hidden="true">
                    {["#e04a33", "#f4b223", "#2f9e57", "#2b6fd6"].map((c, i) => (
                      <div key={c} className="flutua" style={{ "--atraso": `${i * 0.4}s`, "--r": `${i * 7 - 10}deg` } as CSSProperties}>
                        <Peca cor={c} />
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  <p className="font-title text-2xl font-semibold">
                    {indicadas.length === 1 ? "1 especialidade" : `${indicadas.length} especialidades`} costuma{indicadas.length === 1 ? "" : "m"} ajudar
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {indicadas.slice(0, 6).map((e, i) => (
                      <li key={`${e.id}-${marcados.length}`} className={`entra flex items-start gap-3 rounded-2xl p-3 ${COR[e.cor].claro}`} style={{ "--i": i } as CSSProperties}>
                        <span className="mt-0.5 w-8 shrink-0"><Peca cor={COR[e.cor].hex} girar={i * 35} /></span>
                        <span>
                          <span className="block font-bold">{e.nome}</span>
                          {e.quem && <span className="block text-sm text-tinta-2">com {e.quem}</span>}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={whats(mensagem)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 flex items-center justify-center gap-2 rounded-full bg-zap px-6 py-3.5 font-bold text-white transition hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    <IconeZap /> Enviar para a recepção
                  </a>
                  <button type="button" onClick={() => setMarcados([])} className="mt-3 w-full text-center text-sm font-semibold text-tinta-2 underline underline-offset-4 hover:text-tinta">
                    Limpar e começar de novo
                  </button>
                </>
              )}
              <p className="mt-6 border-t-2 border-dashed border-tinta/10 pt-4 text-[0.8rem] leading-snug text-tinta-2">
                Este guia não é diagnóstico e não grava nada: ele só ajuda a família a conversar com a equipe. Quem avalia e indica o tratamento são os profissionais da clínica.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
