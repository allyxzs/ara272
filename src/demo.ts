// demo.ts — dados fictícios fixos, nenhuma pessoa real.
import { analisar, type Entrada, type Relatorio } from "./nucleo.ts";

export function entradaDemo(): Entrada {
  return {
    aprendizes: [
      { nome: "Ana", fala: "português", aprende: "inglês", nivel: "B1",
        disponibilidade: ["seg 19h", "qua 19h"], temas: ["cinema", "viagem"] },
      { nome: "Ben", fala: "inglês", aprende: "português", nivel: "A2",
        disponibilidade: ["seg 19h", "sex 18h"], temas: ["cinema", "música"] },
      { nome: "Clara", fala: "espanhol", aprende: "português", nivel: "B2",
        disponibilidade: ["ter 20h", "qua 19h"], temas: ["literatura"] },
      { nome: "Diego", fala: "português", aprende: "espanhol", nivel: "A2",
        disponibilidade: ["ter 20h", "sáb 10h"], temas: ["futebol", "viagem"] },
      { nome: "Eva", fala: "alemão", aprende: "inglês", nivel: "C1",
        disponibilidade: ["qui 19h", "seg 19h"], temas: ["tecnologia"] },
      { nome: "Finn", fala: "inglês", aprende: "alemão", nivel: "B1",
        disponibilidade: ["qui 19h", "dom 11h"], temas: ["tecnologia", "cinema"] },
      { nome: "Gabi", fala: "português", aprende: "francês", nivel: "A1",
        disponibilidade: ["sex 18h", "sáb 10h"], temas: ["culinária"] },
      { nome: "Hugo", fala: "francês", aprende: "português", nivel: "B1",
        disponibilidade: ["sáb 10h", "sex 18h"], temas: ["culinária", "viagem"] },
      { nome: "Ivy", fala: "japonês", aprende: "português", nivel: "A2",
        disponibilidade: ["dom 11h"], temas: ["cinema"] },
    ],
  };
}

export function demo(): Relatorio {
  return analisar(entradaDemo());
}
