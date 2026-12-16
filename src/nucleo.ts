// nucleo.ts — ARA 272 Idiomas em Conversação.
// Forma pares de troca (quem fala X e quer Y com quem fala Y e quer X),
// pontua por disponibilidade e temas em comum e sugere a sessão.
// 100% local: nenhum contato é feito; segredos na entrada são mascarados.

export const VERSAO = "1.0.0";
export const PORTA = 2720;
export const DATA_REFERENCIA = "2026-12-16";

export interface Aprendiz {
  nome: string;
  fala: string;
  aprende: string;
  nivel?: string;
  disponibilidade?: string[];
  temas?: string[];
}

export interface Entrada {
  aprendizes: Aprendiz[];
}

export interface Par {
  a: string;
  b: string;
  idiomas: string;
  pontuacao: number;
  horarios_comuns: string[];
  temas_comuns: string[];
  sessao_sugerida: string;
  tema_sugerido: string;
}

export interface Relatorio {
  agente: string;
  data_referencia: string;
  total_aprendizes: number;
  pares: Par[];
  sem_par: { nome: string; motivo: string }[];
  idiomas: { idioma: string; falantes: number; aprendendo: number }[];
  alertas: string[];
}

const TEMAS_ROTACAO = [
  "apresentações e rotina", "viagens e lugares", "comida e receitas",
  "trabalho e estudos", "filmes e séries", "planos para o fim de semana",
];

export function mascarar(texto: string): string {
  return String(texto).replace(
    /(token|senha|password|secret|api[_-]?key|bearer)\s*[:=]\s*\S+/gi,
    "$1 ••••",
  );
}

function normalizarIdioma(s: unknown): string {
  return mascarar(String(s ?? "")).trim().toLowerCase();
}

function listaTexto(v: unknown): string[] {
  if (!Array.isArray(v)) return [];
  return v.map((x) => mascarar(String(x)).trim()).filter(Boolean);
}

interface Pessoa {
  nome: string;
  fala: string;
  aprende: string;
  nivel: string;
  disponibilidade: string[];
  temas: string[];
}

function preparar(entrada: Entrada): Pessoa[] {
  if (!entrada || !Array.isArray(entrada.aprendizes) || entrada.aprendizes.length === 0) {
    throw new Error("entrada precisa de 'aprendizes': lista não vazia");
  }
  return entrada.aprendizes.map((a) => {
    const nome = mascarar(String(a?.nome ?? "")).trim();
    const fala = normalizarIdioma(a?.fala);
    const aprende = normalizarIdioma(a?.aprende);
    if (!nome) throw new Error("aprendiz sem nome");
    if (!fala || !aprende) throw new Error(`aprendiz ${nome} precisa de 'fala' e 'aprende'`);
    if (fala === aprende) throw new Error(`aprendiz ${nome} já fala o idioma que quer aprender`);
    return {
      nome, fala, aprende,
      nivel: mascarar(String(a?.nivel ?? "não informado")).trim(),
      disponibilidade: listaTexto(a?.disponibilidade),
      temas: listaTexto(a?.temas).map((t) => t.toLowerCase()),
    };
  });
}

function intersecao(a: string[], b: string[]): string[] {
  const conjunto = new Set(b);
  return [...new Set(a.filter((x) => conjunto.has(x)))].sort();
}

/** Pontuação 0–100 de um par complementar; -1 se não forem complementares. */
export function pontuarPar(a: Pessoa, b: Pessoa): number {
  if (!(a.fala === b.aprende && b.fala === a.aprende)) return -1;
  const horarios = intersecao(a.disponibilidade, b.disponibilidade);
  const temas = intersecao(a.temas, b.temas);
  // Base por ser complementar + horário em comum (o que viabiliza a sessão)
  // + temas em comum (o que sustenta a conversa).
  return Math.min(100, 40 + 20 * Math.min(horarios.length, 2) + 10 * Math.min(temas.length, 2));
}

