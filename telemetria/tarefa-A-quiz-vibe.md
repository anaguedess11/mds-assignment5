# Telemetria · Tarefa A (Quiz Relâmpago) · Vibe Coding

Iteração 1: 14/12/2026 13:20–13:47 (27 min)
Iteração 2: 14/12/2026 15:36–15:37 (1 min, correção de um defeito encontrado ao comparar com a Tarefa B)
Total no agente: 28 min

## Preparação (07/12/2026, ~1 h, Ana e Pedro)
Comum às duas tarefas: leitura do enunciado (incluindo a regra do mesmo agente de IA), escolha do Spec Kit para a Tarefa B, ordem das tarefas e divisão do trabalho, e publicação no Netlify. Detalhe em `tarefa-B-flashcards-spec.md`.

## Prompts

| # | Hora | Prompt (resumo) | Resultado | Retrabalho? | Defeito encontrado? |
|---|------|-----------------|-----------|-------------|---------------------|
| 1 | 13:20 | "começa pelo quiz" | Primeira versão completa num único index.html: 8 perguntas, 15 s, progresso, feedback, ecrã final com recomeçar | Não | |
| 2 | 13:24 | "explicação do porquê de a escolhida estar errada e a certa estar certa; mais inovador e bonito; símbolo do ISEC; cores bonitas" | Redesenho completo com cores do ISEC, símbolo (arco) no cabeçalho, temporizador circular, progresso por pontos verdes/vermelhos, teclas A–D, explicação por opção, revisão de todas as respostas no fim, modo escuro. Testado no browser: resposta errada, tempo esgotado e ecrã final sem erros na consola (pronto às 13:37) | Sim: a 1.ª versão foi quase toda reescrita (o pedido mudou o âmbito) | Não |
| 3 | 13:40 | "não gosto nada das cores; no fim descarregar PDF com o que estudar das respostas erradas, a explicar bem o tema; se acertar todas, PDF certificado" | Tema claro (branco/azul acinzentado, vermelho ISEC só como destaque, sem modo escuro); material de estudo por tema com fonte; PDF guia de estudo (jsPDF) e certificado em PDF com o logótipo do ISEC e o nome do aluno. Testado: guia com 5 erradas (3 páginas) e certificado com 8/8 (pronto às 13:43) | Sim: paleta de cores refeita | Sim: título «CERTIFICADO» descentrado no PDF (espaçamento entre letras); corrigido |
| 4 | 15:36 | "sim corrige o pdf do quiz" (depois de a validação da Tarefa B mostrar que os PDFs do Quiz tinham 6,9 MB) | Logótipo comprimido nos dois PDFs: certificado 87 KB, guia de estudo 113 KB (4 páginas); sem erros na consola | Não | Sim: PDFs com 6,9 MB (logótipo sem compressão). Existia desde o prompt 3 e não foi detetado na iteração 1; só foi visto por causa da validação da Tarefa B |

## Retrabalho
- Prompt 2: o design e a estrutura de dados da 1.ª versão foram descartados para acrescentar explicações por opção e o novo visual.
- Prompt 3: a paleta escura/vinho foi rejeitada pela equipa e refeita num tema claro.

## Defeitos
- Prompt 3: título do certificado descentrado (o espaçamento entre letras não entra no cálculo do centro). Encontrado no teste, corrigido.
- Prompt 4: guia de estudo e certificado com 6,9 MB por causa do logótipo sem compressão. Não foi detetado em vibe coding; foi encontrado na validação da Tarefa B (mesmo código de PDF) e corrigido.

## Resumo
- Prompts: 4 pedidos da equipa (3 na iteração 1 + 1 na iteração 2) (+ 1 correção feita durante o teste)
- Retrabalho: 2 episódios
- Defeitos: 2 (1 encontrado no teste da iteração 1; 1 que passou despercebido e só foi encontrado através da Tarefa B)
- Pedido final da equipa: "está perfeito"

## Esforço / frustração (1 a 5)
Ana: 
Pedro: 
