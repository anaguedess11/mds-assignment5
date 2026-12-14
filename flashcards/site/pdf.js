// T017–T018: PDFs com jsPDF (research.md R4).
const PDF_RED = [158, 11, 15], PDF_INK = [27, 31, 51], PDF_MUTED = [100, 106, 128], PDF_OK = [22, 130, 93];
let logoData = null;

/** Lê isec.png como data URL; se falhar (ex.: file://), o PDF sai sem logótipo. */
async function loadLogo() {
  if (logoData) return logoData;
  try {
    const blob = await (await fetch("isec.png")).blob();
    logoData = await new Promise((res, rej) => {
      const r = new FileReader();
      r.onload = () => res(r.result);
      r.onerror = rej;
      r.readAsDataURL(blob);
    });
  } catch (e) {
    logoData = null;
  }
  return logoData;
}

/** As fontes base do PDF só têm Latin-1: troca o resto. */
function pdfText(s) {
  return String(s)
    .replace(/[–—]/g, "-")
    .replace(/…/g, "...")
    .replace(/→/g, "->")
    .replace(/↔/g, "<->")
    .replace(/[^\x00-\xff]/g, "");
}

function pdfToday() {
  return new Date().toLocaleDateString("pt-PT", { day: "2-digit", month: "long", year: "numeric" });
}

function pdfFileName(base, name) {
  const slug = name
    ? "_" + name.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9]+/g, "_").replace(/^_|_$/g, "")
    : "";
  return `${base}${slug}.pdf`;
}

/** Guia de estudo com os cartões a rever (FR-009). */
async function studyPdf(cards, name) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const W = 210, M = 20, CW = W - 2 * M, BOTTOM = 278;
  let y = 0;
  const logo = await loadLogo();

  const write = (text, { size = 10.5, color = PDF_INK, style = "normal", gap = 1.5, indent = 0 } = {}) => {
    doc.setFont("helvetica", style);
    doc.setFontSize(size);
    doc.setTextColor(...color);
    const lh = size * 0.42;
    doc.splitTextToSize(pdfText(text), CW - indent).forEach((ln) => {
      if (y + lh > BOTTOM) { doc.addPage(); y = M; }
      doc.text(ln, M + indent, y);
      y += lh;
    });
    y += gap;
  };

  doc.setFillColor(...PDF_RED);
  doc.rect(0, 0, W, 4, "F");
  if (logo) doc.addImage(logo, "PNG", M, 12, 29, 19.8, "isec", "FAST"); // comprimido: sem isto o PDF tinha 7 MB
  y = 44;
  write("Guia de estudo", { size: 24, style: "bold", gap: 2 });
  write("Flashcards de Estudo · Metodologias de Desenvolvimento de Software", { size: 11, color: PDF_MUTED, gap: 6 });
  write(`${name ? "Aluno: " + name + "   ·   " : ""}Data: ${pdfToday()}   ·   Cartões a rever: ${cards.length}`, { size: 10, color: PDF_MUTED, gap: 4 });
  write("Estes são os cartões que marcaste para rever. Lê cada explicação, consulta a fonte e volta a fazer o baralho.", { gap: 7 });

  cards.forEach((c, n) => {
    if (y + 34 > BOTTOM) { doc.addPage(); y = M; }
    doc.setDrawColor(...PDF_RED);
    doc.setLineWidth(0.6);
    doc.line(M, y, M + 12, y);
    y += 6;
    write(c.topic.toUpperCase(), { size: 8.5, style: "bold", color: PDF_RED, gap: 1.5 });
    write(`${n + 1}. ${c.front}`, { size: 13, style: "bold", gap: 2.5 });
    write(c.back, { gap: 2.5 });
    write(`Fonte: ${c.source}`, { size: 9, style: "italic", color: PDF_MUTED, gap: 9 });
  });

  const pages = doc.getNumberOfPages();
  for (let p = 1; p <= pages; p++) {
    doc.setPage(p);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(...PDF_MUTED);
    doc.text(pdfText("ISEC · Politécnico de Coimbra · MDS · Grupo 3, P2"), M, 290);
    doc.text(`${p}/${pages}`, W - M, 290, { align: "right" });
  }
  doc.save(pdfFileName("Guia_de_estudo_Flashcards", name));
}

/** Certificado (FR-010). Título sem setCharSpace: o jsPDF descentra-o (defeito visto na Tarefa A). */
async function certificatePdf(name, total, topics) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: "mm", format: "a4", orientation: "landscape" });
  const W = 297, H = 210, CX = W / 2;
  const logo = await loadLogo();

  doc.setDrawColor(...PDF_RED);
  doc.setLineWidth(1.6);
  doc.rect(10, 10, W - 20, H - 20);
  doc.setLineWidth(0.4);
  doc.rect(14, 14, W - 28, H - 28);
  if (logo) doc.addImage(logo, "PNG", CX - 19, 24, 38, 25.9, "isec", "FAST");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(...PDF_RED);
  doc.text("C E R T I F I C A D O", CX, 66, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(13);
  doc.setTextColor(...PDF_MUTED);
  doc.text("Certifica-se que", CX, 80, { align: "center" });

  doc.setFont("helvetica", "bold");
  doc.setFontSize(30);
  doc.setTextColor(...PDF_INK);
  doc.text(pdfText(name), CX, 96, { align: "center" });
  doc.setDrawColor(...PDF_MUTED);
  doc.setLineWidth(0.3);
  doc.line(CX - 70, 101, CX + 70, 101);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(13);
  doc.setTextColor(...PDF_INK);
  const body = doc.splitTextToSize(pdfText(`concluiu o baralho de Flashcards de Metodologias de Desenvolvimento de Software, sabendo os ${total} cartões, sobre ${topics}.`), 200);
  doc.text(body, CX, 114, { align: "center", lineHeightFactor: 1.5 });

  doc.setFontSize(11);
  doc.setTextColor(...PDF_MUTED);
  doc.text(pdfText(`Coimbra, ${pdfToday()}`), CX, 146, { align: "center" });

  doc.setFont("helvetica", "bold");
  doc.setFontSize(44);
  doc.setTextColor(...PDF_OK);
  doc.text(`${total}/${total}`, W - 40, 176, { align: "right" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(...PDF_MUTED);
  doc.text(pdfText("Instituto Superior de Engenharia de Coimbra · Politécnico de Coimbra"), 30, 170);
  doc.text(pdfText("Certificado de conclusão do exercício · projeto académico de MDS (Grupo 3, P2)"), 30, 175);

  doc.save(pdfFileName("Certificado_Flashcards", name));
}
