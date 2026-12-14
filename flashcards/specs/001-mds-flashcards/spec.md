# Feature Specification: Flashcards de Estudo de MDS

**Feature Branch**: `001-mds-flashcards`

**Created**: 2026-12-14

**Status**: Approved (equipa, 2026-12-14 13:52)

**Input**: User description: "Flashcards de Estudo de MDS. Um baralho de 12 cartões sobre Scrum, Kanban, métricas de fluxo, Design Thinking e Manifesto Ágil. A frente tem uma pergunta ou conceito; o verso tem a explicação e a fonte. O cartão vira ao clicar, ou com a tecla Espaço. Depois de ver o verso, o aluno marca o cartão como «Sei» ou «Rever». O baralho pode ser baralhado. Há um indicador de progresso, por exemplo «5/12». No fim aparece um resumo com quantos sabe e quantos tem de rever, a lista dos cartões a rever e um botão Recomeçar. O aluno pode também recomeçar só com os cartões «Rever». No fim pode descarregar um PDF com os cartões a rever, para estudar. Se souber todos, descarrega um certificado. O visual é o mesmo do Quiz: tema claro com o símbolo do ISEC."

## Clarifications

### Session 2026-12-14

- Q: Durante a sessão, o aluno deve poder voltar ao cartão anterior para alterar a marcação? → A: Sim, só o último cartão: «Anular» desfaz a última marcação e volta a esse cartão.
- Q: No resumo final, o aluno pode carregar em «Anular» para corrigir o último cartão? → A: Sim: o resumo tem «Anular», que volta ao último cartão e apaga a marcação.
- Q: Quem completa o baralho através de rondas «Rever só estes» pode descarregar o certificado? → A: Sim: o certificado aparece quando os 12 cartões ficam «Sei», somando a sessão completa e as revisões seguintes.
- Q: O que acontece ao carregar em «Baralhar» a meio de uma ronda «Rever só estes»? → A: Baralha só os cartões da ronda, limpa as marcações dessa ronda e mantém os «Sei» já ganhos no ciclo.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Estudar o baralho cartão a cartão (Priority: P1)

O aluno abre a aplicação, vê o primeiro cartão com uma pergunta ou conceito, vira-o para ler a
explicação e a fonte, e marca-o como «Sei» ou «Rever». Passa ao cartão seguinte até ao fim do
baralho, vendo sempre em que cartão está.

**Why this priority**: É o núcleo dos flashcards e cobre a maior parte dos critérios de aceitação
(baralho ≥ 8 cartões, virar, marcar, progresso). Sozinho já é um MVP utilizável.

**Independent Test**: Abrir a aplicação, percorrer os 12 cartões virando e marcando cada um, e
confirmar que o progresso avança de 1/12 até 12/12.

**Acceptance Scenarios**:

1. **Given** a sessão acabou de começar, **When** o aluno vê o ecrã, **Then** aparece a frente do
   cartão 1 e o progresso indica «1/12».
2. **Given** um cartão mostra a frente, **When** o aluno clica no cartão (ou carrega em Espaço ou
   Enter com o cartão em foco), **Then** o cartão vira e mostra o verso com a explicação e a fonte.
3. **Given** o verso está visível, **When** o aluno clica outra vez no cartão, **Then** volta a
   mostrar a frente.
4. **Given** o aluno já viu o verso, **When** escolhe «Sei» ou «Rever», **Then** a escolha fica
   registada e aparece o cartão seguinte, pela frente, com o progresso atualizado.
5. **Given** o aluno ainda não virou o cartão, **When** procura os botões «Sei» / «Rever»,
   **Then** estes só ficam disponíveis depois de ver o verso.
6. **Given** o aluno acabou de marcar um cartão, **When** carrega em «Anular», **Then** volta a esse
   cartão, a marcação é apagada e o progresso recua um cartão.

---

### User Story 2 - Resumo da sessão e recomeçar (Priority: P1)

Depois do último cartão, o aluno vê um resumo com quantos cartões sabe e quantos tem de rever, a
lista dos cartões a rever e pode recomeçar o baralho inteiro ou só os cartões a rever.

**Why this priority**: É um critério de aceitação obrigatório (resumo final com recomeçar) e fecha o
ciclo de estudo.

**Independent Test**: Terminar uma sessão marcando alguns cartões como «Rever», confirmar as
contagens e a lista, e testar os dois botões de recomeçar.

**Acceptance Scenarios**:

