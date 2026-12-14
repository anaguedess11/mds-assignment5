# Flashcards de Estudo Constitution

## Core Principles

### I. Página estática única
A aplicação MUST ser uma single-page app estática (HTML, CSS e JavaScript), sem backend, sem base de
dados e sem passo de build, publicada no Netlify. Os dados dos cartões MUST ficar no código ou num
ficheiro JSON do próprio projeto.
Razão: o enunciado do Assignment 5 exige SPA sem backend no Netlify; sem build, qualquer elemento da
equipa consegue correr o projeto abrindo um ficheiro.

### II. Critérios de aceitação primeiro
Cada critério de aceitação da Tarefa B do enunciado MUST ser coberto por pelo menos um requisito na
spec e por pelo menos uma tarefa em `tasks.md`. Nada é dado como feito sem ser verificado no browser
contra o critério correspondente.
Razão: o produto só precisa de cumprir os critérios; o valor do trabalho está na análise, não no
polimento.

### III. Acessível e responsivo
A interface MUST funcionar com rato, toque e teclado (incluindo virar o cartão sem rato), ter
contraste de texto WCAG AA, respeitar `prefers-reduced-motion` e funcionar de 360 px a ecrã de
desktop sem scroll horizontal.
Razão: é uma ferramenta de estudo para qualquer aluno e o enunciado pede "visually attractive and
responsive".

### IV. Identidade visual do ISEC
O visual MUST usar tema claro (fundo claro, cartões brancos) com o vermelho do ISEC (#9e0b0f) apenas
como cor de destaque, e mostrar o símbolo do ISEC. Verde e vermelho só para estados ("sei" /
"rever").
Razão: preferência da equipa, já validada na Tarefa A; manter o mesmo estilo nas duas tarefas
reduz uma diferença que não é o método.

### V. Conteúdo correto e com fonte
O conteúdo dos cartões MUST estar em português, ser tecnicamente correto e cada cartão MUST indicar
a fonte (Scrum Guide 2020, Kanban Guide, Manifesto Ágil, etc.).
Razão: é material de estudo; um cartão errado ensina mal.

### VI. Simplicidade
JavaScript sem frameworks. Bibliotecas externas só quando um requisito não se cumpre razoavelmente
sem elas, carregadas de CDN com versão fixa e justificadas no `plan.md`.
Razão: produto pequeno, prazo de horas; menos dependências, menos defeitos.

## Restrições do Experimento

- O mesmo agente de IA da Tarefa A MUST ser usado nesta tarefa.
- O esforço MUST ser comparável ao da Tarefa A: não acrescentar funcionalidades fora da spec.
- Todos os artefactos do Spec Kit (constitution, spec, plan, tasks) MUST ficar versionados no
  repositório, com um commit por fase.
- A telemetria (hora, passos, retrabalho, defeitos) MUST ser registada em
  `telemetria/tarefa-B-flashcards-spec.md` ao longo do trabalho.

## Fluxo de Desenvolvimento

1. constitution → specify → (clarify, se houver dúvidas) → plan → tasks → implement.
2. A equipa revê e aprova a spec antes do plan.
3. Implementação pela ordem de `tasks.md`; cada tarefa é marcada como feita só depois de verificada.
4. Antes de publicar: percorrer todos os critérios de aceitação no browser (desktop e telemóvel).

## Governance

Esta constitution prevalece sobre preferências pontuais durante a implementação. Alterações MUST ser
feitas neste ficheiro, com nova versão (MAJOR: remover ou redefinir um princípio; MINOR: novo
princípio ou secção; PATCH: clarificações) e registadas na telemetria. Cada fase do fluxo verifica
o cumprimento dos princípios (o `plan.md` tem uma secção Constitution Check).

**Version**: 1.0.0 | **Ratified**: 2026-12-14 | **Last Amended**: 2026-12-14
