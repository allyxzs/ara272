// main.ts — CLI do ARA 272 Idiomas em Conversação.
import { readFileSync, writeFileSync } from "node:fs";
import { demo } from "./demo.ts";
import { graficoSvg } from "./grafico.ts";
import { analisar, textoRelatorio, VERSAO, type Entrada } from "./nucleo.ts";
import { servir } from "./servidor.ts";

const USO = `ARA 272 · Idiomas em Conversação — prática oral com parceiros de troca

Uso:
  ara272 demo                      relatório da demo offline (dados fictícios)
  ara272 parear <aprendizes.json>  forma pares de troca (JSON local)
  ara272 grafico [saida.svg]       gera o gráfico SVG dos pares
  ara272 serve                     página local em http://127.0.0.1:2720
  ara272 --version                 versão
`;

const [comando, ...resto] = process.argv.slice(2);
try {
  switch (comando) {
    case undefined:
    case "-h":
    case "--help":
    case "ajuda":
      process.stdout.write(USO);
      break;
    case "--version":
      console.log(`ara272 ${VERSAO}`);
      break;
    case "demo":
      process.stdout.write(textoRelatorio(demo()));
      break;
    case "parear": {
      if (!resto[0]) {
        console.error("uso: ara272 parear <aprendizes.json>");
        process.exit(2);
      }
      const entrada = JSON.parse(readFileSync(resto[0], "utf-8")) as Entrada;
      process.stdout.write(textoRelatorio(analisar(entrada)));
      break;
    }
    case "grafico": {
      const destino = resto[0] ?? "assets/grafico.svg";
      writeFileSync(destino, graficoSvg());
      console.log(`gráfico escrito em ${destino}`);
      break;
    }
    case "serve":
      servir();
      break;
    default:
      console.error(`comando desconhecido: ${comando}\n\n${USO}`);
      process.exit(2);
  }
} catch (e) {
  console.error(`erro: ${e instanceof Error ? e.message : String(e)}`);
  process.exit(1);
}
