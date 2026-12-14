# Telemetria · Tarefa B (Flashcards de Estudo) · Spec-Driven (GitHub Spec Kit)

Preparação: 07/12/2026, cerca de 1 h, Ana e Pedro (comum às duas tarefas, ver abaixo)
Iteração 1: 14/12/2026 13:48–14:07 (19 min, incluindo o teste da equipa até ao "flashcards feito")
Iteração 2: 14/12/2026 14:35–15:10 (35 min: clarify → plan → tasks → implement → validação)
Total no agente: 54 min

Ferramenta: GitHub Spec Kit (specify-cli, commit 425e9b1), integração com o mesmo agente de IA da tarefa A.
Fluxo: constitution → specify → plan → tasks → implement (cada passo num commit).

## Preparação (07/12/2026, ~1 h, Ana e Pedro)
- Leitura do enunciado, incluindo a regra de usar o mesmo agente de IA nas duas tarefas.
- Escolha do GitHub Spec Kit entre as três ferramentas de SDD propostas.
- Ordem das tarefas (Quiz em vibe coding primeiro, Flashcards em Spec-Driven depois) e divisão do trabalho.
- Decisão de publicar as duas aplicações no Netlify.
- O agente concreto foi escolhido no próprio dia 14.

## Passos

| # | Hora | Passo / prompt | Resultado | Retrabalho? | Defeito encontrado? |
|---|------|----------------|-----------|-------------|---------------------|
| 0 | 13:48 | Instalar uv e Spec Kit, `specify init` | Pasta .specify/ e skills speckit-* criadas | Não | Não (a opção `--ai` da documentação antiga já não existe; passou a `--integration`) |
| 1 | 13:50 | constitution | 6 princípios + restrições do experimento (v1.0.0) | Não | Não |
| 2 | 13:52 | specify (descrição proposta e aprovada pela equipa: "aprovo") | spec.md com 4 user stories, 12 FR, 5 SC, edge cases; checklist 16/16 | Não | Não |
| 3 | 13:53 | plan | plan.md, research.md (6 decisões), data-model.md, contracts/ui.md, quickstart.md (V1–V13) | Não | Não |
| 4 | 13:54 | tasks | tasks.md: 22 tarefas em 7 fases + matriz critério → FR → tarefa | Não | Não |
| 5 | 13:55 | implement | 6 ficheiros em flashcards/site/; T007 (lógica na consola) passou | Não | Não |
| 6 | 13:57 | implement · validação quickstart | V1–V12 passaram após 1 correção | Sim: CSS do cartão refeito (altura) | Sim: texto do verso transbordava a 360 px em 5 cartões |
| 7 | 14:35 | clarify (4 perguntas, respondidas pela Ana) | 4 decisões na spec: «Anular» a última marcação (também no resumo), certificado pelo ciclo de estudo (soma as rondas «Rever só estes»), «Baralhar» na revisão mantém o ciclo; FR-013 novo, FR-005/007/010 revistos; checklist continua 16/16 | Não | Não (a spec antiga negava o certificado a quem completava o baralho por revisões: lacuna de requisitos, apanhada antes de chegar ao código) |
| 8 | 14:41 | plan (iteração 2, "sim avança") | data-model (history, baseKnown, known, undo), contracts/ui, research R7, quickstart V14–V17 | Não | Não |
| 9 | 14:57 | tasks | T023–T029 (fase 8) + matriz de rastreabilidade atualizada | Não | Não |
| 10 | 14:57 | implement | session.js (undo, ciclo de estudo), botões «Anular» na sessão e no resumo, tecla U; T025: 12 verificações da lógica passaram | Não | Não |
| 11 | 14:59 | implement · validação quickstart | V14–V17 passaram; regressão V1–V12 a 360/640 px e só teclado passou | Sim: compressão do logótipo no PDF | Sim: o PDF tinha 7,2 MB (logótipo sem compressão); corrigido para 87–90 KB |

## Retrabalho
- Implement: layout do cartão (faces em posição absoluta → grelha) depois do teste a 360 px.
- Iteração 2: compressão do logótipo nos PDFs depois da validação (`pdf.js`).

## Defeitos
- V11: verso de 5 cartões cortado em ecrãs de 360 px. Encontrado pelo cenário de validação do quickstart, antes de a equipa ver. Corrigido.
- Iteração 2, validação: certificado e guia de estudo com 7,2 MB, porque o logótipo entrava sem compressão. Encontrado ao verificar o PDF gerado pelo caminho novo (ciclo de estudo). Corrigido (87 KB).
- Evitado: o título descentrado do certificado (defeito da Tarefa A) ficou registado em research/tasks (T018) e não se repetiu.

## Resumo
- Pedidos/decisões da equipa: iteração 1: 2 ("sim podes instalar", "aprovo") + aceitação ("flashcards feito"); iteração 2: 4 respostas no clarify + "sim avança"
- Artefactos: constitution, spec, checklist, plan, research, data-model, contracts/ui, quickstart, tasks (todos versionados, 1 commit por fase)
- Retrabalho: 2 episódios (1 por iteração)
- Defeitos: 2 (ambos encontrados na validação do quickstart e corrigidos)
- Requisitos clarificados: 4 (clarify), dos quais 1 era uma lacuna real (certificado depois de rondas de revisão)

## Esforço / frustração (1 a 5)
Ana: 
Pedro: 
