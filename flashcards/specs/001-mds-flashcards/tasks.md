---

description: "Task list for Flashcards de Estudo de MDS"
---

# Tasks: Flashcards de Estudo de MDS

**Input**: Design documents from `specs/001-mds-flashcards/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/ui.md, quickstart.md

**Tests**: Não foram pedidos testes automáticos na spec. A verificação é manual pelo
[quickstart.md](./quickstart.md) (V1–V17), mais uma verificação da lógica da sessão na consola
(T007).

## Format: `[ID] [P?] [Story] Description`

- **[P]**: pode ser feita em paralelo (ficheiros diferentes, sem dependências)
- Caminhos relativos a `flashcards/site/`

## Phase 1: Setup

- [X] T001 Criar `flashcards/site/` com `index.html` (estrutura dos ecrãs Sessão e Resumo, segundo contracts/ui.md), `styles.css`, `app.js`, `session.js`, `cards.js`, `pdf.js`
- [X] T002 [P] Copiar `quiz/isec.png` para `flashcards/site/isec.png`
- [X] T003 [P] Em `styles.css`, definir os tokens de cor/tipografia iguais aos da Tarefa A (constitution IV) e o layout base responsivo

---

## Phase 2: Foundational

- [X] T004 [P] Em `cards.js`, escrever os 12 cartões com `id`, `topic`, `front`, `back`, `source` (data-model.md `Card.*`; distribuição de research.md R6; conteúdo verificado contra as fontes, constitution V)
- [X] T005 Em `session.js`, implementar `createSession`, `flip`, `mark`, `shuffle` (Fisher–Yates, research.md R3) e `summary` com as regras de data-model.md (`Session.order` sem repetidos, `Session.marks` só com o cartão virado e por marcar, `Session.full`)
- [X] T006 Em `index.html`, cabeçalho com o símbolo do ISEC (SVG do arco) e carregamento dos scripts pela ordem cards → session → pdf → app
- [X] T007 Verificar `session.js` na consola: 12 cartões; baralhar 50 vezes sem repetidos; `mark` ignorado sem `flip`; `summary` com know + review = total

**Checkpoint**: dados e lógica prontos.

---

## Phase 3: User Story 1 - Estudar o baralho cartão a cartão (P1) 🎯 MVP

**Goal**: ver, virar e marcar os 12 cartões com progresso.
**Independent Test**: quickstart V1–V4.

- [X] T008 [US1] Em `index.html`/`styles.css`, cartão como `<button>` com duas faces e rotação 3D (research.md R1, R2); frente: tema + pergunta; verso: explicação + fonte
- [X] T009 [US1] Em `app.js`, render do cartão atual, `aria-pressed`, face escondida com `aria-hidden`, região `aria-live`
- [X] T010 [US1] Em `app.js`, botões «Rever» e «Sei» desativados até `flipped` (FR-004) e contadores "Sei · Rever"
- [X] T011 [US1] Em `app.js`/`styles.css`, progresso "N/Total" + barra (FR-006)
- [X] T012 [US1] Em `app.js`, teclado: Espaço/Enter vira (nativo do botão), S/R marcam, ignorado dentro de campos de texto (FR-012)

**Checkpoint**: MVP utilizável (V1–V4).

---

## Phase 4: User Story 2 - Resumo da sessão e recomeçar (P1)

**Goal**: resumo com totais, lista a rever, Recomeçar e «Rever só estes».
**Independent Test**: quickstart V6–V8.

- [X] T013 [US2] Em `index.html`/`app.js`, ecrã Resumo com "Sei: X", "Rever: Y" e lista das frentes a rever (FR-007)
- [X] T014 [US2] Em `app.js`, «Recomeçar» (sessão completa) e «Rever só estes» só quando Y > 0 (FR-008; `Session.full = false`)
- [X] T015 [US2] Em `app.js`, mensagem para sessão parcial sem cartões a rever, a sugerir o baralho completo (edge case)

---

## Phase 5: User Story 3 - Baralhar (P2)

**Goal**: baralhar e recomeçar no cartão 1.
**Independent Test**: quickstart V5.

- [X] T016 [US3] Em `app.js`, botão Baralhar + tecla B, ligados a `shuffle` (FR-005)

---

## Phase 6: User Story 4 - PDF de estudo ou certificado (P3)

**Goal**: descarregar guia de estudo ou certificado.
**Independent Test**: quickstart V9–V10.

- [X] T017 [US4] Em `pdf.js`, `loadLogo`, `pdfText` (Latin-1) e `studyPdf(cards, name)` em A4 vertical, com rodapé e paginação (research.md R4)
- [X] T018 [US4] Em `pdf.js`, `certificatePdf(name)` em A4 horizontal com o título centrado sem espaçamento de letras do jsPDF (defeito já visto na Tarefa A)
- [X] T019 [US4] Em `app.js`, campo Nome e botão PDF conforme contracts/ui.md (nome obrigatório só no certificado; mensagem se jsPDF não carregar)

---

## Phase 7: Polish

- [X] T020 [P] `prefers-reduced-motion` sem rotação; foco visível; contraste AA
- [X] T021 Percorrer quickstart V1–V13 no browser (desktop e 360 px) e corrigir o que falhar
- [X] T022 Atualizar a telemetria com passos, retrabalho e defeitos

## Phase 8: Iteração 2 (clarify de 2026-12-14)

**Goal**: «Anular» a última marcação, certificado pelo ciclo de estudo e «Baralhar» nas rondas de
revisão (FR-005, FR-007, FR-010, FR-013).
**Independent Test**: quickstart V14–V17, e V1–V12 continuam a passar.

- [X] T023 Em `session.js`, acrescentar `deck`, `history`, `baseKnown` e `known` à sessão; `createSession(total, indices, known)`; `mark` atualiza `history` e `known` (data-model.md)
- [X] T024 Em `session.js`, implementar `undo` e mudar `shuffle` (repõe `known = baseKnown`) e `summary.certificate` (`review === 0 && known.length === deck`)
- [X] T025 Verificar `session.js` na consola: anular sem marcas não faz nada; anular depois de 2 marcas volta 1 cartão; anular com a sessão terminada volta a 12/12; ciclo 9 Sei + revisão 3 Sei dá certificado; baralhar na revisão mantém o ciclo
- [X] T026 [P] Em `index.html` e `styles.css`, botão «Anular» na sessão (tecla U) e no resumo; retirar a sugestão de fazer o baralho completo (contracts/ui.md)
- [X] T027 Em `app.js`, ligar «Anular» (botão e tecla U, também a partir do resumo), passar o ciclo de estudo a «Rever só estes» e mostrar o certificado pela nova regra
- [X] T028 Percorrer quickstart V14–V17 e repetir V1–V12 (regressão) no browser, desktop e 360 px
- [X] T029 Atualizar a telemetria com a iteração 2

## Dependencies

Setup (T001–T003) → Foundational (T004–T007) → US1 (T008–T012) → US2 (T013–T015) → US3 (T016) →
US4 (T017–T019) → Polish (T020–T022). US3 e US4 dependem só de US1/US2 para serem testadas.

## Parallel Example

T002, T003 e T004 podem ser feitas em paralelo (ficheiros diferentes).

## Implementation Strategy

MVP = Phase 1–3 (estudar e marcar). Depois US2 (resumo), US3 (baralhar), US4 (PDF), polish.

## Traceability (critério do enunciado → FR → tarefas)

| Critério Tarefa B | FR | Tarefas |
|-------------------|----|---------|
| ≥ 8 cartões com frente e verso | FR-001 | T004, T008 |
| Virar ao clicar | FR-003 | T008, T009, T012 |
| Marcar "known"/"to review" | FR-004 | T010, T012 |
| Baralhar | FR-005 | T005, T016, T024 |
| Indicador de progresso | FR-006 | T011 |
| Resumo final + restart | FR-007, FR-008, FR-013 | T013, T014, T026, T027 |
| Visualmente atraente e responsivo | FR-011 | T003, T008, T020, T021 |

## Notas da implementação

- T021: V1–V12 verificados no browser. V13 (reduced-motion) verificado só por revisão do CSS; a
  emulação no DevTools não foi feita.
- T021: defeito encontrado em V11: a 360 px o verso de 5 cartões (scrum-3, scrum-4, flow-1, dt-1,
  agile-1) não cabia no cartão de altura fixa. Corrigido em `styles.css`: as duas faces ficam na
  mesma célula de grelha e o cartão cresce até à face mais alta. Revalidado: nenhum transbordo a
  360 px nem a 640 px.
- T025 (iteração 2): 12 verificações da lógica da sessão passaram (anular, ciclo de estudo,
  baralhar na revisão, certificado pela nova regra, 50 baralhos sem repetidos).
- T028 (iteração 2): V14–V17 passaram no browser, e V1–V12 continuam a passar (desktop, 360 px e
  640 px, só teclado com Espaço/S/R/B/U). Escrever «u» no campo do nome não anula marcações.
- T028: defeito encontrado: o certificado e o guia tinham 7,2 MB porque o logótipo (1626×1112 px)
  entrava no PDF sem compressão. Corrigido em `pdf.js` (`addImage` com compressão): 87–90 KB.
