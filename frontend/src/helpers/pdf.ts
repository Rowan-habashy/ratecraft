import { PDF_CONTENT_WIDTH, PDF_PAGE } from "@/constants/pdf-layout";

const POINTS_PER_PIXEL =
  (PDF_PAGE.width - 2 * PDF_PAGE.margin) / PDF_CONTENT_WIDTH;

/** The Design System places 24 px between cards. */
const BLOCK_GAP = 24 * POINTS_PER_PIXEL;

const PAGE_NUMBER_SIZE = 8;

/**
 * Token sizes depend on the width of the window. Capturing as if it were this wide gives the same PDF
 * on a phone and on a desktop.
 */
const CAPTURE_WINDOW_WIDTH = 1280;

const CAPTURE_SCALE = 2;

const FRAMES_TO_DRAW = 3;

export interface BlockPlacement {
  page: number;
  top: number;
  bottom: number;
}

/**
 * Places a block below the previous one, or at the top of a new page if it does not fit.
 * All measurements are in points.
 */
export function placeBlock(
  height: number,
  previous?: BlockPlacement,
): BlockPlacement {
  const pageEnd = PDF_PAGE.height - PDF_PAGE.margin;

  if (height > pageEnd - PDF_PAGE.margin) {
    throw new Error("A block is taller than a PDF page.");
  }

  if (previous) {
    const top = previous.bottom + BLOCK_GAP;

    if (top + height <= pageEnd) {
      return { page: previous.page, top, bottom: top + height };
    }
  }

  return {
    page: previous ? previous.page + 1 : 1,
    top: PDF_PAGE.margin,
    bottom: PDF_PAGE.margin + height,
  };
}

/** The browser gives no value for the whole font of text with tabular numbers, only for its parts. */
function getFont(element: Element): string {
  const { fontWeight, fontSize, fontFamily } = getComputedStyle(element);

  return `${fontWeight} ${fontSize} ${fontFamily}`;
}

/**
 * The capture library draws an SVG as an image, and images cannot use the fonts of the page. Chart labels
 * would therefore appear in a font of the device. This replaces them with page text at the same position.
 */
function moveChartTextToPage(block: HTMLElement) {
  const blockBox = block.getBoundingClientRect();
  block.style.position = "relative";

  for (const line of block.querySelectorAll(
    "svg tspan, svg text:not(:has(tspan))",
  )) {
    const box = line.getBoundingClientRect();
    const { fill, fontVariantNumeric, textAnchor } = getComputedStyle(line);
    const label = block.ownerDocument.createElement("span");

    label.textContent = line.textContent;
    Object.assign(label.style, {
      position: "absolute",
      // Safari gives the same text another width in a chart, so the label keeps its side or center.
      display: "flex",
      justifyContent: textAnchor === "middle" ? "center" : textAnchor,
      width: `${box.width}px`,
      left: `${box.left - blockBox.left}px`,
      top: `${box.top - blockBox.top}px`,
      font: getFont(line),
      fontVariantNumeric,
      lineHeight: `${box.height}px`,
      color: fill,
      whiteSpace: "nowrap",
    });
    block.append(label);
    line.textContent = "";
  }
}

/**
 * The capture library draws digits with their natural widths, so columns of amounts would not line up.
 * In an element of its own, each digit is drawn at its real position. A narrow digit then starts at the
 * left of its space, which looks like a gap after it, so it is moved to the middle.
 */
function keepTabularNumbers(block: HTMLElement) {
  const page = block.ownerDocument;
  const pen = page.createElement("canvas").getContext("2d");
  const texts = page.createTreeWalker(block, NodeFilter.SHOW_TEXT);
  const tabularTexts: Text[] = [];

  while (texts.nextNode()) {
    const text = texts.currentNode as Text;
    const { parentElement } = text;

    if (
      parentElement &&
      getComputedStyle(parentElement).fontVariantNumeric === "tabular-nums"
    ) {
      tabularTexts.push(text);
    }
  }

  for (const text of tabularTexts) {
    const parts = text.data.split(/(\d)/).map((part) => {
      if (!/^\d$/.test(part)) {
        return part;
      }
      const digit = page.createElement("span");
      digit.textContent = part;
      digit.style.position = "relative";
      return digit;
    });
    text.replaceWith(...parts);

    for (const digit of parts) {
      if (pen && typeof digit !== "string") {
        pen.font = getFont(digit);
        const space = digit.getBoundingClientRect().width;
        digit.style.left = `${(space - pen.measureText(digit.innerText).width) / 2}px`;
      }
    }
  }
}

/** Corrects the copy that the library captures. The page itself does not change. */
function prepareCopy(_document: Document, block: HTMLElement) {
  moveChartTextToPage(block);
  keepTabularNumbers(block);
}

/** Charts measure their space and draw in the frames after they appear. */
async function waitForCharts() {
  for (let frame = 0; frame < FRAMES_TO_DRAW; frame += 1) {
    await new Promise(requestAnimationFrame);
  }
}

/** Contains the local day and no name (DD-04). */
export function createPdfFileName(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `ratecraft-report-${date.getFullYear()}-${month}-${day}.pdf`;
}

/**
 * Creates a PDF from rendered blocks, in their order. The blocks belong to a part of the page that is
 * marked as light and PDF_CONTENT_WIDTH_REM wide. Fails if a block cannot be captured or is taller than a page.
 */
export async function createPdf(blocks: readonly HTMLElement[]) {
  const [{ default: captureElement }, { jsPDF }] = await Promise.all([
    import("html2canvas-pro"),
    import("jspdf"),
    document.fonts.ready,
    waitForCharts(),
  ]);
  const pdf = new jsPDF({ unit: "pt", format: "letter", compress: true });
  let placement: BlockPlacement | undefined;

  // One at a time, because browsers limit the memory for captured images.
  for (const block of blocks) {
    // More than 1 when the browser has larger text. The PDF then has the same layout.
    const textScale = block.offsetWidth / PDF_CONTENT_WIDTH;
    const image = await captureElement(block, {
      scale: CAPTURE_SCALE / textScale,
      windowWidth: CAPTURE_WINDOW_WIDTH * textScale,
      logging: false,
      onclone: prepareCopy,
    });
    const width = (image.width / CAPTURE_SCALE) * POINTS_PER_PIXEL;
    const height = (image.height / CAPTURE_SCALE) * POINTS_PER_PIXEL;

    const next = placeBlock(height, placement);
    if (placement && next.page > placement.page) {
      pdf.addPage();
    }
    pdf.addImage(
      image,
      "PNG",
      PDF_PAGE.margin,
      next.top,
      width,
      height,
      undefined,
      "FAST",
    );
    placement = next;
  }

  const [firstBlock] = blocks;
  if (firstBlock) {
    pdf.setTextColor(
      getComputedStyle(firstBlock).getPropertyValue("--muted-foreground"),
    );
  }
  pdf.setFontSize(PAGE_NUMBER_SIZE);

  const pageCount = pdf.getNumberOfPages();
  for (let page = 1; page <= pageCount; page += 1) {
    pdf.setPage(page);
    pdf.text(
      `Page ${page} of ${pageCount}`,
      PDF_PAGE.width / 2,
      PDF_PAGE.height - PDF_PAGE.margin / 2,
      { align: "center" },
    );
  }

  return pdf;
}
