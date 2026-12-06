export const esc = (s: string): string =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

/** Inline markup: [text](/path) links and **bold**. Input is escaped first. */
export const inline = (s: string): string =>
  esc(s)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, t: string, u: string) => `<a href="${u}">${t}</a>`)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

/**
 * Tiny markdown subset for content files: "## " h2, "### " h3, "- " bullet lists,
 * "1. " numbered lists, blank-line separated paragraphs.
 */
export const md = (src: string): string => {
  const out: string[] = [];
  let list: { tag: 'ul' | 'ol'; items: string[] } | null = null;
  const flush = () => {
    if (list) out.push(`<${list.tag}>${list.items.map((i) => `<li>${i}</li>`).join('')}</${list.tag}>`);
    list = null;
  };
  for (const raw of src.trim().split(/\n\s*\n/)) {
    for (const line of raw.split('\n').map((l) => l.trim()).filter(Boolean)) {
      let m: RegExpMatchArray | null;
      if ((m = line.match(/^### (.*)/))) { flush(); out.push(`<h3>${inline(m[1])}</h3>`); }
      else if ((m = line.match(/^## (.*)/))) { flush(); out.push(`<h2>${inline(m[1])}</h2>`); }
      else if ((m = line.match(/^- (.*)/))) { if (!list || list.tag !== 'ul') { flush(); list = { tag: 'ul', items: [] }; } list.items.push(inline(m[1])); }
      else if ((m = line.match(/^\d+\. (.*)/))) { if (!list || list.tag !== 'ol') { flush(); list = { tag: 'ol', items: [] }; } list.items.push(inline(m[1])); }
      else { flush(); out.push(`<p>${inline(line)}</p>`); }
    }
    flush();
  }
  return out.join('');
};

export const plain = (html: string): string => html.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();
export const words = (text: string): number => (text.trim() ? text.trim().split(/\s+/).length : 0);

export const jsonLd = (obj: unknown): string =>
  `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

export const fmtDate = (iso: string): string =>
  new Date(iso + 'T00:00:00Z').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
