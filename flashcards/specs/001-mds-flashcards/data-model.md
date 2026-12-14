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

### Transições

```text
createSession(cards | subset) → index 0, flipped false, marks {}
flip            : flipped = !flipped                    (só se index < order.length)
mark(kind)      : só se flipped e cartão atual sem marca → marks[atual] = kind; index++; flipped = false
shuffle         : order baralhada (Fisher–Yates); index 0; flipped false; marks {}
restart(full)   : createSession(todos)
restart(review) : createSession(cartões marcados "review" na sessão terminada), full = false
```

### Summary (derivado)

- `know` = nº de marcas "know"; `review` = nº de marcas "review"; `know + review = order.length`
- `reviewCards` = cartões com marca "review", pela ordem em que apareceram
- `certificate` = `full && review === 0`
