# ARA 272 · Idiomas em Conversação

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo do ARA 272">

> **Prática oral com parceiros de troca — quem fala o que você quer aprender, querendo aprender o que você fala.**

O Idiomas em Conversação forma **pares de troca** complementares: Ana fala
português e quer inglês; Ben fala inglês e quer português. O pareamento
pontua **horários em comum** (o que viabiliza a sessão) e **temas em comum**
(o que sustenta a conversa), sugere a primeira sessão — 30 minutos, metade
em cada idioma — e explica quem ficou sem par e por quê. Tudo **local e
privado**, só em `127.0.0.1:2720`: ninguém é contatado automaticamente.

## O que ele faz

- **Pareamento guloso determinístico**: melhor par primeiro, ninguém repete,
  desempate estável por nome — mesma entrada, mesmo resultado.
- **Pontuação transparente** (0–100): 40 por ser complementar, até 40 por
  horários em comum, até 20 por temas em comum.
- **Sessão sugerida** com primeiro horário comum, divisão metade/metade e
  tema (em comum, ou da rotação de temas quando não há tema compartilhado).
- **Quem ficou sem par**, com motivo: sem complementar na rede ou
  complementar já pareado com pontuação maior.
- **Mapa de idiomas**: falantes e aprendendo por idioma — onde falta gente.
- Segredos colados por engano em campos livres são **mascarados** na saída.

## Demo (saída real, dados fictícios)

```text
ARA 272 · Idiomas em Conversação — prática oral com parceiros de troca
Referência: 2026-12-16 (demo offline, dados fictícios)
Aprendizes: 9 · pares formados: 4 · sem par: 1

Pares de troca:
   90  Gabi × Hugo (português ↔ francês)
       sessão: sex 18h · 30 min (15 em português, 15 em francês) · tema: culinária · temas em comum: culinária
   70  Ana × Ben (português ↔ inglês)
       sessão: seg 19h · 30 min (15 em português, 15 em inglês) · tema: cinema · temas em comum: cinema
   70  Eva × Finn (alemão ↔ inglês)
       sessão: qui 19h · 30 min (15 em alemão, 15 em inglês) · tema: tecnologia · temas em comum: tecnologia
   60  Clara × Diego (espanhol ↔ português)
       sessão: ter 20h · 30 min (15 em espanhol, 15 em português) · tema: trabalho e estudos

Sem par por enquanto:
  Ivy — ninguém fala português querendo aprender japonês por enquanto

Idiomas na rede:
  alemão: 1 falante(s), 1 aprendendo
  espanhol: 1 falante(s), 1 aprendendo
  francês: 1 falante(s), 1 aprendendo
  inglês: 2 falante(s), 2 aprendendo
  japonês: 1 falante(s), 0 aprendendo
  português: 3 falante(s), 4 aprendendo

Alertas:
  ! Ivy ficou sem par: ninguém fala português querendo aprender japonês por enquanto

Nota: o pareamento é só uma sugestão local — combine horário, lugar e
regras da conversa com seu par; ninguém é contatado automaticamente.
```

## A página

![print da interface](assets/print.png)

Azul vidro profundo, cartões de par com avatares e seta de troca, sessão e
temas em destaque, idiomas da rede em barras.

## Gráfico

![gráfico dos pares](assets/grafico.svg)

Gerado pelo próprio código (`./bin/ara272 grafico`), byte a byte determinístico.

## Como rodar

Pré-requisito: Node 22+ (type stripping nativo) — zero dependências.

```bash
./bin/ara272 demo                        # relatório da demo offline
./bin/ara272 parear exemplo/aprendizes.json
./bin/ara272 serve                       # http://127.0.0.1:2720
./bin/ara272 grafico assets/grafico.svg
make check                               # testes + gráfico + demo + exemplo
```

### Formato da entrada

Veja [`exemplo/aprendizes.json`](exemplo/aprendizes.json): lista
`aprendizes` com nome, fala, aprende, nivel, disponibilidade (ex.: `"seg 19h"`)
e temas.

## API local

| Rota | O que devolve |
|---|---|
| `GET /api/health` | `{"ok": true, "agente": "ara272", "porta": 2720}` |
| `GET /api/demo` | relatório completo da demo em JSON |
| `POST /api/parear` | mesmo formato da entrada → relatório em JSON |

## Testes

```bash
node --test tests/*.test.ts
```

Cobrem núcleo (complementaridade, pontuação, sessão, sem-par, idiomas,
mascaramento), demo/gráfico determinísticos e o servidor (health, demo,
página, POST, 400/404).

## Privacidade

Servidor só em `127.0.0.1`, sem rede externa, sem CDN, sem telemetria.
Nomes da demo são fictícios. O pareamento é uma sugestão: combine horário,
lugar e regras da conversa com seu par, do seu jeito.

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
