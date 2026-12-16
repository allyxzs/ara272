// grafico.ts — SVG determinístico: pontuação de cada par de troca.
import { demo } from "./demo.ts";
import type { Relatorio } from "./nucleo.ts";

function escapar(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function graficoSvg(r: Relatorio = demo()): string {
  const altura = 120 + 44 * Math.max(r.pares.length, 1);
  const partes: string[] = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="880" height="${altura}" viewBox="0 0 880 ${altura}">`,
    `<rect width="880" height="${altura}" fill="#04121f"/>`,
    `<text x="36" y="48" font-family="sans-serif" font-size="26" font-weight="bold" fill="#f0f9ff">Pares de troca — pontuação do pareamento</text>`,
    `<text x="36" y="76" font-family="sans-serif" font-size="14" fill="#7dd3fc">complementaridade, horários e temas em comum (demo offline)</text>`,
  ];
  r.pares.forEach((p, i) => {
    const y = 108 + 44 * i;
    partes.push(
      `<text x="36" y="${y + 16}" font-family="sans-serif" font-size="15" fill="#e0f2fe">${escapar(p.a)} × ${escapar(p.b)} (${escapar(p.idiomas)})</text>`,
      `<rect x="360" y="${y}" width="370" height="20" rx="10" fill="#0c2a42"/>`,
      `<rect x="360" y="${y}" width="${Math.round(370 * p.pontuacao / 100)}" height="20" rx="10" fill="#38bdf8"/>`,
      `<text x="744" y="${y + 16}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#bae6fd">${p.pontuacao}</text>`,
    );
  });
  partes.push("</svg>");
  return partes.join("\n") + "\n";
}
