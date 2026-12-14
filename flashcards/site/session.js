// T005: lógica pura da sessão (data-model.md, Session). Não toca no DOM.

/** Cria uma sessão com os índices dados (por omissão, o baralho completo). */
function createSession(total, indices) {
  const order = indices ? indices.slice() : Array.from({ length: total }, (_, i) => i);
  return { order, index: 0, flipped: false, marks: {}, full: order.length === total };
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
  return { ...session, marks: { ...session.marks, [card]: kind }, index: session.index + 1, flipped: false };
}

/** Fisher–Yates sobre uma cópia; recomeça a sessão com as marcações limpas (research.md R3). */
function shuffle(session, random = Math.random) {
  const order = session.order.slice();
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return { ...session, order, index: 0, flipped: false, marks: {} };
}

function summary(session) {
  const reviewCards = session.order.filter((c) => session.marks[c] === "review");
  const know = session.order.filter((c) => session.marks[c] === "know").length;
  return {
    know,
    review: reviewCards.length,
    reviewCards,
    total: session.order.length,
    certificate: session.full && reviewCards.length === 0 && know === session.order.length
  };
}
