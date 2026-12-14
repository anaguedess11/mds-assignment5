// T009–T016, T019: ligação entre a interface (contracts/ui.md) e session.js.
const $ = (id) => document.getElementById(id);
let session = createSession(CARDS.length);
let last = null; // última sessão terminada, para «Rever só estes»

function showScreen(id) {
  ["session", "summary"].forEach((s) => $(s).classList.toggle("hidden", s !== id));
}

function render() {
  if (isFinished(session)) return renderSummary();
  const card = CARDS[currentCard(session)];
  const total = session.order.length;

  $("sessionTitle").textContent = session.full ? "Metodologias de Desenvolvimento de Software" : "Revisão dos cartões marcados";
  $("progressText").textContent = `${session.index + 1}/${total}`;
  $("barFill").style.width = `${(session.index / total) * 100}%`;

  $("frontTopic").textContent = card.topic;
  $("frontText").textContent = card.front;
  $("backTopic").textContent = card.topic;
  $("backText").textContent = card.back;
  $("backSource").textContent = `Fonte: ${card.source}`;

  const el = $("card");
  el.setAttribute("aria-pressed", String(session.flipped));
  el.setAttribute("aria-label", session.flipped ? `Verso: ${card.back}` : `Cartão ${session.index + 1} de ${total}: ${card.front}`);
  $("front").setAttribute("aria-hidden", String(session.flipped));
  $("back").setAttribute("aria-hidden", String(!session.flipped));

  $("undoBtn").disabled = session.history.length === 0;
  $("knowBtn").disabled = !session.flipped;
  $("reviewBtn").disabled = !session.flipped;

  const s = summary(session);
  $("knowCount").textContent = s.know;
  $("reviewCount").textContent = s.review;
}

function doFlip() {
  session = flip(session);
  render();
  const card = CARDS[currentCard(session)];
  $("live").textContent = session.flipped ? `${card.back} Fonte: ${card.source}` : card.front;
}

function doMark(kind) {
  const before = session.index;
  session = mark(session, kind);
  if (session.index === before) return; // marcação recusada (ainda não virou)
  render();
  if (!isFinished(session)) $("card").focus({ preventScroll: true });
}

// T027: «Anular» a última marcação (FR-013), na sessão ou a partir do resumo
function doUndo() {
  const src = isFinished(session) ? last : session;
  if (!src || src.history.length === 0) return;
  session = undo(src);
  showScreen("session");
  render();
  const card = CARDS[currentCard(session)];
  $("live").textContent = `Marcação anulada. Cartão ${session.index + 1}: ${card.front}`;
  $("card").focus({ preventScroll: true });
}

function doShuffle() {
  session = shuffle(session);
  showScreen("session");
  render();
  $("live").textContent = "Baralho baralhado. Cartão 1.";
}

function start(indices, known) {
  session = createSession(CARDS.length, indices, known);
  showScreen("session");
  render();
  $("card").focus({ preventScroll: true });
}

function renderSummary() {
  last = session;
  const s = summary(session);
  showScreen("summary");
  $("summaryTitle").textContent = session.full ? "Resumo do baralho" : "Resumo da revisão";
  $("sumKnow").textContent = s.know;
  $("sumReview").textContent = s.review;

  $("reviewBlock").classList.toggle("hidden", s.review === 0);
  $("reviewList").innerHTML = "";
  s.reviewCards.forEach((i) => {
    const li = document.createElement("li");
    const div = document.createElement("div");
    div.textContent = CARDS[i].front;
    const small = document.createElement("small");
    small.textContent = CARDS[i].topic;
    div.appendChild(small);
    li.appendChild(div);
    $("reviewList").appendChild(li);
  });

  $("reviewOnlyBtn").classList.toggle("hidden", s.review === 0);

  // Contrato do botão PDF (contracts/ui.md)
  const showPdf = s.review > 0 || s.certificate;
  $("downloads").classList.toggle("hidden", !showPdf);
  $("dlError").classList.add("hidden");
  $("studentName").classList.remove("invalid");
  if (s.certificate) {
    $("dlTitle").textContent = "Sabes todos! Descarrega o teu certificado";
    $("dlText").textContent = "Escreve o teu nome para ele aparecer no certificado em PDF.";
    $("dlBtn").textContent = "Descarregar certificado (PDF) ↓";
  } else {
    $("dlTitle").textContent = "Descarrega o teu guia de estudo";
    $("dlText").textContent = `Um PDF com os ${s.review} cartões a rever: a pergunta, a explicação e a fonte de cada um.`;
    $("dlBtn").textContent = "Descarregar guia de estudo (PDF) ↓";
  }
  $("restartBtn").focus({ preventScroll: true });
}

async function download() {
  const s = summary(last);
  const name = $("studentName").value.trim();
  $("dlError").classList.add("hidden");
  if (s.certificate && !name) {
    $("studentName").classList.add("invalid");
    $("studentName").focus();
    $("dlError").textContent = "Escreve o teu nome para gerar o certificado.";
    $("dlError").classList.remove("hidden");
    return;
  }
  if (!window.jspdf) {
    $("dlError").textContent = "Não foi possível gerar o PDF. Verifica a ligação à internet e tenta outra vez.";
    $("dlError").classList.remove("hidden");
    return;
  }
  $("dlBtn").disabled = true;
  try {
    if (s.certificate) {
      const topics = [...new Set(CARDS.map((c) => c.topic))];
      const list = topics.slice(0, -1).join(", ") + " e " + topics[topics.length - 1];
      await certificatePdf(name, CARDS.length, list);
    } else {
      await studyPdf(s.reviewCards.map((i) => CARDS[i]), name);
    }
  } catch (e) {
    $("dlError").textContent = "Ocorreu um erro ao gerar o PDF. Tenta outra vez.";
    $("dlError").classList.remove("hidden");
  } finally {
    $("dlBtn").disabled = false;
  }
}

// Eventos
$("card").addEventListener("click", doFlip); // Espaço/Enter já disparam click num <button> (research.md R2)
$("knowBtn").addEventListener("click", () => doMark("know"));
$("reviewBtn").addEventListener("click", () => doMark("review"));
$("shuffleBtn").addEventListener("click", doShuffle);
$("restartBtn").addEventListener("click", () => start());
$("reviewOnlyBtn").addEventListener("click", () => start(summary(last).reviewCards, last.known)); // mantém o ciclo de estudo
$("undoBtn").addEventListener("click", doUndo);
$("undoSumBtn").addEventListener("click", doUndo);
$("dlBtn").addEventListener("click", download);
$("studentName").addEventListener("input", () => $("studentName").classList.remove("invalid"));

// T012: atalhos (FR-012), ignorados em campos de texto
document.addEventListener("keydown", (ev) => {
  if (ev.target.closest("input, textarea") || ev.ctrlKey || ev.metaKey || ev.altKey) return;
  const k = ev.key.toLowerCase();
  if (k === "u") return doUndo(); // também no resumo
  if ($("session").classList.contains("hidden")) return;
  if (k === "s") doMark("know");
  else if (k === "r") doMark("review");
  else if (k === "b") doShuffle();
  else if ((k === " " || k === "enter") && document.activeElement === document.body) {
    ev.preventDefault();
    doFlip();
  }
});

render();
loadLogo();
