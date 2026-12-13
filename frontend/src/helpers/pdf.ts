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
    const { font, fill, textAnchor } = getComputedStyle(line);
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
      font,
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
 * It places every character separately, at its real position, as soon as text has letter spacing.
 * This spacing is too small to see.
 */
function keepTabularNumbers(block: HTMLElement) {
  for (const element of block.querySelectorAll<HTMLElement>("*")) {
    if (getComputedStyle(element).fontVariantNumeric === "tabular-nums") {
      element.style.letterSpacing = "0.01px";
    }
  }
}

/** Corrects the copy that the library captures. The page itself does not change. */
function prepareCopy(_document: Document, block: HTMLElement) {
  moveChartTextToPage(block);
  keepTabularNumbers(block);
}

/**
 * Creates a PDF from rendered blocks, in their order. The blocks belong to a part of the page that is
 * marked as light and PDF_CONTENT_WIDTH wide. Fails if a block cannot be captured or is taller than a page.
 */
export async function createPdf(
  blocks: readonly HTMLElement[],
  scale = CAPTURE_SCALE,
) {
  const [{ default: captureElement }, { jsPDF }] = await Promise.all([
    import("html2canvas-pro"),
    import("jspdf"),
    document.fonts.ready,
  ]);
  const pdf = new jsPDF({ unit: "pt", format: "letter", compress: true });
  let placement: BlockPlacement | undefined;

  // One at a time, because browsers limit the memory for captured images.
  for (const block of blocks) {
    const image = await captureElement(block, {
      scale,
      windowWidth: CAPTURE_WINDOW_WIDTH,
      logging: false,
      onclone: prepareCopy,
    });
    const width = (image.width / scale) * POINTS_PER_PIXEL;
    const height = (image.height / scale) * POINTS_PER_PIXEL;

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
