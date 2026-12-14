# Research: Flashcards de Estudo de MDS

## R1. Como virar o cartão

- **Decision**: Cartão com duas faces sobrepostas e `transform: rotateY(180deg)` com
  `backface-visibility: hidden` e `perspective` no contentor. Com `prefers-reduced-motion: reduce`,
  troca de face sem transição.
- **Rationale**: Efeito de "virar" reconhecível, só CSS, a 60 fps (só `transform`).
- **Alternatives considered**: trocar o texto com fade (menos claro como "cartão"); biblioteca de
  animação (desnecessária, viola o princípio VI).

## R2. Acessibilidade do cartão

- **Decision**: O cartão é um `<button>` com `aria-pressed` (virado/não virado) e a face visível
  anunciada numa região `aria-live="polite"`. A face escondida leva `aria-hidden="true"`.
- **Rationale**: Um botão já recebe foco e responde a Espaço/Enter, cumprindo o FR-003 sem código
  extra; leitores de ecrã anunciam o conteúdo virado.
- **Alternatives considered**: `<div tabindex=0>` com handlers de teclado (mais código, mais fácil
  de errar).

## R3. Baralhar

- **Decision**: Fisher–Yates sobre uma cópia da lista de índices da sessão.
- **Rationale**: Distribuição uniforme e cada cartão aparece exatamente uma vez (US3, cenário 2).
- **Alternatives considered**: `sort(() => Math.random() - 0.5)` (enviesado).

## R4. Geração de PDF

- **Decision**: jsPDF 2.5.1 de cdnjs, com Helvetica (fonte base) e texto passado por uma função que
  troca caracteres fora de Latin-1; logótipo `isec.png` lido com `fetch` e convertido em data URL.
- **Rationale**: Mesma abordagem já validada na Tarefa A; gera um ficheiro real para descarregar
  (o pedido é "descarregar um PDF", não imprimir).
- **Alternatives considered**: `window.print()` com CSS de impressão (não descarrega um ficheiro
  diretamente, depende do diálogo do browser); html2pdf (dependência maior).
- **Nota**: Ao abrir por `file://`, o `fetch` do logótipo pode falhar; nesse caso o PDF é gerado
  sem logótipo em vez de falhar.

## R5. Estado da sessão

- **Decision**: Objeto `Session` imutável por passo: `{ order: number[], index, marks: {}, full }`,
  com funções puras `createSession`, `shuffle`, `mark`, `summary`.
- **Rationale**: Fácil de testar na consola; impede marcar dois cartões com cliques rápidos (a
  marcação só é aceite se o cartão atual estiver virado e ainda por marcar).

## R6. Conteúdo dos cartões

- **Decision**: 12 cartões em 5 temas: Scrum (4), Kanban (3), Métricas de fluxo (2),
  Design Thinking (1), Manifesto Ágil (2). Explicações de 2–3 frases, cada uma com fonte.
- **Rationale**: Cobre os mesmos temas do Quiz (comparabilidade) sem repetir as perguntas do Quiz
  palavra por palavra.

## R7. Anular e ciclo de estudo (clarify de 2026-12-14)

- **Decision**: A sessão guarda `history` (pilha das marcações) e `known` (cartões «Sei» no ciclo).
  `undo` tira o último da pilha. As rondas «Rever só estes» recebem o `known` da sessão anterior
  como `baseKnown`; baralhar repõe `known = baseKnown`.
- **Rationale**: Continua a ser lógica pura e testável na consola (R3). Guardar só a pilha basta
  porque «Anular» desfaz apenas a última marcação de cada vez; não é preciso histórico de estados.
- **Alternatives considered**: guardar cópias completas da sessão a cada passo (mais simples de
  desfazer, mas duplica estado e complica o ciclo de estudo entre sessões).
