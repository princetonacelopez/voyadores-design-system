/**
 * Build-time processing of a page's rendered HTML, so the shell needs no
 * client-side DOM surgery (which caused layout shift):
 *  - hoists <PageHeader> out of the text column so its band can span the page
 *  - gives every h2 an id and returns the table of contents
 *  - wraps wide markdown tables and code blocks in their scroll containers
 */
export interface TocEntry {
  id: string;
  /** Already-escaped HTML text */
  html: string;
}

export interface PreparedPage {
  header: string;
  body: string;
  toc: TocEntry[];
  usesIconFont: boolean;
}

const HEADER = /<header class="vds-page-header"[^>]*>[\s\S]*?<\/header>/;
const OPAQUE = /(<(script|style|template|textarea)\b[\s\S]*?<\/\2>)/g;

/** Apply `fn` everywhere except inside script/style/template/textarea. */
function mapMarkup(html: string, fn: (part: string) => string): string {
  let out = '';
  let last = 0;
  for (const m of html.matchAll(OPAQUE)) {
    out += fn(html.slice(last, m.index)) + m[0];
    last = m.index! + m[0].length;
  }
  return out + fn(html.slice(last));
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/&[a-z0-9#]+;/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/[\s-]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function preparePage(source: string, headSource = ''): PreparedPage {
  const header = source.match(HEADER)?.[0] ?? '';
  let body = header ? source.replace(header, () => '') : source;

  const ids = new Set(Array.from(body.matchAll(/\sid="([^"]+)"/g), (m) => m[1]));
  const toc: TocEntry[] = [];

  body = mapMarkup(body, (part) =>
    part.replace(/<h2\b([^>]*)>([\s\S]*?)<\/h2>/g, (_all, attrs: string, inner: string) => {
      const text = inner.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
      if (!text) return _all;
      let id = attrs.match(/\sid="([^"]+)"/)?.[1];
      if (!id) {
        const base = slugify(text) || 'section';
        id = base;
        for (let n = 2; ids.has(id); n++) id = `${base}-${n}`;
        ids.add(id);
        attrs += ` id="${id}"`;
      }
      toc.push({ id, html: text });
      return `<h2${attrs}>${inner}</h2>`;
    })
  );

  // Markdown reference pages
  const docStart = body.indexOf('class="doc-body"');
  if (docStart !== -1) {
    body =
      body.slice(0, docStart) +
      mapMarkup(body.slice(docStart), (part) =>
        part
          .replace(/<table>/g, '<div class="vds-table-wrap"><table>')
          .replace(/<\/table>/g, '</table></div>')
          .replace(/<th([^>]*)>\s*<\/th>/g, '<td$1></td>')
          .replace(/<pre\b/g, '<div class="vds-pre-wrap"><pre')
          .replace(/<\/pre>/g, '</pre></div>')
      );
  }

  return {
    header,
    body,
    toc: toc.length > 1 ? toc : [],
    // Plugin demos may inject icons at runtime, so they always get the font.
    usesIconFont: /\bvi-(regular|solid)\b|src="\/js\//.test(source + headSource),
  };
}
