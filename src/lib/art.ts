// Decorative inline SVG micro-animations, one per service. No text and no numbers.
// Base markup is the FINAL state; animation classes (.p pop, .r rise, .l/.rr slide, .d draw,
// .t type, .b bar, .mv move-from) only animate under html.motion once the wrapper gets .in.
const d = (ms: number) => ` style="--d:${ms}ms"`;
const box = (x: number, y: number, w: number, h: number, cls = 'fi', ms = 0, anim = 'p', rx = 8) =>
  `<rect class="${cls} ${anim}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"${d(ms)}/>`;
const line = (x1: number, y1: number, x2: number, y2: number, ms = 0, cls = 'd') =>
  `<path class="${cls}" pathLength="1" d="M${x1} ${y1}L${x2} ${y2}"${d(ms)}/>`;

const arts: Record<string, string> = {
  'ai-whatsapp-automation':
    box(24, 36, 110, 44, 'fi', 0, 'l') + line(36, 52, 100, 52, 150, 't') + line(36, 66, 80, 66, 250, 't') +
    box(100, 96, 110, 44, 'fc', 700, 'rr') + line(112, 112, 176, 112, 850, 't') + line(112, 126, 150, 126, 950, 't') +
    line(210, 118, 244, 100, 1300) + box(244, 74, 56, 56, 'fy', 1500, 'p', 14) + `<path class="d" pathLength="1" d="M259 103l9 9 17-19"${d(1900)}/>`,
  'seo-lead-generation':
    box(24, 24, 190, 36, 'fi', 0, 'p', 18) + line(44, 42, 130, 42, 300, 't') + `<circle class="p" cx="194" cy="42" r="8"${d(200)}/>` +
    box(24, 76, 190, 24, 'fy', 1000, 'r') + box(24, 108, 190, 24, 'fc', 1200, 'r') + box(24, 140, 190, 24, 'fi', 1400, 'r') +
    line(214, 88, 250, 112, 1700) + box(240, 100, 62, 44, 'fi', 1900, 'p') + `<path class="d" pathLength="1" d="M240 108l31 20 31-20"${d(2200)}/>`,
  'website-development':
    box(24, 20, 180, 140, 'fi', 0, 'f') + `<path class="gr" stroke-dasharray="4 5" d="M24 44h180M44 66h140M44 78h90"/>` +
    box(24, 20, 180, 24, 'fy', 300, 't', 8) + box(40, 56, 148, 40, 'fc', 700, 'r') +
    box(40, 108, 40, 40, 'fi', 1000, 'p') + box(94, 108, 40, 40, 'fi', 1100, 'p') + box(148, 108, 40, 40, 'fi', 1200, 'p') +
    box(232, 56, 60, 104, 'fi', 1500, 'l', 12) + box(240, 68, 44, 22, 'fy', 1800, 't', 5) + line(244, 106, 280, 106, 2000, 't') + line(244, 120, 268, 120, 2100, 't'),
  'custom-software':
    box(24, 28, 70, 46, 'fi', 0, 'mv') + box(24, 106, 70, 46, 'fi', 100, 'mv') + box(84, 66, 56, 46, 'fc', 200, 'mv') +
    box(150, 22, 150, 136, 'fi', 900, 'p', 12) + box(160, 32, 130, 18, 'fy', 1100, 't', 5) +
    `<rect class="fc b" x="172" y="104" width="20" height="42" rx="3"${d(1400)}/><rect class="fy b" x="204" y="80" width="20" height="66" rx="3"${d(1500)}/><rect class="fi b" x="236" y="62" width="20" height="84" rx="3"${d(1600)}/>`,
  'data-protection':
    `<path class="d" pathLength="1" d="M90 70L160 50 230 80M90 70L120 130 160 50M120 130L230 80M120 130L200 140 230 80"${d(0)}/>` +
    ['90 70', '160 50', '230 80', '120 130', '200 140'].map((p, i) => `<circle class="fy p" cx="${p.split(' ')[0]}" cy="${p.split(' ')[1]}" r="9"${d(200 + i * 100)}/>`).join('') +
    `<rect class="d" pathLength="1" x="56" y="22" width="212" height="136" rx="28" stroke-dasharray="1"${d(900)}/>` +
    box(142, 100, 36, 30, 'fi', 1700, 'p', 6) + `<path class="d" pathLength="1" d="M149 100v-8a11 11 0 0 1 22 0v8"${d(1900)}/>`,
  'social-media': [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
    const c = i % 3, r = Math.floor(i / 3);
    return box(60 + c * 70, 22 + r * 46, 60, 38, [4, 0, 8].includes(i) ? 'fy' : i % 2 ? 'fc' : 'fi', i * 110, 'mv', 8).replace('class="', `data-g="${i}" class="`);
  }).join(''),
  'hr-solutions':
    [0, 1, 2].map((i) => box(24, 22 + i * 50, 84, 38, 'fi', i * 120, 'l') + `<circle class="fy p" cx="44" cy="${41 + i * 50}" r="8"${d(i * 120 + 100)}/>` + line(58, 41 + i * 50, 96, 41 + i * 50, i * 120 + 200, 't')).join('') +
    [0, 1, 2].map((i) => box(212, 22 + i * 50, 84, 38, i === 1 ? 'fy' : 'fc', 500 + i * 120, 'rr')).join('') +
    line(108, 41, 212, 91, 1100) + line(108, 91, 212, 41, 1250) + line(108, 141, 212, 141, 1400),
  'research-internships':
    box(24, 30, 60, 40, 'fy', 0, 'mv', 6) + box(40, 100, 60, 40, 'fc', 80, 'mv', 6) + box(96, 52, 60, 40, 'fi', 160, 'mv', 6) +
    box(176, 16, 124, 148, 'fi', 900, 'p', 10) + box(190, 30, 96, 16, 'fy', 1100, 't', 4) + line(190, 66, 280, 66, 1300, 't') + line(190, 82, 266, 82, 1400, 't') +
    box(190, 98, 44, 40, 'fc', 1600, 'p', 6) + box(242, 98, 44, 40, 'fc', 1700, 'p', 6),
  'education-marketing':
    `<path class="d" pathLength="1" d="M28 120C70 120 80 60 120 60S180 130 220 100 270 50 296 50"${d(0)}/>` +
    [[28, 120], [120, 60], [220, 100]].map(([x, y], i) => `<circle class="fi p" cx="${x}" cy="${y}" r="10"${d(300 + i * 400)}/>`).join('') +
    box(274, 28, 36, 44, 'fy', 1500, 'p', 8) + `<path class="d" pathLength="1" d="M282 50l7 7 12-14"${d(1800)}/>` +
    `<circle class="fy dot" cx="28" cy="120" r="7"/>`,
};

export const serviceArt = (slug: string): string =>
  `<svg class="art art-svg" viewBox="0 0 324 180" aria-hidden="true" focusable="false">${arts[slug] ?? ''}</svg>`;
