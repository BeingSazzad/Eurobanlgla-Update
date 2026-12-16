import { readFileSync } from "node:fs";
import { join } from "node:path";
import { deflateSync } from "node:zlib";
import { ADDRESS, EMAIL, PHONE, BOOKING_LINES } from "@/config/contact";
import { SITE_URL } from "@/config/site";

/**
 * A small PDF writer for the sheets visitors download (Hajj and Umrah packages, visa checklists):
 * the agency letterhead, then headings, text, lists and tick boxes, flowing over A4 pages.
 * It uses the PDF standard fonts (Helvetica), so it needs no font file and no package.
 */

export type Block =
  | { type: "facts"; items: readonly (readonly [string, string])[] }
  | { type: "heading"; text: string }
  | { type: "text"; text: string }
  | { type: "list"; items: readonly string[]; muted?: boolean }
  | { type: "checklist"; items: readonly string[] }
  | { type: "note"; text: string }
  | { type: "small"; text: string };

export interface Sheet {
  title: string;
  subtitle: string;
  blocks: Block[];
}

// A4 in points; the bottom margin leaves room for the footer
const PAGE_W = 595.28;
const PAGE_H = 841.89;
const LEFT = 50;
const RIGHT = PAGE_W - LEFT;
const TOP = 48;
const BOTTOM = PAGE_H - 70;

// Site colours (globals.css)
const INK = "#091c3a";
const BODY = "#334155";
const MUTED = "#52647a";
const BRAND = "#0066cc";
const NAVY = "#0b2859";
const LINE = "#d4e4f7";
const SURFACE = "#f4f8fc";

const LOGO_FILE = "public/assets/brand/euro-bangla-logo-print.jpg";

/* ---------- Text ---------- */

// Glyph widths (1/1000 em) of Helvetica and Helvetica-Bold for character codes 32 to 126, from the standard font metrics
const ASCII_WIDTHS = {
  regular: [
    278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, ...Array(10).fill(556),
    278, 278, 584, 584, 584, 556, 1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722,
    778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556, 333, 556, 556, 500,
    556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500,
    500, 500, 334, 260, 334, 584,
  ],
  bold: [
    278, 333, 474, 556, 556, 889, 722, 238, 333, 333, 389, 584, 278, 333, 278, 278, ...Array(10).fill(556),
    333, 333, 584, 584, 584, 611, 975, 722, 722, 722, 722, 667, 611, 778, 722, 278, 556, 722, 611, 833, 722,
    778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 333, 278, 333, 584, 556, 333, 556, 611, 556,
    611, 556, 333, 611, 611, 278, 278, 556, 278, 889, 611, 611, 611, 611, 389, 556, 333, 611, 556, 778, 556,
    556, 500, 389, 280, 389, 584,
  ],
};

// The typographic characters the content uses, with their WinAnsi code and [regular, bold] width
const SPECIAL: Record<string, [code: number, regular: number, bold: number]> = {
  "‘": [0x91, 222, 278],
  "’": [0x92, 222, 278],
  "“": [0x93, 333, 500],
  "”": [0x94, 333, 500],
  "•": [0x95, 350, 350],
  "–": [0x96, 556, 556],
  "—": [0x97, 1000, 1000],
  "€": [0x80, 556, 556],
  "·": [0xb7, 278, 278],
  "×": [0xd7, 584, 584],
};

function textWidth(text: string, size: number, bold: boolean) {
  let units = 0;
  for (const ch of text) {
    const code = ch.charCodeAt(0);
    units +=
      SPECIAL[ch]?.[bold ? 2 : 1] ??
      (code >= 32 && code <= 126 ? ASCII_WIDTHS[bold ? "bold" : "regular"][code - 32] : 556);
  }
  return (units * size) / 1000;
}

/** The text as a PDF hex string in WinAnsi; a character outside it prints as "?". */
function encode(text: string) {
  let hex = "";
  for (const ch of text) {
    const code = ch.charCodeAt(0);
    const byte = SPECIAL[ch]?.[0] ?? (code >= 32 && code <= 255 && !(code >= 0x7f && code < 0xa0) ? code : 63);
    hex += byte.toString(16).padStart(2, "0");
  }
  return `<${hex}>`;
}

