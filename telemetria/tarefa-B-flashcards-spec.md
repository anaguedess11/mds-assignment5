# Telemetria · Tarefa B (Flashcards de Estudo) · Spec-Driven (GitHub Spec Kit)

Início: 14/12/2026 13:48
Fim: 14/12/2026 14:07 (duração: 19 min, incluindo o teste da equipa até ao "flashcards feito")

Ferramenta: GitHub Spec Kit (specify-cli, commit 425e9b1), integração com o mesmo agente de IA da tarefa A.
Fluxo: constitution → specify → plan → tasks → implement (cada passo num commit).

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

## Retrabalho
- Implement: layout do cartão (faces em posição absoluta → grelha) depois do teste a 360 px.

## Defeitos
- V11: verso de 5 cartões cortado em ecrãs de 360 px. Encontrado pelo cenário de validação do quickstart, antes de a equipa ver. Corrigido.
- Evitado: o título descentrado do certificado (defeito da Tarefa A) ficou registado em research/tasks (T018) e não se repetiu.

## Resumo
- Pedidos da equipa: 2 ("sim podes instalar", "aprovo") + aceitação final ("flashcards feito")
- Artefactos: constitution, spec, checklist, plan, research, data-model, contracts/ui, quickstart, tasks (todos versionados, 1 commit por fase)
- Retrabalho: 1 episódio
- Defeitos: 1 (encontrado pelo quickstart e corrigido antes de a equipa ver)

## Esforço / frustração (1 a 5)
Ana: 
Pedro: 