1. **Given** o aluno marcou o último cartão, **When** a sessão termina, **Then** aparece o resumo
   com «Sei: X» e «Rever: Y», em que X + Y é o número de cartões da sessão.
2. **Given** o resumo tem cartões a rever, **When** o aluno o lê, **Then** vê a lista desses
   cartões (frente de cada um).
3. **Given** o resumo, **When** o aluno carrega em «Recomeçar», **Then** começa uma sessão nova com
   todos os cartões, todas as marcações a zero e progresso «1/12».
4. **Given** o resumo tem pelo menos um cartão a rever, **When** o aluno carrega em «Rever só
   estes», **Then** começa uma sessão apenas com esses cartões e o progresso usa esse total
   (ex.: «1/4»).
5. **Given** o resumo não tem cartões a rever, **When** o aluno o vê, **Then** o botão «Rever só
   estes» não aparece.
6. **Given** o resumo acabou de aparecer, **When** o aluno carrega em «Anular», **Then** volta ao
   último cartão da sessão, sem marcação, e o progresso mostra esse cartão (ex.: «12/12»).

---

### User Story 3 - Baralhar (Priority: P2)

O aluno pode baralhar os cartões para não os estudar sempre pela mesma ordem.

**Why this priority**: Critério de aceitação obrigatório, mas o estudo funciona sem ele.

**Independent Test**: Carregar em «Baralhar» várias vezes e confirmar que a ordem muda e que a
sessão recomeça no cartão 1.

**Acceptance Scenarios**:

1. **Given** uma sessão em curso, **When** o aluno carrega em «Baralhar», **Then** a ordem dos
   cartões da sessão muda, as marcações da sessão são limpas e volta ao cartão 1 pela frente.
2. **Given** o baralho foi baralhado, **When** o aluno percorre os cartões, **Then** cada cartão
   aparece exatamente uma vez.
3. **Given** uma ronda «Rever só estes» com 4 cartões, **When** o aluno carrega em «Baralhar»,
   **Then** só esses 4 cartões são baralhados, o progresso volta a «1/4» e os cartões já «Sei» no
   ciclo de estudo continuam a contar para o certificado.

---

### User Story 4 - Descarregar material de estudo ou certificado (Priority: P3)

No resumo, o aluno escreve o nome e descarrega um PDF: se tiver cartões a rever, um guia de estudo
com esses cartões (pergunta, explicação, fonte); se souber todos, um certificado.

**Why this priority**: Valor acrescentado pedido pela equipa, para o esforço ser comparável ao da
Tarefa A; não é critério do enunciado.

**Independent Test**: Terminar uma sessão com cartões a rever e descarregar o guia; terminar outra
com tudo «Sei» e descarregar o certificado; abrir os dois PDFs.

**Acceptance Scenarios**:

1. **Given** o resumo tem cartões a rever, **When** o aluno carrega em «Descarregar guia de
   estudo», **Then** recebe um PDF com o símbolo do ISEC, a data e, para cada cartão a rever, a
   pergunta, a explicação e a fonte.
2. **Given** todos os 12 cartões estão «Sei» no ciclo de estudo atual (numa passagem completa ou
   somando as rondas «Rever só estes»), **When** o aluno escreve o
   nome e carrega em «Descarregar certificado», **Then** recebe um PDF de certificado com o nome,
   a data e os temas.
3. **Given** o certificado está disponível, **When** o aluno tenta descarregá-lo sem nome, **Then**
   o download não acontece e o campo do nome é assinalado.

---

### Edge Cases

- Sessão «Rever só estes» em que o aluno marca tudo «Sei»: o resumo mostra 0 a rever e, como os
  12 cartões ficaram «Sei» no ciclo de estudo, oferece o certificado.
- Sessão «Rever só estes» em que ainda ficam cartões «Rever»: o certificado não aparece e o guia
  de estudo contém só os cartões ainda por saber.
- Clicar várias vezes depressa no cartão ou nos botões não pode saltar cartões nem marcar dois
  cartões de uma vez.
- Sem ligação à internet, se o PDF não puder ser gerado, o aluno vê uma mensagem clara em vez de
  um erro silencioso.
- Ecrã estreito (360 px): o cartão e os botões cabem sem scroll horizontal e o texto do verso
  continua legível.
