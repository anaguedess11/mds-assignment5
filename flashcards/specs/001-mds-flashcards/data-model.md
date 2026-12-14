# Data Model: Flashcards de Estudo de MDS

## Card

| Campo | Tipo | Regras |
|-------|------|--------|
| `id` | string | Único, ex. `scrum-1` |
| `topic` | string | Um de: Scrum, Kanban, Métricas de fluxo, Design Thinking, Manifesto Ágil |
| `front` | string | Pergunta ou conceito; obrigatório; ≤ 120 caracteres |
| `back` | string | Explicação; obrigatório; 2–3 frases |
| `source` | string | Fonte bibliográfica; obrigatório (constitution V) |

Total: 12 cartões (FR-001, mínimo 8).

## Session

| Campo | Tipo | Regras |
|-------|------|--------|
| `order` | number[] | Índices dos cartões nesta sessão, pela ordem de estudo; sem repetidos |
| `index` | number | Posição atual em `order` (0 … order.length) ; `= order.length` → sessão terminada |
| `flipped` | boolean | Se o cartão atual mostra o verso |
| `marks` | { [cardIndex]: "know" \| "review" } | Marcação de cada cartão da sessão |
| `full` | boolean | `true` se a sessão tem o baralho completo (12 cartões) |
| `deck` | number | Tamanho do baralho completo (12), para a regra do certificado |
| `history` | number[] | Cartões marcados nesta sessão, pela ordem; o último é o que «Anular» desfaz (FR-013) |
| `baseKnown` | number[] | Cartões já «Sei» no ciclo de estudo quando a sessão começou (vazio numa sessão completa) |
| `known` | number[] | Cartões «Sei» no ciclo de estudo: `baseKnown` + marcas «know» desta sessão (entidade Ciclo de estudo) |

### Transições

```text
createSession(cards | subset, known=[]) → index 0, flipped false, marks {}, history [], baseKnown = known
flip            : flipped = !flipped                    (só se index < order.length)
mark(kind)      : só se flipped e cartão atual sem marca → marks[atual] = kind; history.push(atual);
                  se kind = know → known.push(atual); index++; flipped = false
undo            : só se history não vazio → c = history.pop(); apaga marks[c] e c de known;
                  index--; flipped = false (FR-013; funciona também com a sessão terminada)
shuffle         : order baralhada (Fisher–Yates); index 0; flipped false; marks {}; history [];
                  known = baseKnown (numa sessão completa baseKnown = [] → ciclo novo; FR-005)
restart(full)   : createSession(todos)
restart(review) : createSession(cartões marcados "review" na sessão terminada, known da sessão terminada), full = false
```

### Summary (derivado)

- `know` = nº de marcas "know"; `review` = nº de marcas "review"; `know + review = order.length`
- `reviewCards` = cartões com marca "review", pela ordem em que apareceram
- `certificate` = `review === 0 && known.length === deck` (passagem completa ou ciclo completado por rondas de revisão; FR-010)
