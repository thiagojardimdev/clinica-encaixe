type P = [number, number];

/** Um lado da peça, percorrido no sentido horário. k = 1 encaixe para fora, -1 para dentro, 0 reto. */
function lado(a: P, b: P, k: number) {
  const [x0, y0] = a;
  const len = Math.hypot(b[0] - x0, b[1] - y0);
  const ux = (b[0] - x0) / len;
  const uy = (b[1] - y0) / len;
  const nx = uy;
  const ny = -ux;
  const pt = (u: number, v: number) => {
    const s = len / 100;
    return `${(x0 + ux * u * s + nx * v * s * k).toFixed(2)} ${(y0 + uy * u * s + ny * v * s * k).toFixed(2)}`;
  };
  if (k === 0) return `L ${b[0]} ${b[1]}`;
  return [
    `L ${pt(38, 0)}`,
    `C ${pt(40, 9)} ${pt(29, 7)} ${pt(29, 17)}`,
    `C ${pt(29, 29)} ${pt(71, 29)} ${pt(71, 17)}`,
    `C ${pt(71, 7)} ${pt(60, 9)} ${pt(62, 0)}`,
    `L ${b[0]} ${b[1]}`,
  ].join(" ");
}

/**
 * Caminho SVG de uma peça quadrada (x, y, tamanho) com encaixes em cima, direita, embaixo e esquerda.
 * `cantos` arredonda os cantos externos (ordem: sup. esq., sup. dir., inf. dir., inf. esq.).
 */
export function peca(x: number, y: number, t: number, enc: [number, number, number, number], cantos: [number, number, number, number] = [0, 0, 0, 0]) {
  const [ce, cd, cid, cie] = cantos;
  const tl: P = [x, y];
  const tr: P = [x + t, y];
  const br: P = [x + t, y + t];
  const bl: P = [x, y + t];
  const parts = [`M ${x} ${y + ce}`, ce ? `Q ${x} ${y} ${x + ce} ${y}` : ""];
  parts.push(lado([x + ce, y], [tr[0] - cd, tr[1]], enc[0]));
  if (cd) parts.push(`Q ${tr[0]} ${tr[1]} ${tr[0]} ${tr[1] + cd}`);
  parts.push(lado([tr[0], tr[1] + cd], [br[0], br[1] - cid], enc[1]));
  if (cid) parts.push(`Q ${br[0]} ${br[1]} ${br[0] - cid} ${br[1]}`);
  parts.push(lado([br[0] - cid, br[1]], [bl[0] + cie, bl[1]], enc[2]));
  if (cie) parts.push(`Q ${bl[0]} ${bl[1]} ${bl[0]} ${bl[1] - cie}`);
  parts.push(lado([bl[0], bl[1] - cie], [tl[0], tl[1] + ce], enc[3]));
  parts.push("Z");
  return parts.filter(Boolean).join(" ");
}

/** Quebra-cabeça 2×2 (cada peça com 100 de lado) usado no logo e no topo. */
export const QUADRO = {
  a: peca(0, 0, 100, [0, 1, -1, 0], [22, 0, 0, 0]),
  b: peca(100, 0, 100, [0, 0, 1, -1], [0, 22, 0, 0]),
  c: peca(0, 100, 100, [1, -1, 0, 0], [0, 0, 0, 22]),
  d: peca(100, 100, 100, [-1, 0, 0, 1], [0, 0, 22, 0]),
};