- Utilizador com `prefers-reduced-motion`: o cartão muda de face sem animação de rotação.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: O sistema MUST incluir um baralho de 12 cartões (mínimo exigido: 8), cada um com
  frente (pergunta ou conceito), verso (explicação) e fonte, sobre Scrum, Kanban, métricas de
  fluxo, Design Thinking e Manifesto Ágil, em português.
- **FR-002**: O sistema MUST mostrar um cartão de cada vez, começando pela frente.
- **FR-003**: O aluno MUST conseguir virar o cartão (frente ↔ verso) com um clique ou toque, e com
  as teclas Espaço ou Enter.
- **FR-004**: O aluno MUST conseguir marcar cada cartão como «Sei» ou «Rever», só depois de ter
  visto o verso; a marcação avança para o cartão seguinte.
- **FR-005**: O aluno MUST conseguir baralhar os cartões da sessão atual; baralhar reinicia a
  sessão no cartão 1 com as marcações da sessão limpas. Numa ronda «Rever só estes» só os cartões
  dessa ronda são baralhados e o ciclo de estudo mantém-se.
- **FR-006**: O sistema MUST mostrar o progresso no baralho, em texto («N/Total») e graficamente.
- **FR-007**: No fim, o sistema MUST mostrar um resumo com o número de cartões «Sei» e «Rever», a
  lista dos cartões a rever, um botão «Recomeçar» e um botão «Anular» (ver FR-013).
- **FR-008**: O resumo MUST oferecer «Rever só estes» quando houver cartões a rever, iniciando uma
  sessão só com esses cartões.
- **FR-009**: O resumo MUST permitir descarregar um PDF de guia de estudo com os cartões a rever
  (pergunta, explicação, fonte), com o símbolo do ISEC e a data.
- **FR-010**: Quando os 12 cartões estiverem «Sei» no ciclo de estudo (uma passagem completa mais
  as rondas «Rever só estes» que se seguiram; «Recomeçar» inicia um ciclo novo), o
  resumo MUST permitir
  descarregar um certificado em PDF com o nome do aluno (obrigatório), a data e os temas.
- **FR-011**: A interface MUST seguir a constitution: tema claro, vermelho do ISEC como destaque,
  símbolo do ISEC visível, responsiva de 360 px a desktop, operável por teclado, contraste AA,
  sem animação de rotação com `prefers-reduced-motion`.
- **FR-012**: Teclas de atalho na sessão: Espaço/Enter vira; S marca «Sei»; R marca «Rever»
  (estas duas só com o verso visível).
- **FR-013**: Durante a sessão, o aluno MUST conseguir anular apenas a última marcação («Anular»,
  tecla U): volta a esse cartão, apaga a marcação e recua o progresso. Não há navegação livre para
  trás; «Anular» só está disponível depois de haver pelo menos uma marcação na sessão, e também
  aparece no resumo final.

### Key Entities

- **Cartão**: frente (pergunta/conceito), verso (explicação), fonte, tema.
- **Sessão**: lista ordenada de cartões em estudo (baralho completo ou só os «Rever»), posição
  atual, marcação de cada cartão (Sei / Rever / por marcar), e se é o baralho completo.
- **Ciclo de estudo**: conjunto dos cartões já marcados «Sei» desde a última passagem completa;
  mantém-se nas rondas «Rever só estes» (mesmo ao baralhá-las) e é limpo por «Recomeçar» ou por
  «Baralhar» numa sessão com o baralho completo.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Um aluno percorre os 12 cartões (virar e marcar cada um) e chega ao resumo em menos
  de 5 minutos, sem instruções.
- **SC-002**: 100% dos critérios de aceitação da Tarefa B do enunciado são verificados no browser
  antes da publicação.
- **SC-003**: Toda a sessão (virar, marcar, baralhar, recomeçar) pode ser feita só com o teclado.
- **SC-004**: Em ecrãs de 360 px de largura não existe scroll horizontal e nenhum botão fica
  cortado.
- **SC-005**: O guia de estudo descarregado contém exatamente os cartões marcados «Rever», nenhum a
  mais e nenhum a menos.

## Assumptions

- O público são alunos de MDS; não há contas, login nem gravação de progresso entre visitas.
- O baralho é fixo (não há editor de cartões).
- O certificado é um certificado de conclusão do exercício, identificado como projeto académico
  (Grupo 3, P2), e não um documento oficial do ISEC.
- A geração de PDF pode precisar de ligação à internet para carregar a biblioteca; offline o resto
  da aplicação funciona.
- O símbolo do ISEC é o mesmo ficheiro usado na Tarefa A.
