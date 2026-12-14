# Quickstart: validar os Flashcards

## Correr

```bash
cd flashcards/site
python -m http.server 8766
# abrir http://127.0.0.1:8766/
```

(Também abre com duplo clique em `index.html`; nesse caso o PDF pode sair sem logótipo.)

## Cenários de validação (critérios do enunciado → spec)

| # | Passos | Resultado esperado | Critério enunciado / FR |
|---|--------|--------------------|-------------------------|
| V1 | Abrir a página | Cartão 1 pela frente, "1/12" | ≥ 8 cartões · FR-001, FR-002, FR-006 |
| V2 | Clicar no cartão; clicar outra vez; carregar em Espaço | Vira para o verso (explicação + fonte), volta à frente, vira outra vez | Flip on click · FR-003 |
| V3 | Antes de virar, tentar «Sei» | Botão desativado | FR-004 |
| V4 | Virar e carregar em «Sei», depois noutro em «Rever» (tecla R) | Avança, progresso 2/12, 3/12; contadores atualizam | Known / to review · FR-004, FR-012 |
| V5 | Carregar em Baralhar várias vezes | Ordem muda, volta a 1/12, contadores a zero; ao percorrer, nenhum cartão repetido | Shuffle · FR-005 |
| V6 | Percorrer até ao fim com 3 «Rever» | Resumo: Sei 9 · Rever 3, lista com os 3 | End-of-session summary · FR-007 |
| V7 | «Rever só estes» | Sessão de 3 cartões, "1/3" | FR-008 |
| V8 | «Recomeçar» | 12 cartões, "1/12", contadores a zero | Restart · FR-007 |
| V9 | Resumo com cartões a rever → Descarregar | PDF só com esses cartões, com fonte | FR-009, SC-005 |
| V10 | Sessão completa toda «Sei», sem nome → Descarregar; com nome → Descarregar | Sem nome: campo assinalado; com nome: certificado | FR-010 |
| V11 | Largura 360 px (DevTools) | Sem scroll horizontal, botões visíveis | Responsive · SC-004 |
| V12 | Só teclado: Tab, Espaço, S, R, B, Enter nos botões do resumo | Sessão completa sem rato | SC-003 |
| V13 | Ativar reduced-motion (DevTools → Rendering) | Cartão muda de face sem rotação | FR-011 |
| V14 | Marcar 2 cartões; carregar em «Anular» (e depois tecla U) | Volta ao cartão anterior pela frente, sem marca, progresso recua; «Anular» desativado no início | FR-013 |
| V15 | Chegar ao resumo; «Anular» | Volta ao cartão 12/12 sem marca; contadores corrigidos | FR-013, US2-6 |
| V16 | Baralho com 3 «Rever» → «Rever só estes» → marcar os 3 «Sei» | Resumo da revisão com 0 a rever e certificado disponível | FR-010, US4-2 |
| V17 | Ronda «Rever só estes» com 3 cartões; marcar 1 «Sei»; Baralhar; marcar os 3 «Sei» | Volta a «1/3»; no fim o certificado continua disponível (ciclo mantido) | FR-005, US3-3 |
