import { ImageResponse } from "next/og";
import { CLINICA } from "@/lib/clinica";
import { QUADRO } from "@/lib/puzzle";

export const alt = `${CLINICA.completo}, clínica fictícia de demonstração. ${CLINICA.lema}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const cores = { a: "#e04a33", b: "#f4b223", c: "#2f9e57", d: "#2b6fd6" } as const;
const pecas = (Object.keys(cores) as (keyof typeof cores)[])
  .map((k) => `<path d="${QUADRO[k]}" fill="${cores[k]}" stroke="#fbf6ec" stroke-width="6" stroke-linejoin="round"/>`)
  .join("");
const svg = `data:image/svg+xml;base64,${Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -6 212 212">${pecas}</svg>`).toString("base64")}`;

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", background: "#fbf6ec", padding: 72, gap: 64 }}>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 28, fontWeight: 700, color: "#b3321e", letterSpacing: 4 }}>CLÍNICA FICTÍCIA · DEMONSTRAÇÃO</div>
          <div style={{ fontSize: 84, fontWeight: 800, color: "#1f2340", marginTop: 16, lineHeight: 1 }}>Clínica Encaixe</div>
          <div style={{ fontSize: 30, color: "#4b5070", marginTop: 12 }}>Desenvolvimento infanto juvenil</div>
          <div style={{ fontSize: 40, color: "#1f2340", marginTop: 40, lineHeight: 1.2 }}>{CLINICA.lema}</div>
        </div>
        <img src={svg} width={380} height={380} alt="" />
      </div>
    ),
    size,
  );
}