export function analisar(entrada: Entrada): Relatorio {
  const pessoas = preparar(entrada);
  const candidatos: { i: number; j: number; pontos: number }[] = [];
  for (let i = 0; i < pessoas.length; i++) {
    for (let j = i + 1; j < pessoas.length; j++) {
      const pontos = pontuarPar(pessoas[i], pessoas[j]);
      if (pontos >= 0) candidatos.push({ i, j, pontos });
    }
  }
  // Guloso determinístico: melhor par primeiro, desempate por nomes.
  candidatos.sort((x, y) =>
    y.pontos - x.pontos ||
    pessoas[x.i].nome.localeCompare(pessoas[y.i].nome) ||
    pessoas[x.j].nome.localeCompare(pessoas[y.j].nome));
  const usados = new Set<number>();
  const pares: Par[] = [];
  for (const c of candidatos) {
    if (usados.has(c.i) || usados.has(c.j)) continue;
    usados.add(c.i);
    usados.add(c.j);
    const a = pessoas[c.i];
    const b = pessoas[c.j];
    const horarios = intersecao(a.disponibilidade, b.disponibilidade);
    const temas = intersecao(a.temas, b.temas);
    const temaSugerido = temas[0] ?? TEMAS_ROTACAO[pares.length % TEMAS_ROTACAO.length];
    pares.push({
      a: a.nome,
      b: b.nome,
      idiomas: `${a.fala} ↔ ${a.aprende}`,
      pontuacao: c.pontos,
      horarios_comuns: horarios,
      temas_comuns: temas,
      sessao_sugerida: horarios.length
        ? `${horarios[0]} · 30 min (15 em ${a.fala}, 15 em ${a.aprende})`
        : "combinar horário — nenhum em comum na disponibilidade",
      tema_sugerido: temaSugerido,
    });
  }
  const semPar = pessoas
    .filter((_, idx) => !usados.has(idx))
    .map((p) => {
      const existeComplementar = pessoas.some(
        (q) => q !== p && q.fala === p.aprende && q.aprende === p.fala);
      return {
        nome: p.nome,
        motivo: existeComplementar
          ? "par complementar já foi pareado com pontuação maior"
          : `ninguém fala ${p.aprende} querendo aprender ${p.fala} por enquanto`,
      };
    });
  const mapaIdiomas = new Map<string, { idioma: string; falantes: number; aprendendo: number }>();
  for (const p of pessoas) {
    for (const [idioma, campo] of [[p.fala, "falantes"], [p.aprende, "aprendendo"]] as const) {
      const item = mapaIdiomas.get(idioma) ?? { idioma, falantes: 0, aprendendo: 0 };
      item[campo]++;
      mapaIdiomas.set(idioma, item);
    }
  }
  const alertas: string[] = [];
  for (const par of pares) {
    if (par.horarios_comuns.length === 0) {
      alertas.push(`${par.a} × ${par.b}: par formado sem horário em comum — combinar antes da primeira sessão`);
    }
  }
  for (const s of semPar) alertas.push(`${s.nome} ficou sem par: ${s.motivo}`);
  return {
    agente: "ara272",
    data_referencia: DATA_REFERENCIA,
    total_aprendizes: pessoas.length,
    pares,
    sem_par: semPar,
    idiomas: [...mapaIdiomas.values()].sort((x, y) => x.idioma.localeCompare(y.idioma)),
    alertas,
  };
}

export function textoRelatorio(r: Relatorio): string {
  const linhas: string[] = [
    "ARA 272 · Idiomas em Conversação — prática oral com parceiros de troca",
    `Referência: ${r.data_referencia} (demo offline, dados fictícios)`,
    `Aprendizes: ${r.total_aprendizes} · pares formados: ${r.pares.length} · sem par: ${r.sem_par.length}`,
    "",
    "Pares de troca:",
  ];
  for (const p of r.pares) {
    linhas.push(
      `  ${String(p.pontuacao).padStart(3)}  ${p.a} × ${p.b} (${p.idiomas})`,
      `       sessão: ${p.sessao_sugerida} · tema: ${p.tema_sugerido}` +
        (p.temas_comuns.length ? ` · temas em comum: ${p.temas_comuns.join(", ")}` : ""),
    );
  }
  if (r.sem_par.length) {
    linhas.push("", "Sem par por enquanto:");
    for (const s of r.sem_par) linhas.push(`  ${s.nome} — ${s.motivo}`);
  }
  linhas.push("", "Idiomas na rede:");
  for (const i of r.idiomas) {
    linhas.push(`  ${i.idioma}: ${i.falantes} falante(s), ${i.aprendendo} aprendendo`);
  }
  if (r.alertas.length) {
    linhas.push("", "Alertas:");
    for (const a of r.alertas) linhas.push(`  ! ${a}`);
  }
  linhas.push(
    "",
    "Nota: o pareamento é só uma sugestão local — combine horário, lugar e",
    "regras da conversa com seu par; ninguém é contatado automaticamente.",
  );
  return linhas.join("\n") + "\n";
}
