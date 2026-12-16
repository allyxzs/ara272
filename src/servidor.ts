// servidor.ts — HTTP local (node:http), só 127.0.0.1.
import { createServer, type Server } from "node:http";
import { demo } from "./demo.ts";
import { analisar, PORTA, type Entrada } from "./nucleo.ts";
import { PAGINA } from "./pagina.ts";

function json(res: import("node:http").ServerResponse, codigo: number, valor: unknown) {
  const corpo = JSON.stringify(valor);
  res.writeHead(codigo, { "content-type": "application/json; charset=utf-8" });
  res.end(corpo);
}

export function criarServidor(): Server {
  return createServer((req, res) => {
    const rota = (req.url ?? "/").split("?")[0];
    if (req.method === "GET" && rota === "/") {
      res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
      res.end(PAGINA);
    } else if (req.method === "GET" && rota === "/api/health") {
      json(res, 200, { ok: true, agente: "ara272", porta: PORTA });
    } else if (req.method === "GET" && rota === "/api/demo") {
      json(res, 200, demo());
    } else if (req.method === "POST" && rota === "/api/parear") {
      let corpo = "";
      req.on("data", (parte) => { corpo += parte; });
      req.on("end", () => {
        try {
          json(res, 200, analisar(JSON.parse(corpo || "{}") as Entrada));
        } catch (e) {
          json(res, 400, { erro: e instanceof Error ? e.message : String(e) });
        }
      });
    } else {
      json(res, 404, { erro: "rota não encontrada" });
    }
  });
}

export function servir(porta: number = PORTA): Server {
  const servidor = criarServidor();
  servidor.listen(porta, "127.0.0.1", () => {
    console.log(`ARA 272 Idiomas em Conversação em http://127.0.0.1:${porta} (Ctrl+C para parar)`);
  });
  return servidor;
}
