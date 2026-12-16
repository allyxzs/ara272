import { test } from "node:test";
import assert from "node:assert/strict";
import { demo, entradaDemo } from "../src/demo.ts";
import { graficoSvg } from "../src/grafico.ts";
import { analisar, mascarar, textoRelatorio } from "../src/nucleo.ts";

test("demo forma 4 pares e deixa 1 sem par", () => {
  const r = demo();
  assert.equal(r.total_aprendizes, 9);
  assert.equal(r.pares.length, 4);
  assert.equal(r.sem_par.length, 1);
  assert.equal(r.sem_par[0].nome, "Ivy");
  assert.match(r.sem_par[0].motivo, /japonês/);
});

test("demo é determinística (relatório e gráfico)", () => {
  assert.deepEqual(demo(), demo());
  assert.equal(textoRelatorio(demo()), textoRelatorio(demo()));
  assert.equal(graficoSvg(), graficoSvg());
});

test("pares são complementares e ninguém repete", () => {
  const r = demo();
  const nomes = r.pares.flatMap((p) => [p.a, p.b]);
  assert.equal(new Set(nomes).size, nomes.length);
  for (const p of r.pares) assert.match(p.idiomas, /↔/);
});

test("sessão sugerida usa horário comum e metade/metade", () => {
  const r = demo();
  const anaBen = r.pares.find((p) => [p.a, p.b].includes("Ana"));
  assert.ok(anaBen);
  assert.match(anaBen.sessao_sugerida, /seg 19h/);
  assert.match(anaBen.sessao_sugerida, /15 em português, 15 em inglês/);
  assert.equal(anaBen.tema_sugerido, "cinema");
});

test("pontuação premia horário e tema em comum", () => {
  const r = analisar({
    aprendizes: [
      { nome: "A", fala: "português", aprende: "inglês", disponibilidade: ["seg 19h"], temas: ["cinema"] },
      { nome: "B", fala: "inglês", aprende: "português", disponibilidade: ["seg 19h"], temas: ["cinema"] },
      { nome: "C", fala: "espanhol", aprende: "francês", disponibilidade: [], temas: [] },
      { nome: "D", fala: "francês", aprende: "espanhol", disponibilidade: [], temas: [] },
    ],
  });
  const ab = r.pares.find((p) => p.a === "A");
  const cd = r.pares.find((p) => p.a === "C");
  assert.equal(ab?.pontuacao, 70);
  assert.equal(cd?.pontuacao, 40);
  assert.match(cd?.sessao_sugerida ?? "", /combinar horário/);
  assert.ok(r.alertas.some((a) => a.includes("sem horário em comum")));
});

test("idiomas agregados", () => {
  const r = demo();
  const pt = r.idiomas.find((i) => i.idioma === "português");
  assert.equal(pt?.falantes, 3);
  assert.equal(pt?.aprendendo, 4);
});

test("entrada inválida falha com mensagem clara", () => {
  assert.throws(() => analisar({ aprendizes: [] }), /aprendizes/);
  assert.throws(
    () => analisar({ aprendizes: [{ nome: "X", fala: "inglês", aprende: "inglês" }] }),
    /já fala/);
  assert.throws(
    () => analisar({ aprendizes: [{ nome: "", fala: "inglês", aprende: "francês" }] }),
    /sem nome/);
});

test("segredo mascarado na saída", () => {
  const r = analisar({
    aprendizes: [
      { nome: "Ana token=abc123secreto", fala: "português", aprende: "inglês" },
      { nome: "Ben", fala: "inglês", aprende: "português" },
    ],
  });
  assert.ok(!textoRelatorio(r).includes("abc123secreto"));
  assert.match(mascarar("senha: minhasenha"), /••••/);
});

test("exemplo da demo bate com a entrada documentada", () => {
  assert.equal(entradaDemo().aprendizes.length, 9);
  assert.ok(graficoSvg().includes("Ana × Ben"));
});
