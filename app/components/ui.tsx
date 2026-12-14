import type { CSSProperties, ReactNode } from "react";
import { QUADRO, peca } from "@/lib/puzzle";
import type { Cor } from "@/lib/clinica";

export const COR: Record<Cor, { fundo: string; texto: string; claro: string; hex: string }> = {
  verm: { fundo: "bg-verm", texto: "text-verm-e", claro: "bg-[#fbe3dd]", hex: "#e04a33" },
  amar: { fundo: "bg-amar", texto: "text-amar-e", claro: "bg-[#fdf0cf]", hex: "#f4b223" },
  verde: { fundo: "bg-verde", texto: "text-verde-e", claro: "bg-[#dcf1e3]", hex: "#2f9e57" },
  azul: { fundo: "bg-azul", texto: "text-azul-e", claro: "bg-[#dde8fa]", hex: "#2b6fd6" },
};

/** Logo provisório: quebra-cabeça 2×2 nas quatro cores da marca. */
export function Marca({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="-4 -4 208 208" className={className} aria-hidden="true">
      <path d={QUADRO.a} fill="#e04a33" />
      <path d={QUADRO.b} fill="#f4b223" />
      <path d={QUADRO.c} fill="#2f9e57" />
      <path d={QUADRO.d} fill="#2b6fd6" />
      <g fill="none" stroke="#fbf6ec" strokeWidth="6" strokeLinejoin="round">
        <path d={QUADRO.a} />
        <path d={QUADRO.b} />
        <path d={QUADRO.c} />
        <path d={QUADRO.d} />
      </g>
    </svg>
  );
}

const LETRAS = ["#b3321e", "#8a5d00", "#1d7a43", "#2259b8", "#b3321e", "#1d7a43", "#2259b8"];
const LETRAS_CLARO = ["#ff8a73", "#ffc94d", "#6fd896", "#80adff", "#ff8a73", "#6fd896", "#80adff"];

export function Logo({ claro = false }: { claro?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <Marca className="h-10 w-10 shrink-0" />
      <span className="leading-none">
        <span className={`block font-title text-[1.45rem] font-bold tracking-tight ${claro ? "text-papel" : "text-tinta"}`}>
          Clínica{" "}
          {"Encaixe".split("").map((l, i) => (
            <span key={i} style={{ color: (claro ? LETRAS_CLARO : LETRAS)[i] }}>
              {l}
            </span>
          ))}
        </span>
        <span className={`mt-1 block whitespace-nowrap text-[0.56rem] font-semibold uppercase tracking-[0.12em] sm:text-[0.62rem] sm:tracking-[0.18em] ${claro ? "text-papel/75" : "text-tinta-2"}`}>
          Desenvolvimento infanto juvenil
        </span>
      </span>
    </span>
  );
}

/** Peça solta (decoração e marcador de cartão). */
export function Peca({ cor, className = "", girar = 0 }: { cor: string; className?: string; girar?: number }) {
  return (
    <svg viewBox="-2 -30 134 134" className={className} aria-hidden="true" style={{ rotate: `${girar}deg` }}>
      <path d={peca(0, 0, 100, [1, 1, -1, -1], [16, 0, 16, 0])} fill={cor} />
    </svg>
  );
}

const limpa = (s: string) => s.replace(/[.,!?]/g, "");

/** Título de seção: as palavras sobem uma a uma; `giz` destaca uma palavra com sublinhado desenhado. */
export function Titulo({ texto, giz, cor = "#f4b223", as: Tag = "h2", className = "" }: { texto: string; giz?: string; cor?: string; as?: "h1" | "h2"; className?: string }) {
  const palavras = texto.split(" ");
  return (
    <Tag className={`palavras font-title font-semibold tracking-tight text-balance ${className}`} data-reveal>
      {palavras.map((p, i) => (
        <span key={i}>
          <span className="p">
            <span style={{ "--w": i } as CSSProperties}>
              {giz && limpa(p) === limpa(giz) ? <Giz cor={cor}>{p}</Giz> : p}
            </span>
          </span>
          {i < palavras.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}

export function Giz({ children, cor }: { children: ReactNode; cor: string }) {
  return (
    <span className="giz">
      <span className="relative z-10">{children}</span>
      <svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true">
        <path d="M3 13 C 40 5, 90 4, 130 9 S 185 15, 197 7" fill="none" stroke={cor} strokeWidth="7" strokeLinecap="round" pathLength={1} />
      </svg>
    </span>
  );
}

export function Rotulo({ children, cor = "text-verm-e" }: { children: ReactNode; cor?: string }) {
  return (
    <p className={`reveal mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] ${cor}`} data-reveal>
      <span className="inline-block h-2.5 w-2.5 rounded-[3px] bg-current" aria-hidden="true" />
      {children}
    </p>
  );
}

export function IconeZap({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

export function Seta({ className = "h-4 w-4", dir = "dir" }: { className?: string; dir?: "dir" | "esq" | "baixo" }) {
  const rot = dir === "esq" ? 180 : dir === "baixo" ? 90 : 0;
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ rotate: `${rot}deg` }}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