function wrap(text: string, size: number, maxWidth: number, bold = false) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const longer = line ? `${line} ${word}` : word;
    if (line && textWidth(longer, size, bold) > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = longer;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/* ---------- Drawing ---------- */

const num = (n: number) => +n.toFixed(2);
const rgb = (hex: string) => [1, 3, 5].map((i) => num(parseInt(hex.slice(i, i + 2), 16) / 255)).join(" ");

interface TextStyle {
  size: number;
  bold?: boolean;
  color: string;
}

/** Lays the sheet out top to bottom; y is measured from the top of the page. */
class Layout {
  pages: string[][] = [];
  y = TOP;

  constructor() {
    this.pages.push([]);
  }

  private get ops() {
    return this.pages[this.pages.length - 1];
  }

  /** Starts a new page when the next `height` points would run into the footer. */
  fit(height: number) {
    if (this.y + height > BOTTOM) {
      this.pages.push([]);
      this.y = TOP;
    }
  }

  text(text: string, x: number, baseline: number, { size, bold, color }: TextStyle) {
    this.ops.push(`BT /${bold ? "F2" : "F1"} ${size} Tf ${rgb(color)} rg ${num(x)} ${num(PAGE_H - baseline)} Td ${encode(text)} Tj ET`);
  }

  textRight(text: string, right: number, baseline: number, style: TextStyle) {
    this.text(text, right - textWidth(text, style.size, !!style.bold), baseline, style);
  }

  line(x1: number, y1: number, x2: number, y2: number, color: string, width: number) {
    this.ops.push(`${rgb(color)} RG ${width} w ${num(x1)} ${num(PAGE_H - y1)} m ${num(x2)} ${num(PAGE_H - y2)} l S`);
  }

  box(x: number, top: number, w: number, h: number, color: string) {
    this.ops.push(`${rgb(color)} RG 0.9 w ${num(x)} ${num(PAGE_H - top - h)} ${w} ${h} re S`);
  }

  /** A filled rectangle with rounded corners. */
  panel(x: number, top: number, w: number, h: number, r: number, color: string) {
    const [x1, x2, y1, y2] = [x, x + w, PAGE_H - top - h, PAGE_H - top];
    const k = r * 0.5523;
    this.ops.push(
      [
        `${rgb(color)} rg`,
        `${num(x1 + r)} ${num(y1)} m ${num(x2 - r)} ${num(y1)} l`,
        `${num(x2 - r + k)} ${num(y1)} ${num(x2)} ${num(y1 + r - k)} ${num(x2)} ${num(y1 + r)} c`,
        `${num(x2)} ${num(y2 - r)} l ${num(x2)} ${num(y2 - r + k)} ${num(x2 - r + k)} ${num(y2)} ${num(x2 - r)} ${num(y2)} c`,
        `${num(x1 + r)} ${num(y2)} l ${num(x1 + r - k)} ${num(y2)} ${num(x1)} ${num(y2 - r + k)} ${num(x1)} ${num(y2 - r)} c`,
        `${num(x1)} ${num(y1 + r)} l ${num(x1)} ${num(y1 + r - k)} ${num(x1 + r - k)} ${num(y1)} ${num(x1 + r)} ${num(y1)} c f`,
      ].join(" ")
    );
  }

  image(x: number, top: number, w: number, h: number) {
    this.ops.push(`q ${num(w)} 0 0 ${num(h)} ${num(x)} ${num(PAGE_H - top - h)} cm /Logo Do Q`);
  }

  /** Wrapped lines of text, moving down the page; `y` ends under the last line. */
  paragraph(text: string, x: number, width: number, style: TextStyle, leading: number) {
    for (const line of wrap(text, style.size, width, style.bold)) {
      this.fit(leading);
      this.text(line, x, this.y + leading * 0.72, style);
      this.y += leading;
    }
  }
}

/* ---------- The sheet ---------- */

const H2: TextStyle = { size: 12.5, bold: true, color: NAVY };
const TEXT: TextStyle = { size: 10, color: BODY };
const LEADING = 14.5;
const WIDTH = RIGHT - LEFT;

function letterhead(page: Layout, logo: { width: number; height: number }) {
  const logoH = 44;
  const logoW = (logoH * logo.width) / logo.height;
  page.image(LEFT, TOP, logoW, logoH);
  page.text("Euro Bangla Travel", LEFT + logoW + 12, TOP + logoH / 2 + 5.5, { size: 16, bold: true, color: NAVY });

  const contact = [
    `WhatsApp ${BOOKING_LINES[1].number}`,
    `Phone ${PHONE}`,
    EMAIL,
    `${ADDRESS.street}, ${ADDRESS.postalCode} ${ADDRESS.city}`,
  ];
  contact.forEach((line, i) => page.textRight(line, RIGHT, TOP + 8 + i * 11.5, { size: 8.5, color: BODY }));

  page.y = TOP + logoH + 12;
  page.line(LEFT, page.y, RIGHT, page.y, BRAND, 1.5);
  page.y += 26;
}

function drawBlock(page: Layout, block: Block) {
  switch (block.type) {
    case "heading": {
      page.y += 20;
      // Keep a heading with at least two lines of what follows it
      page.fit(18 + LEADING * 2);
      page.text(block.text, LEFT, page.y + 12, H2);
      page.y += 22;
      break;
    }
    case "text": {
      page.paragraph(block.text, LEFT, WIDTH, TEXT, LEADING);
      break;
    }
    case "list": {
      const style = { ...TEXT, color: block.muted ? MUTED : BODY };
      for (const item of block.items) {
        const lines = wrap(item, style.size, WIDTH - 14);
        page.fit(lines.length * LEADING);
        page.text("–", LEFT, page.y + LEADING * 0.72, { ...TEXT, color: MUTED });
        lines.forEach((line, i) => page.text(line, LEFT + 14, page.y + LEADING * (i + 0.72), style));
        page.y += lines.length * LEADING + 2;
      }
      break;
    }
    case "checklist": {
      for (const item of block.items) {
        const lines = wrap(item, TEXT.size, WIDTH - 20);
        const height = lines.length * LEADING + 12;
        page.fit(height);
        page.box(LEFT + 0.5, page.y + 8.5, 8.5, 8.5, NAVY);
        lines.forEach((line, i) => page.text(line, LEFT + 20, page.y + 6 + LEADING * (i + 0.72), TEXT));
        page.y += height;
        page.line(LEFT, page.y, RIGHT, page.y, LINE, 0.75);
      }
      break;
    }
    case "facts": {
      page.y += 18;
      const gap = 14;
      const pad = 12;
      const cellW = (WIDTH - 2 * pad - gap * (block.items.length - 1)) / block.items.length;
      const cells = block.items.map(([term, value]) => ({ term, lines: wrap(value, 10, cellW, true) }));
      const height = 2 * pad + 13 + Math.max(...cells.map((c) => c.lines.length)) * 13.5;
      page.fit(height);
      page.panel(LEFT, page.y, WIDTH, height, 8, SURFACE);
      cells.forEach(({ term, lines }, i) => {
        const x = LEFT + pad + i * (cellW + gap);
        page.text(term, x, page.y + pad + 7, { size: 8, color: MUTED });
        lines.forEach((line, j) => page.text(line, x, page.y + pad + 22 + j * 13.5, { size: 10, bold: true, color: INK }));
      });
      page.y += height;
      break;
    }
    case "note": {
      page.y += 14;
      const lines = wrap(block.text, TEXT.size, WIDTH - 14);
      page.fit(lines.length * LEADING);
      page.line(LEFT + 1, page.y + 1, LEFT + 1, page.y + lines.length * LEADING - 1, BRAND, 2.5);
      lines.forEach((line, i) => page.text(line, LEFT + 14, page.y + LEADING * (i + 0.72), TEXT));
      page.y += lines.length * LEADING;
      break;
    }
    case "small": {
      page.y += 20;
      page.paragraph(block.text, LEFT, WIDTH, { size: 8.5, color: MUTED }, 12);
      break;
    }
  }
}

function jpegSize(jpeg: Buffer) {
  for (let i = 2; i < jpeg.length; i += 2 + jpeg.readUInt16BE(i + 2)) {
    const marker = jpeg[i + 1];
    if (marker >= 0xc0 && marker <= 0xc2) return { height: jpeg.readUInt16BE(i + 5), width: jpeg.readUInt16BE(i + 7) };
  }
  throw new Error(`${LOGO_FILE} is not a JPEG`);
}

/** The finished PDF file. */
export function renderPdf({ title, subtitle, blocks }: Sheet): Buffer {
  const logo = readFileSync(join(process.cwd(), LOGO_FILE));
  const logoSize = jpegSize(logo);
  const page = new Layout();

  letterhead(page, logoSize);
  page.paragraph(title, LEFT, WIDTH, { size: 20, bold: true, color: NAVY }, 24);
  page.y += 2;
  page.paragraph(subtitle, LEFT, WIDTH, { size: 10.5, color: MUTED }, 15);
  blocks.forEach((block) => drawBlock(page, block));

  // Footer on every page, now that the page count is known
  const site = new URL(SITE_URL).host.replace(/^www\./, "");
  page.pages.forEach((ops, i) => {
    const footer = new Layout();
    footer.line(LEFT, PAGE_H - 46, RIGHT, PAGE_H - 46, LINE, 0.75);
    footer.text(`Euro Bangla Travel · ${site}`, LEFT, PAGE_H - 30, { size: 8, color: MUTED });
    footer.textRight(`Page ${i + 1} of ${page.pages.length}`, RIGHT, PAGE_H - 30, { size: 8, color: MUTED });
    ops.push(...footer.pages[0]);
  });

  // Objects: 1 catalog, 2 page tree, 3-4 fonts, 5 logo, 6 info, then a page and its content per page
  const pageIds = page.pages.map((_, i) => 7 + i * 2);
  const objects: (string | Buffer)[][] = [
    ["<< /Type /Catalog /Pages 2 0 R >>"],
    [`<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`],
    ["<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>"],
    ["<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>"],
    [
      `<< /Type /XObject /Subtype /Image /Width ${logoSize.width} /Height ${logoSize.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${logo.length} >>\nstream\n`,
      logo,
      "\nendstream",
    ],
    [`<< /Title ${encode(`${title} - Euro Bangla Travel`)} /Producer (Euro Bangla Travel) >>`],
  ];
  page.pages.forEach((ops, i) => {
    const content = deflateSync(Buffer.from(ops.join("\n"), "latin1"));
    objects.push(
      [
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> /XObject << /Logo 5 0 R >> >> /Contents ${pageIds[i] + 1} 0 R >>`,
      ],
      [`<< /Length ${content.length} /Filter /FlateDecode >>\nstream\n`, content, "\nendstream"]
    );
  });

  const chunks: Buffer[] = [];
  let length = 0;
  const write = (part: string | Buffer) => {
    const bytes = typeof part === "string" ? Buffer.from(part, "latin1") : part;
    chunks.push(bytes);
    length += bytes.length;
  };
  const offsets: number[] = [];
  write("%PDF-1.4\n%\xe2\xe3\xcf\xd3\n");
  objects.forEach((parts, i) => {
    offsets.push(length);
    write(`${i + 1} 0 obj\n`);
    parts.forEach(write);
    write("\nendobj\n");
  });
  const xref = length;
  write(`xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`);
  offsets.forEach((offset) => write(`${String(offset).padStart(10, "0")} 00000 n \n`));
  write(`trailer\n<< /Size ${objects.length + 1} /Root 1 0 R /Info 6 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  return Buffer.concat(chunks);
}

/** A route handler response that downloads the sheet as `fileName`. */
export function pdfResponse(fileName: string, sheet: Sheet) {
  return new Response(new Uint8Array(renderPdf(sheet)), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${fileName}"`,
      // The pages themselves are what search engines should show
      "X-Robots-Tag": "noindex",
    },
  });
}
