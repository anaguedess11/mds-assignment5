# UI Contract: Flashcards de Estudo de MDS

## Ecrã 1: Sessão

| Elemento | Comportamento | Requisito |
|----------|---------------|-----------|
| Cabeçalho | Símbolo do ISEC + "ISEC · Politécnico de Coimbra · MDS" | FR-011 |
| Progresso | Texto "N/Total" + barra proporcional | FR-006 |
| Botão Baralhar | Baralha e recomeça no cartão 1 | FR-005 |
| Cartão (`button`) | Clique/toque/Espaço/Enter vira; frente: tema + pergunta; verso: explicação + fonte | FR-002, FR-003 |
| Botão «Rever» | Desativado até o verso ser visto; marca e avança | FR-004 |
| Botão «Sei» | Desativado até o verso ser visto; marca e avança | FR-004 |
| Contadores | "Sei: X · Rever: Y" da sessão | FR-006 |

**Teclado (fora de campos de texto)**: Espaço/Enter vira · S = Sei · R = Rever (só com o verso
visível) · B = Baralhar.

## Ecrã 2: Resumo

| Elemento | Comportamento | Requisito |
|----------|---------------|-----------|
| Totais | "Sei: X" e "Rever: Y" | FR-007 |
| Lista a rever | Frente de cada cartão "Rever"; escondida se Y = 0 | FR-007 |
| Botão Recomeçar | Nova sessão com os 12 cartões | FR-007 |
| Botão «Rever só estes» | Só se Y > 0; sessão com esses cartões | FR-008 |
| Campo Nome | Texto, até 60 caracteres | FR-010 |
| Botão PDF | Y > 0: "Descarregar guia de estudo"; sessão completa e Y = 0: "Descarregar certificado" (nome obrigatório); sessão parcial e Y = 0: sem PDF, sugestão de fazer o baralho completo | FR-009, FR-010 |
| Erro PDF | Mensagem visível se a biblioteca não carregar | Edge case |

## Ficheiros descarregados

- `Guia_de_estudo_Flashcards[_Nome].pdf`: A4 vertical; logótipo, título, data, nome (se houver),
  e por cartão a rever: tema, pergunta, explicação, fonte.
- `Certificado_Flashcards_Nome.pdf`: A4 horizontal; logótipo, nome, data, temas, nota de projeto
  académico (Grupo 3, P2).
