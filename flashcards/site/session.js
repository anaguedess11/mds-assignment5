// T005: lógica pura da sessão (data-model.md, Session). Não toca no DOM.

/**
 * Cria uma sessão com os índices dados (por omissão, o baralho completo).
 * `known` são os cartões já «Sei» no ciclo de estudo (T023, data-model.md); numa sessão completa
 * o ciclo começa vazio.
 */
function createSession(total, indices, known) {
  const order = indices ? indices.slice() : Array.from({ length: total }, (_, i) => i);
  const full = order.length === total;
  const baseKnown = full ? [] : (known || []).slice();
  return { order, index: 0, flipped: false, marks: {}, full, deck: total, history: [], baseKnown, known: baseKnown.slice() };
}

function currentCard(session) {
  return session.index < session.order.length ? session.order[session.index] : null;
}

function isFinished(session) {
  return session.index >= session.order.length;
}

function flip(session) {
  if (isFinished(session)) return session;
  return { ...session, flipped: !session.flipped };
}

/** Marca o cartão atual ("know" ou "review") e avança. Só aceita se o verso já foi visto. */
function mark(session, kind) {
  const card = currentCard(session);
  if (card === null || !session.flipped || session.marks[card] || (kind !== "know" && kind !== "review")) {
    return session;
  }
  return {
    ...session,
    marks: { ...session.marks, [card]: kind },
    history: [...session.history, card],
    known: kind === "know" ? [...session.known, card] : session.known,
    index: session.index + 1,
    flipped: false
  };
}

/** T024: desfaz só a última marcação (FR-013); funciona também com a sessão terminada. */
function undo(session) {
  if (session.history.length === 0) return session;
  const card = session.history[session.history.length - 1];
  const marks = { ...session.marks };
  delete marks[card];
  return {
    ...session,
    marks,
    history: session.history.slice(0, -1),
    known: session.known.filter((c) => c !== card),
    index: session.index - 1,
    flipped: false
  };
}

/** Fisher–Yates sobre uma cópia; recomeça a sessão com as marcações limpas (research.md R3). */
function shuffle(session, random = Math.random) {
  const order = session.order.slice();
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  // Numa ronda de revisão o ciclo de estudo mantém-se; numa sessão completa baseKnown é vazio (FR-005).
  return { ...session, order, index: 0, flipped: false, marks: {}, history: [], known: session.baseKnown.slice() };
}

function summary(session) {
  const reviewCards = session.order.filter((c) => session.marks[c] === "review");
  const know = session.order.filter((c) => session.marks[c] === "know").length;
  return {
    know,
    review: reviewCards.length,
    reviewCards,
    total: session.order.length,
    // FR-010: os 12 cartões «Sei» no ciclo de estudo (passagem completa + rondas de revisão)
    certificate: isFinished(session) && reviewCards.length === 0 && session.known.length === session.deck
  };
}
