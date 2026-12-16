import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import type { AddressInfo } from "node:net";
import { criarServidor } from "../src/servidor.ts";

let servidor: Server;
let base: string;

before(async () => {
  servidor = criarServidor();
  await new Promise<void>((resolve) => servidor.listen(0, "127.0.0.1", resolve));
  base = `http://127.0.0.1:${(servidor.address() as AddressInfo).port}`;
});

after(async () => {
  await new Promise<void>((resolve) => servidor.close(() => resolve()));
});

test("health", async () => {
  const r = await fetch(`${base}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara272", porta: 2720 });
});

test("demo e página", async () => {
  const r = await fetch(`${base}/api/demo`);
  const dados = (await r.json()) as { pares: unknown[] };
  assert.equal(dados.pares.length, 4);
  const pagina = await (await fetch(`${base}/`)).text();
  assert.match(pagina, /Idiomas em/);
  assert.match(pagina, /2720/);
});

test("POST /api/parear", async () => {
  const r = await fetch(`${base}/api/parear`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      aprendizes: [
        { nome: "A", fala: "português", aprende: "inglês" },
        { nome: "B", fala: "inglês", aprende: "português" },
      ],
    }),
  });
  assert.equal(r.status, 200);
  const dados = (await r.json()) as { pares: unknown[] };
  assert.equal(dados.pares.length, 1);
});

test("POST inválido e rota desconhecida", async () => {
  const r = await fetch(`${base}/api/parear`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: "{}",
  });
  assert.equal(r.status, 400);
  const r404 = await fetch(`${base}/nada`);
  assert.equal(r404.status, 404);
});
