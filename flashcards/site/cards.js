// T004: os 12 cartões do baralho (data-model.md, Card).
const SCRUM_GUIDE = "Schwaber, K. & Sutherland, J. (2020). The Scrum Guide.";
const KANBAN_GUIDE = "Vacanti, D. & Coleman, J. The Kanban Guide. kanbanguides.org";
const MANIFESTO = "Beck, K. et al. (2001). Manifesto for Agile Software Development. agilemanifesto.org";

const CARDS = [
  {
    id: "scrum-1",
    topic: "Scrum",
    front: "O que é o Product Goal?",
    back: "É o objetivo de longo prazo do produto e o compromisso do Product Backlog. A equipa Scrum tem de cumprir ou abandonar um Product Goal antes de assumir o seguinte.",
    source: SCRUM_GUIDE
  },
  {
    id: "scrum-2",
    topic: "Scrum",
    front: "Quais são os três artefactos do Scrum e o compromisso de cada um?",
    back: "Product Backlog → Product Goal. Sprint Backlog → Sprint Goal. Increment → Definition of Done. Os compromissos dão foco e uma forma de medir o progresso de cada artefacto.",
    source: SCRUM_GUIDE
  },
  {
    id: "scrum-3",
    topic: "Scrum",
    front: "Para que serve a Definition of Done?",
    back: "Descreve formalmente o estado do Increment quando cumpre as medidas de qualidade do produto. Um item que não cumpre a Definition of Done não pode ser lançado nem apresentado na Sprint Review: volta ao Product Backlog.",
    source: SCRUM_GUIDE
  },
  {
    id: "scrum-4",
    topic: "Scrum",
    front: "Quanto dura o Daily Scrum e para quem é?",
    back: "Dura 15 minutos e é um evento dos Developers. Serve para inspecionar o progresso em direção ao Sprint Goal e adaptar o Sprint Backlog. O Product Owner e o Scrum Master participam como Developers se estiverem a trabalhar em itens do Sprint Backlog.",
    source: SCRUM_GUIDE
  },
  {
    id: "kanban-1",
    topic: "Kanban",
    front: "Quais são as três práticas do Kanban?",
    back: "Definir e visualizar o workflow; gerir ativamente os itens no workflow; melhorar o workflow. As três aplicam-se em conjunto e continuamente.",
    source: KANBAN_GUIDE
  },
  {
    id: "kanban-2",
    topic: "Kanban",
    front: "O que é um sistema pull?",
    back: "Um sistema em que o trabalho só começa quando há capacidade para ele, sinalizada pelos limites de WIP. A equipa puxa o próximo item quando termina outro, em vez de o trabalho lhe ser empurrado.",
    source: KANBAN_GUIDE
  },
  {
    id: "kanban-3",
    topic: "Kanban",
    front: "O que inclui a Definition of Workflow (DoW)?",
    back: "O que é um item de trabalho, onde começa e acaba o fluxo, os estados por onde passa, como se controla o WIP, as políticas explícitas e a Service Level Expectation (quanto tempo um item deve demorar).",
    source: KANBAN_GUIDE
  },
  {
    id: "flow-1",
    topic: "Métricas de fluxo",
    front: "Qual é a diferença entre cycle time e throughput?",
    back: "Cycle time é o tempo decorrido entre o início e o fim de um item. Throughput é o número de itens terminados por unidade de tempo (por exemplo, por semana). Um mede o tempo de cada item; o outro mede a quantidade entregue.",
    source: KANBAN_GUIDE
  },
  {
    id: "flow-2",
    topic: "Métricas de fluxo",
    front: "O que é Work Item Age e porque é útil?",
    back: "É o tempo decorrido desde que um item começou até agora, e só se mede para itens ainda em curso. É um sinal precoce: um item muito mais velho do que os outros provavelmente está parado e precisa de atenção.",
    source: KANBAN_GUIDE
  },
  {
    id: "dt-1",
    topic: "Design Thinking",
    front: "O que se faz na fase Define do Design Thinking?",
    back: "Junta-se o que se aprendeu na fase Empathize numa definição clara e acionável do problema (um point of view), muitas vezes escrita como pergunta «Como poderíamos…?». Esta definição orienta a geração de ideias.",
    source: "Hasso Plattner Institute of Design at Stanford. An Introduction to Design Thinking: Process Guide."
  },
  {
    id: "agile-1",
    topic: "Manifesto Ágil",
    front: "Quais são os quatro valores do Manifesto Ágil?",
    back: "Indivíduos e interações mais do que processos e ferramentas. Software a funcionar mais do que documentação abrangente. Colaboração com o cliente mais do que negociação de contratos. Responder à mudança mais do que seguir um plano.",
    source: MANIFESTO
  },
  {
    id: "agile-2",
    topic: "Manifesto Ágil",
    front: "Segundo os princípios ágeis, qual é a principal medida de progresso?",
    back: "Software a funcionar. Não são as horas gastas nem os documentos produzidos: o progresso mede-se por software que funciona e que pode ser mostrado ao cliente.",
    source: MANIFESTO
  }
];
