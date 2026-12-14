# Implementation Plan: Flashcards de Estudo de MDS

**Branch**: `001-mds-flashcards` | **Date**: 2026-12-14 | **Spec**: [spec.md](./spec.md)

## Summary

Aplicação web estática de uma página com um baralho de 12 flashcards de MDS. Cada cartão vira com
clique/teclado (animação 3D, desligada com `prefers-reduced-motion`), é marcado como «Sei» ou
«Rever», e a sessão termina num resumo com recomeçar, «Rever só estes» e download de PDF (guia de
estudo ou certificado). JavaScript sem frameworks; jsPDF de CDN só para os PDFs.

**Iteração 2 (após `/speckit-clarify`)**: botão «Anular» para a última marcação (também no resumo),
ciclo de estudo que soma as rondas «Rever só estes» para o certificado, e «Baralhar» numa ronda de
revisão que mantém o ciclo. Ver research.md R7 e data-model.md (`history`, `baseKnown`, `known`).

## Technical Context

**Language/Version**: HTML5, CSS3, JavaScript ES2020 (scripts clássicos, sem módulos, para abrir
também por `file://`)

**Primary Dependencies**: jsPDF 2.5.1 (cdnjs, versão fixa) apenas para gerar PDF; Google Fonts
(Plus Jakarta Sans) com fallback para fontes do sistema

**Storage**: N/A (estado só em memória durante a sessão)

**Testing**: Verificação manual no browser guiada por [quickstart.md](./quickstart.md), mais uma
verificação automática simples da lógica da sessão na consola (contagens, baralhar sem repetidos)

**Target Platform**: Browsers modernos (Chrome, Edge, Firefox, Safari), desktop e telemóvel

**Project Type**: Web estática (SPA), publicada no Netlify

**Performance Goals**: Primeira visualização em < 1 s numa ligação normal; virar o cartão a 60 fps

**Constraints**: Sem backend nem build; funciona a partir de 360 px; operável só com teclado;
contraste AA

**Scale/Scope**: 1 ecrã de sessão + 1 ecrã de resumo; 12 cartões; 2 PDFs

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Verificação no plano | Estado |
|-----------|----------------------|--------|
| I. Página estática única | `site/` só com HTML/CSS/JS e um PNG; dados em `cards.js`; sem build | ✅ |
| II. Critérios de aceitação primeiro | Matriz critério → FR → tarefa em `tasks.md`; quickstart percorre todos | ✅ |
| III. Acessível e responsivo | Cartão é `<button>` com `aria-pressed`/`aria-live`; atalhos de teclado; media query 360 px; reduced-motion | ✅ |
| IV. Identidade ISEC | Mesmos tokens de cor da Tarefa A; `isec.png` + arco em SVG | ✅ |
| V. Conteúdo correto e com fonte | Campo `source` obrigatório em cada cartão; conteúdo revisto contra as fontes | ✅ |
| VI. Simplicidade | Uma dependência (jsPDF), justificada em research.md; resto vanilla | ✅ |

Re-check pós-design (Phase 1): sem violações. Complexity Tracking vazio.

## Project Structure

### Documentation (this feature)

```text
specs/001-mds-flashcards/
├── plan.md              # Este ficheiro
├── research.md          # Phase 0
├── data-model.md        # Phase 1
├── quickstart.md        # Phase 1
├── contracts/
│   └── ui.md            # Phase 1: contrato da interface (ecrãs, controlos, teclas)
└── tasks.md             # Phase 2 (/speckit-tasks)
```

### Source Code

```text
flashcards/site/          # pasta publicada no Netlify
├── index.html            # estrutura dos dois ecrãs (sessão e resumo)
├── styles.css            # tema, cartão 3D, responsivo, reduced-motion
├── cards.js              # dados: os 12 cartões (front, back, source, topic)
├── session.js            # lógica pura da sessão (criar, baralhar, marcar, resumo)
├── pdf.js                # guia de estudo e certificado com jsPDF
├── app.js                # ligação DOM ↔ sessão, eventos e teclado
└── isec.png              # logótipo do ISEC (o mesmo da Tarefa A)
```

**Structure Decision**: Um único projeto estático em `flashcards/site/`, com a lógica da sessão
separada da interface (`session.js` não toca no DOM) para poder ser verificada na consola e para o
código ser mais fácil de ler e manter, que é um dos eixos de comparação do relatório.

## Complexity Tracking

Sem violações à constitution.
