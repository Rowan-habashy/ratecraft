/** Width of the export version in pixels, at the normal text size. It fills the page between the margins (OQ-32). */
export const PDF_CONTENT_WIDTH = 800;

/**
 * The same width in a unit that grows with the text size of the browser. Text then always takes up the same
 * part of the page, and large text does not make a block taller than a page.
 */
export const PDF_CONTENT_WIDTH_REM = PDF_CONTENT_WIDTH / 16;

/** US Letter in points, 72 to an inch, with margins of half an inch (OQ-32). */
export const PDF_PAGE = { width: 612, height: 792, margin: 36 } as const;
