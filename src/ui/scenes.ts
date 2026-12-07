import type { Spot } from '../engine/types';

/**
 * Backgrounds (behind the portrait) and desks (in front of it) for each camera
 * position in conference room "Innovation". All original SVG.
 *
 * Backgrounds use a 1000×600 box cropped to fill. Desks use a 1000×220 box
 * pinned to the bottom of the stage, with the desk top at y = 80.
 */

const INK = '#21162b';

const wood = (x: number, w: number, base = '#6b4430') => {
  let s = `<rect x="${x}" y="0" width="${w}" height="600" fill="${base}"/>`;
  for (let i = x; i < x + w; i += 90) s += `<rect x="${i}" y="0" width="6" height="600" fill="#000" opacity=".12"/><rect x="${i + 6}" y="0" width="3" height="600" fill="#fff" opacity=".05"/>`;
  return s;
};

const wainscot = `<rect x="0" y="380" width="1000" height="220" fill="#4a2e20"/><rect x="0" y="372" width="1000" height="14" fill="#8a5a3c" stroke="${INK}" stroke-width="3"/>`;

const spotlight = (cx: number) =>
  `<radialGradient id="sl${cx}" cx="${cx / 1000}" cy=".45" r=".45"><stop offset="0" stop-color="#ffe8c2" stop-opacity=".45"/><stop offset="1" stop-color="#ffe8c2" stop-opacity="0"/></radialGradient><rect width="1000" height="600" fill="url(#sl${cx})"/>`;

const frame = (x: number, y: number, w: number, h: number, inner: string, bg = '#f1e9da') =>
  `<rect x="${x - 8}" y="${y - 8}" width="${w + 16}" height="${h + 16}" fill="#2b1a12" stroke="${INK}" stroke-width="4"/>
   <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${bg}"/>${inner}`;

const pillar = (x: number) =>
  `<rect x="${x}" y="0" width="70" height="600" fill="#d9c7a7" stroke="${INK}" stroke-width="4"/>
   <rect x="${x + 10}" y="0" width="10" height="600" fill="#fff" opacity=".35"/><rect x="${x + 50}" y="0" width="14" height="600" fill="#000" opacity=".12"/>
   <rect x="${x - 10}" y="40" width="90" height="22" fill="#c8b48f" stroke="${INK}" stroke-width="4"/>`;

const plant = (x: number) =>
  `<path d="M${x},380 l-26,-90 q22,30 26,60 q4,-70 30,-110 q-10,60 -16,110 q20,-40 50,-50 q-30,40 -40,80 Z" fill="#2f9e44" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
   <path d="M${x - 30},380 L${x + 50},380 L${x + 40},440 L${x - 20},440 Z" fill="#c2410c" stroke="${INK}" stroke-width="4"/>`;

/** A plain labelled room: back wall, floor and a sign. */
/** Plain 2014 office rooms for the investigation. Props sit where the case puts its pins. */
function room(wall: string, floor: string, props: string): string {
  return `<rect width="1000" height="600" fill="${wall}"/><rect y="400" width="1000" height="200" fill="${floor}"/><rect y="394" width="1000" height="10" fill="${INK}" opacity=".35"/>${props}`;
}
const shout = (x: number, y: number, size: number, fill: string, text: string) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="Bangers, Impact, sans-serif" font-size="${size}" fill="${fill}">${text}</text>`;

const BG: Record<Spot, () => string> = {
  defense: () => `
    ${wood(0, 1000)}${wainscot}
    ${pillar(60)}
    ${frame(700, 110, 200, 140, `<text x="800" y="170" text-anchor="middle" font-family="Bangers, Impact, sans-serif" font-size="34" fill="${INK}">DATA &gt;</text><text x="800" y="210" text-anchor="middle" font-family="Bangers, Impact, sans-serif" font-size="34" fill="#c92a2a">OPINIONS</text>`)}
    ${plant(920)}${spotlight(500)}`,
  cocounsel: () => BG.defense(),
  prosecution: () => `
    ${wood(0, 1000, '#5e3d2d')}${wainscot}
    ${pillar(870)}
    ${frame(110, 100, 180, 200, `<path d="M200,130 l18,40 l-8,0 l0,60 l-20,0 l0,-60 l-8,0 Z" fill="#e03131" stroke="${INK}" stroke-width="3"/><path d="M190,230 l-14,30 l24,-12 l24,12 l-14,-30 Z" fill="#ffa94d" stroke="${INK}" stroke-width="3"/><text x="200" y="285" text-anchor="middle" font-family="Bangers, Impact, sans-serif" font-size="24" fill="${INK}">THINK BIGGER</text>`, '#dbe4ff')}
    <rect x="360" y="150" width="200" height="200" fill="#3b2419" stroke="${INK}" stroke-width="4"/>
    ${[0, 1, 2].map((r) => `<rect x="360" y="${215 + r * 66}" width="200" height="8" fill="#2b1a12"/>` + [0, 1, 2, 3, 4, 5].map((i) => `<rect x="${372 + i * 30}" y="${162 + r * 66}" width="20" height="52" fill="${['#e03131', '#1971c2', '#f08c00', '#2f9e44', '#862e9c', '#495057'][(i + r) % 6]}" stroke="${INK}" stroke-width="2"/>`).join('')).join('')}
    ${spotlight(500)}`,
  witness: () => `
    <rect width="1000" height="600" fill="#9cc7d6"/>
    ${[0, 1, 2, 3, 4].map((i) => `<rect x="${i * 200}" y="0" width="200" height="600" fill="#cfe8ef" opacity=".45" stroke="#6c9aab" stroke-width="6"/>`).join('')}
    ${[80, 330, 610, 840].map((x) => `<rect x="${x}" y="300" width="110" height="60" fill="#7fa6b5"/><rect x="${x + 30}" y="250" width="50" height="40" fill="#6a93a3"/>`).join('')}
    <rect x="0" y="190" width="1000" height="70" fill="#fff" opacity=".55"/>
    <text x="500" y="240" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="44" letter-spacing="28" fill="#4b7f91" opacity=".8">INNOVATION</text>
    <rect x="0" y="420" width="1000" height="180" fill="#5c6f78"/>
    ${spotlight(500)}`,
  judge: () => `
    ${wood(0, 1000, '#553626')}
    <rect x="250" y="60" width="500" height="290" rx="12" fill="#101828" stroke="${INK}" stroke-width="6"/>
    <rect x="266" y="76" width="468" height="258" rx="6" fill="#1c2b4a"/>
    <text x="300" y="130" font-family="Bangers, Impact, sans-serif" font-size="44" fill="#fff">Q3 QBR</text>
    <text x="300" y="164" font-family="Nunito, sans-serif" font-weight="800" font-size="18" fill="#74c0fc">ALIGNMENT · SYNERGY · VIBES</text>
    <path d="M310,300 L400,270 L470,284 L560,220 L650,180 L700,120" fill="none" stroke="#51cf66" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M682,116 L712,112 L704,142 Z" fill="#51cf66"/>
    ${pillar(70)}${pillar(860)}${spotlight(500)}`,
  overview: () => `
    ${wood(0, 1000)}
    <rect x="330" y="40" width="340" height="170" rx="8" fill="#101828" stroke="${INK}" stroke-width="5"/>
    <text x="500" y="140" text-anchor="middle" font-family="Bangers, Impact, sans-serif" font-size="46" fill="#fff">QBR TRIBUNAL</text>
    <rect x="380" y="230" width="240" height="90" fill="#8a5a3c" stroke="${INK}" stroke-width="4"/>
    <circle cx="500" cy="212" r="24" fill="#e9bf9b" stroke="${INK}" stroke-width="4"/><path d="M476,206 Q500,180 524,206" fill="#c9ced6" stroke="${INK}" stroke-width="4"/>
    <rect x="0" y="330" width="1000" height="270" fill="#3d2a1f"/>
    <path d="M140,600 L330,360 L670,360 L860,600 Z" fill="#9c6b43" stroke="${INK}" stroke-width="5"/>
    <path d="M330,360 L670,360 L680,372 L320,372 Z" fill="#b98656"/>
    ${[[250, 410, '#2b2346', '#f3c9a8'], [215, 470, '#1d1418', '#b9825c'], [750, 410, '#f2c14e', '#f0c09a'], [785, 470, '#6b4a2e', '#e7b48f']].map(([x, y, h, s]) =>
      `<circle cx="${x}" cy="${y}" r="26" fill="${s}" stroke="${INK}" stroke-width="4"/><path d="M${Number(x) - 26},${Number(y) - 4} Q${x},${Number(y) - 42} ${Number(x) + 26},${Number(y) - 4}" fill="${h}" stroke="${INK}" stroke-width="4"/>`).join('')}
    ${[60, 120, 880, 940].map((x) => `<circle cx="${x}" cy="300" r="20" fill="#000" opacity=".35"/><rect x="${x - 24}" y="318" width="48" height="60" rx="14" fill="#000" opacity=".35"/>`).join('')}`,
  slack: () => `<rect width="1000" height="600" fill="#1a1d21"/>`,
  // Data Hunter's video call from the alpaca farm.
  farmcall: () => `
    <rect width="1000" height="600" fill="#9bd4ff"/>
    <path d="M0,360 Q250,280 500,340 T1000,320 L1000,600 L0,600 Z" fill="#69b34c"/>
    <path d="M0,430 Q300,380 600,430 T1000,410 L1000,600 L0,600 Z" fill="#4f9a3a"/>
    <rect x="720" y="250" width="150" height="110" fill="#c0392b" stroke="${INK}" stroke-width="4"/><path d="M710,250 L795,190 L880,250 Z" fill="#922b21" stroke="${INK}" stroke-width="4"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<rect x="${40 + i * 130}" y="440" width="12" height="70" fill="#8a5a3c" stroke="${INK}" stroke-width="3"/>`).join('')}
    <rect x="0" y="455" width="1000" height="10" fill="#8a5a3c" stroke="${INK}" stroke-width="3"/>
    <rect x="0" y="0" width="1000" height="600" fill="none" stroke="#101828" stroke-width="26"/>
    <rect x="30" y="28" width="176" height="34" rx="8" fill="#101828"/><text x="118" y="52" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="18" fill="#fff">● Hunter (farm)</text>`,
  // Hunch's "AI Analyst" office.
  // Case 0: Potluckr's office, 2014. Plain rooms until the generated art is packed.
  bullpen: () => room('#2a3350', '#3f4b78', `
    <rect x="360" y="70" width="280" height="130" rx="8" fill="#0b1238" stroke="${INK}" stroke-width="6"/>${shout(500, 122, 22, '#aeb7d6', 'POTLUCKR USERS')}${shout(500, 172, 48, '#8ce99a', '1,204,881 ▲')}
    <path d="M110,190 h120 M120,190 v210 M220,190 v210" stroke="${INK}" stroke-width="8" fill="none"/><circle cx="170" cy="270" r="58" fill="#e0a526" stroke="${INK}" stroke-width="6"/><circle cx="170" cy="270" r="20" fill="#f6c945" stroke="${INK}" stroke-width="3"/>
    <rect x="680" y="300" width="240" height="60" rx="6" fill="#2f9e44" stroke="${INK}" stroke-width="6"/><path d="M700,360 v70 M900,360 v70" stroke="${INK}" stroke-width="10"/>${[0, 1, 2, 3].map((i) => `<path d="M${715 + i * 56},285 v90" stroke="#ced4da" stroke-width="5"/>`).join('')}
    <rect x="300" y="330" width="130" height="34" fill="#c9a26b" stroke="${INK}" stroke-width="4"/><rect x="310" y="364" width="110" height="34" fill="#b8905a" stroke="${INK}" stroke-width="4"/>`),
  closet: () => room('#1c2130', '#2a3145', `
    <rect x="150" y="196" width="700" height="18" fill="#6b4a2b" stroke="${INK}" stroke-width="5"/><path d="M180,214 v186 M820,214 v186" stroke="${INK}" stroke-width="10"/>
    <rect x="570" y="120" width="180" height="76" rx="6" fill="#06140c" stroke="${INK}" stroke-width="6"/><text x="584" y="150" font-family="monospace" font-size="15" fill="#8ce99a">&gt; select count(*)</text><text x="584" y="174" font-family="monospace" font-size="15" fill="#8ce99a">&gt; _</text>
    <ellipse cx="240" cy="180" rx="30" ry="20" fill="#ffd43b" stroke="${INK}" stroke-width="4"/><circle cx="262" cy="156" r="16" fill="#ffd43b" stroke="${INK}" stroke-width="4"/><path d="M276,156 l16,4 l-16,6 Z" fill="#f76707" stroke="${INK}" stroke-width="3"/><circle cx="266" cy="152" r="3" fill="${INK}"/>
    <rect x="330" y="250" width="100" height="150" rx="6" fill="#d8cfb8" stroke="${INK}" stroke-width="6"/><rect x="345" y="268" width="70" height="10" fill="#495057"/><circle cx="350" cy="300" r="5" fill="#40c057"/><rect x="352" y="330" width="60" height="34" fill="#fff3bf" stroke="${INK}" stroke-width="2"/>
    <path d="M430,330 q80,60 140,-110 M430,350 q160,90 380,-40" stroke="#3bc9db" stroke-width="4" fill="none"/>
    <rect x="800" y="86" width="84" height="70" fill="#fff3bf" stroke="${INK}" stroke-width="4" transform="rotate(4 842 121)"/><path d="M814,108 h56 M814,122 h56 M814,136 h34" stroke="${INK}" stroke-width="3" opacity=".6"/>`),
  glassoffice: () => room('#27424a', '#3a6470', `
    ${[0, 1, 2, 3].map((i) => `<path d="M${125 + i * 250},0 v400" stroke="#9fd3de" stroke-width="5" opacity=".35"/>`).join('')}
    <path d="M400,140 l80,-50 l40,24 l70,-50" stroke="#ff8fa3" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${shout(500, 180, 26, '#ff8fa3', 'UP AND TO THE RIGHT')}
    <rect x="130" y="100" width="180" height="130" fill="#e8dcc0" stroke="${INK}" stroke-width="5"/><rect x="146" y="116" width="54" height="40" fill="#74c0fc" stroke="${INK}" stroke-width="3"/><ellipse cx="258" cy="140" rx="34" ry="16" fill="#f76707" stroke="${INK}" stroke-width="3"/><rect x="150" y="174" width="44" height="40" fill="#fff3bf" stroke="${INK}" stroke-width="3"/><rect x="214" y="178" width="76" height="34" fill="#f8f9fa" stroke="${INK}" stroke-width="3"/>
    <path d="M740,150 l120,110 l34,-6" stroke="#c9a26b" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="720" y="130" width="200" height="160" fill="none" stroke="${INK}" stroke-width="5"/>
    <rect x="120" y="330" width="330" height="26" fill="#6b4a2b" stroke="${INK}" stroke-width="5"/><path d="M150,356 v44 M420,356 v44" stroke="${INK}" stroke-width="10"/><rect x="230" y="286" width="90" height="44" fill="#ced4da" stroke="${INK}" stroke-width="4"/>`),
  // The offsite lodge (Pre-Seed Case -1): the great room, its kitchen and the dock. Stand-ins until the art exists.
  lodge: () => room('#5c4033', '#7a5a45', `
    <rect x="400" y="150" width="200" height="250" fill="#3a2a20" stroke="${INK}" stroke-width="6"/><path d="M430,400 q70,-150 140,0" fill="#f08c00" stroke="${INK}" stroke-width="5"/><rect x="380" y="130" width="240" height="24" fill="#8a6a55" stroke="${INK}" stroke-width="5"/>
    <rect x="110" y="90" width="170" height="130" fill="#e8dcc0" stroke="${INK}" stroke-width="5"/><path d="M128,120 h134 M128,146 h134 M128,172 h90" stroke="${INK}" stroke-width="4" opacity=".6"/>
    <rect x="470" y="96" width="60" height="30" rx="6" fill="#343a40" stroke="${INK}" stroke-width="4"/><circle cx="486" cy="111" r="4" fill="#69db7c"/>
    <path d="M760,400 l40,-250 q30,-40 60,0 l40,250 z" fill="#e03131" stroke="${INK}" stroke-width="6"/>`),
  lodgekitchen: () => room('#4a4a3a', '#66664f', `
    <rect x="120" y="100" width="150" height="300" rx="8" fill="#e9ecef" stroke="${INK}" stroke-width="6"/><rect x="150" y="130" width="90" height="110" fill="#fff3bf" stroke="${INK}" stroke-width="4"/><path d="M162,156 h66 M162,180 h66 M162,204 h44" stroke="${INK}" stroke-width="3" opacity=".6"/>
    <rect x="360" y="300" width="460" height="26" fill="#adb5bd" stroke="${INK}" stroke-width="5"/>${[0, 1, 2, 3].map((i) => `<rect x="${390 + i * 100}" y="262" width="80" height="38" rx="6" fill="#c9a26b" stroke="${INK}" stroke-width="4"/>`).join('')}
    <rect x="860" y="200" width="70" height="100" rx="10" fill="#868e96" stroke="${INK}" stroke-width="5"/>`),
  dock: () => room('#8fb8d8', '#dfeaf2', `
    <rect x="0" y="250" width="1000" height="150" fill="#e9f2f8"/><path d="M300,400 l80,-170 h240 l80,170 z" fill="#8a6a55" stroke="${INK}" stroke-width="6"/>
    <rect x="430" y="200" width="140" height="34" fill="#6b4a2b" stroke="${INK}" stroke-width="5"/><rect x="470" y="170" width="60" height="32" fill="#495057" stroke="${INK}" stroke-width="4"/>
    <rect x="760" y="120" width="150" height="80" fill="#fff3bf" stroke="${INK}" stroke-width="5"/><path d="M835,200 v70" stroke="${INK}" stroke-width="8"/>`),
  // Ashgrove House, summer 2013 (Pre-Seed Case -3): a hired house for a murder mystery party. Stand-ins until the art exists.
  // The drawing room: the trial's room. Portrait over the fireplace, the rented TV with the poll on it, the chaise, the clock.
  manor: () => room('#4a2a2a', '#6b3b3b', `
    <rect x="410" y="170" width="180" height="230" fill="#2b1a14" stroke="${INK}" stroke-width="6"/><path d="M440,400 q60,-110 120,0" fill="#f08c00" stroke="${INK}" stroke-width="5"/><rect x="390" y="150" width="220" height="24" fill="#c9b79c" stroke="${INK}" stroke-width="5"/>
    <rect x="440" y="40" width="120" height="100" fill="#d4a373" stroke="${INK}" stroke-width="6"/><circle cx="500" cy="80" r="22" fill="#f0c9a8" stroke="${INK}" stroke-width="3"/><rect x="478" y="102" width="44" height="30" fill="#343a40"/>
    <rect x="700" y="170" width="210" height="130" rx="6" fill="#0b1238" stroke="${INK}" stroke-width="6"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="720" y="${186 + i * 22}" width="${[150, 90, 40, 30, 30][i]}" height="14" fill="#ff922b"/>`).join('')}<path d="M805,300 v60 M770,360 h70" stroke="${INK}" stroke-width="8"/>
    <path d="M90,330 q60,-60 160,-20 l10,60 h-170 z" fill="#7b2d4a" stroke="${INK}" stroke-width="6"/>
    <rect x="40" y="90" width="50" height="270" rx="10" fill="#6b4a2b" stroke="${INK}" stroke-width="5"/><circle cx="65" cy="140" r="18" fill="#f8f3e6" stroke="${INK}" stroke-width="3"/>`),
  // The library: shelves, the writing desk with a laptop on it, the sealed envelope on a lectern, a globe.
  library: () => room('#3b2a1a', '#5a4026', `
    ${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${60 + i * 150}" y="60" width="120" height="${i === 2 || i === 3 ? 120 : 320}" fill="#6b4a2b" stroke="${INK}" stroke-width="5"/>${[0, 1, 2].map((j) => `<rect x="${68 + i * 150}" y="${74 + j * 36}" width="104" height="24" fill="${['#c92a2a', '#2b8a3e', '#1c7ed6'][(i + j) % 3]}"/>`).join('')}`).join('')}
    <rect x="380" y="270" width="240" height="24" fill="#8a5a3c" stroke="${INK}" stroke-width="5"/><path d="M400,294 v100 M600,294 v100" stroke="${INK}" stroke-width="10"/><rect x="450" y="226" width="96" height="44" rx="4" fill="#495057" stroke="${INK}" stroke-width="4"/>
    <path d="M800,400 v-150 l30,-20 l30,20 v150" fill="#8a5a3c" stroke="${INK}" stroke-width="5"/><rect x="805" y="196" width="50" height="34" fill="#fff3bf" stroke="#c92a2a" stroke-width="4"/>
    <circle cx="170" cy="300" r="46" fill="#74c0fc" stroke="${INK}" stroke-width="5"/><path d="M170,346 v40 M140,390 h60" stroke="${INK}" stroke-width="8"/>`),
  // The kitchen: the range, the pantry door, the gravy boat, the dessert trolley.
  manorkitchen: () => room('#4a3a2a', '#6b5540', `
    <rect x="80" y="120" width="160" height="280" rx="6" fill="#8a6a55" stroke="${INK}" stroke-width="6"/><circle cx="220" cy="270" r="8" fill="#ffd43b" stroke="${INK}" stroke-width="3"/><rect x="104" y="150" width="112" height="70" fill="#f8f3e6" stroke="${INK}" stroke-width="3"/>
    <rect x="330" y="230" width="320" height="170" fill="#343a40" stroke="${INK}" stroke-width="6"/><rect x="350" y="250" width="120" height="70" fill="#212529" stroke="${INK}" stroke-width="3"/><rect x="510" y="250" width="120" height="70" fill="#212529" stroke="${INK}" stroke-width="3"/>
    <path d="M420,230 q30,-40 70,-10 l30,-6 l-10,16 z" fill="#ced4da" stroke="${INK}" stroke-width="4"/>
    <rect x="740" y="250" width="180" height="20" fill="#c9a26b" stroke="${INK}" stroke-width="5"/><path d="M760,270 v120 M900,270 v120" stroke="${INK}" stroke-width="8"/><ellipse cx="830" cy="232" rx="54" ry="22" fill="#f783ac" stroke="${INK}" stroke-width="4"/>`),
  // Finance, after hours: Odalys's desk, the rate sheet and a filing cabinet. Only seen while looking around.
  finance: () => room('#3a3f52', '#565c73', `
    <rect x="110" y="96" width="150" height="190" fill="#f8f3e6" stroke="${INK}" stroke-width="5"/><path d="M128,130 h114 M128,158 h114 M128,186 h80" stroke="${INK}" stroke-width="4" opacity=".6"/><rect x="150" y="214" width="70" height="52" rx="8" fill="#ffffff" stroke="${INK}" stroke-width="4"/>
    <rect x="620" y="80" width="170" height="130" fill="#ffffff" stroke="${INK}" stroke-width="5"/><text x="640" y="124" font-family="Nunito, sans-serif" font-weight="800" font-size="20" fill="#1c7ed6">EUR 1.08</text><path d="M640,148 h130 M640,172 h100" stroke="${INK}" stroke-width="4" opacity=".5"/>
    <rect x="230" y="300" width="400" height="24" fill="#6b4a2b" stroke="${INK}" stroke-width="5"/><path d="M260,324 v76 M600,324 v76" stroke="${INK}" stroke-width="10"/><rect x="300" y="244" width="110" height="56" rx="6" fill="#adb5bd" stroke="${INK}" stroke-width="5"/><path d="M340,244 q30,-70 10,-120" stroke="#ffffff" stroke-width="14" fill="none"/>
    <rect x="800" y="190" width="130" height="210" fill="#868e96" stroke="${INK}" stroke-width="6"/><path d="M800,260 h130 M800,330 h130" stroke="${INK}" stroke-width="5"/><rect x="846" y="216" width="38" height="12" fill="${INK}"/><rect x="846" y="286" width="38" height="12" fill="${INK}"/><rect x="846" y="356" width="38" height="12" fill="${INK}"/>`),
  kitchen: () => room('#4a3a2a', '#6b5540', `
    <rect x="130" y="110" width="140" height="290" rx="8" fill="#e9ecef" stroke="${INK}" stroke-width="6"/><path d="M130,220 h140" stroke="${INK}" stroke-width="5"/><rect x="246" y="140" width="8" height="50" fill="${INK}"/><rect x="246" y="250" width="8" height="70" fill="${INK}"/><rect x="150" y="240" width="60" height="26" fill="#fff3bf" stroke="${INK}" stroke-width="2"/>
    <rect x="430" y="196" width="300" height="14" fill="#6b4a2b" stroke="${INK}" stroke-width="5"/><rect x="450" y="140" width="130" height="56" fill="#c9a26b" stroke="${INK}" stroke-width="5"/>${[0, 1, 2].map((i) => `<rect x="${610 + i * 40}" y="160" width="26" height="36" rx="3" fill="#f8f9fa" stroke="${INK}" stroke-width="4"/><path d="M${636 + i * 40},168 q12,8 0,18" stroke="${INK}" stroke-width="4" fill="none"/>`).join('')}
    <rect x="300" y="96" width="90" height="110" fill="#f8f9fa" stroke="${INK}" stroke-width="4"/><rect x="308" y="104" width="74" height="50" fill="#d8f5a2" stroke="${INK}" stroke-width="2"/><ellipse cx="345" cy="136" rx="14" ry="12" fill="#f1e4c8" stroke="${INK}" stroke-width="2"/><rect x="340" y="112" width="8" height="18" rx="4" fill="#f1e4c8" stroke="${INK}" stroke-width="2"/><path d="M312,170 h66 M312,184 h66 M312,196 h66" stroke="${INK}" stroke-width="2" opacity=".5"/>
    <rect x="780" y="176" width="170" height="120" fill="#ffffff" stroke="${INK}" stroke-width="5"/><text x="794" y="226" font-family="Nunito, sans-serif" font-weight="800" font-size="19" fill="#1c7ed6">1.2M × 10</text><text x="794" y="256" font-family="Nunito, sans-serif" font-weight="800" font-size="19" fill="#1c7ed6">= 12M!!</text><ellipse cx="850" cy="236" rx="74" ry="46" fill="none" stroke="#e03131" stroke-width="4"/>
    <rect x="360" y="330" width="560" height="24" fill="#adb5bd" stroke="${INK}" stroke-width="5"/><rect x="380" y="354" width="520" height="46" fill="#5c4634" stroke="${INK}" stroke-width="5"/>${[0, 1, 2].map((i) => `<ellipse cx="${470 + i * 150}" cy="322" rx="50" ry="14" fill="#dee2e6" stroke="${INK}" stroke-width="4"/>`).join('')}`),
  // Series B: the investor data room. An establishing shot, like the wide view.
  dataroom: () => `
    <rect width="1000" height="600" fill="#1a2030"/>
    ${[0, 1, 2, 3].map((r) => [0, 1].map((side) => `<rect x="${side ? 700 : 40}" y="${60 + r * 100}" width="260" height="84" fill="#232b3f" stroke="${INK}" stroke-width="4"/>${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<rect x="${(side ? 712 : 52) + i * 30}" y="${70 + r * 100}" width="22" height="64" fill="#2f3a55" stroke="${INK}" stroke-width="2"/>`).join('')}`).join('')).join('')}
    <rect x="400" y="150" width="200" height="110" fill="#16233b" stroke="${INK}" stroke-width="5"/><text x="500" y="215" text-anchor="middle" font-family="Bangers, Impact, sans-serif" font-size="34" fill="#dee2e6">DATA ROOM</text>
    <rect x="0" y="470" width="1000" height="130" fill="#141a28"/><rect x="300" y="430" width="400" height="60" fill="#3b2a20" stroke="${INK}" stroke-width="5"/>`,
  analyst: () => `
    <rect width="1000" height="600" fill="#0e1626"/>
    <rect x="60" y="60" width="150" height="420" fill="#101828" stroke="${INK}" stroke-width="5"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<rect x="76" y="${80 + i * 44}" width="118" height="26" fill="#16233b"/><circle cx="92" cy="${93 + i * 44}" r="5" fill="#3bc9db"/><circle cx="110" cy="${93 + i * 44}" r="5" fill="#3bc9db" opacity=".5"/>`).join('')}
    <rect x="560" y="60" width="360" height="70" fill="#f1f3f5" stroke="${INK}" stroke-width="5"/><text x="740" y="110" text-anchor="middle" font-family="Bangers, Impact, sans-serif" font-size="46" fill="${INK}">AI ANALYST</text>
    ${[0, 1, 2].map((i) => `<rect x="${560 + i * 124}" y="160" width="112" height="80" fill="#16233b" stroke="${INK}" stroke-width="4"/><path d="M${572 + i * 124},226 l22,-20 l20,10 l30,-34 l18,6" fill="none" stroke="#51cf66" stroke-width="5"/>`).join('')}
    <rect x="0" y="470" width="1000" height="130" fill="#1b2538"/>${spotlight(500)}`,
  // The Board Observer's video-call tile.
  zoom: () => `
    <rect width="1000" height="600" fill="#1c1f26"/>
    <rect x="110" y="40" width="780" height="520" rx="16" fill="#2b303b" stroke="#51cf66" stroke-width="6"/>
    <rect x="130" y="60" width="740" height="480" rx="10" fill="#3a4150"/>
    ${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${150 + i * 120}" y="80" width="100" height="150" fill="#4a5263"/>`).join('')}
    <rect x="130" y="500" width="250" height="40" fill="#101318"/><text x="146" y="527" font-family="Nunito, sans-serif" font-weight="800" font-size="20" fill="#fff">🎤 Board Observer</text>`,
};

const deskTop = (fillTop: string, front: string) => `
  <rect x="-20" y="80" width="1040" height="22" fill="${fillTop}" stroke="${INK}" stroke-width="5"/>
  <rect x="-20" y="84" width="1040" height="5" fill="#fff" opacity=".25"/>
  <rect x="-20" y="102" width="1040" height="140" fill="${front}" stroke="${INK}" stroke-width="5"/>
  ${[60, 360, 660].map((x) => `<rect x="${x}" y="122" width="280" height="80" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="5"/>`).join('')}`;

const laptop = (x: number) => `
  <path d="M${x},6 L${x + 160},6 L${x + 164},78 L${x - 4},78 Z" fill="#343a40" stroke="${INK}" stroke-width="4"/>
  <rect x="${x + 10}" y="14" width="140" height="58" fill="#0b1d33"/>
  ${[0, 1, 2, 3, 4].map((i) => `<rect x="${x + 22 + i * 24}" y="${60 - [20, 30, 14, 36, 42][i]!}" width="14" height="${[20, 30, 14, 36, 42][i]}" fill="#3bc9db"/>`).join('')}
  <path d="M${x - 16},78 L${x + 176},78 L${x + 186},88 L${x - 26},88 Z" fill="#adb5bd" stroke="${INK}" stroke-width="4"/>`;

const mug = (x: number, label: string, color: string) => `
  <path d="M${x},34 L${x + 44},34 L${x + 40},84 L${x + 4},84 Z" fill="${color}" stroke="${INK}" stroke-width="4"/>
  <path d="M${x + 42},44 q20,4 14,22 q-4,10 -16,8" fill="none" stroke="${INK}" stroke-width="5"/>
  <text x="${x + 22}" y="66" text-anchor="middle" font-family="Bangers, Impact, sans-serif" font-size="14" fill="${INK}">${label}</text>`;

const FG: Partial<Record<Spot, () => string>> = {
  defense: () => deskTop('#9c6b43', '#7a4f30') + laptop(690) + mug(250, 'DATA', '#e7f5ff'),
  cocounsel: () => deskTop('#9c6b43', '#7a4f30') + laptop(90),
  prosecution: () => deskTop('#8d5f3b', '#6d4429') +
    `<rect x="650" y="46" width="140" height="34" fill="#fff" stroke="${INK}" stroke-width="4"/><rect x="660" y="30" width="140" height="18" fill="#f8f9fa" stroke="${INK}" stroke-width="4"/>` +
    mug(230, '#1 VP', '#ffd43b'),
  witness: () => `
    <path d="M330,80 L670,80 L700,240 L300,240 Z" fill="#7a4f30" stroke="${INK}" stroke-width="5"/>
    <rect x="310" y="66" width="380" height="20" fill="#9c6b43" stroke="${INK}" stroke-width="5"/>
    <circle cx="500" cy="150" r="34" fill="#1f8a8a" stroke="${INK}" stroke-width="5"/>
    <text x="500" y="164" text-anchor="middle" font-family="Bangers, Impact, sans-serif" font-size="40" fill="#fff">S</text>`,
  judge: () => `
    <rect x="-20" y="50" width="1040" height="26" fill="#a87447" stroke="${INK}" stroke-width="5"/>
    <rect x="-20" y="76" width="1040" height="170" fill="#7a4f30" stroke="${INK}" stroke-width="5"/>
    <rect x="410" y="96" width="180" height="50" fill="#f1e9da" stroke="${INK}" stroke-width="4"/>
    <text x="500" y="132" text-anchor="middle" font-family="Bangers, Impact, sans-serif" font-size="32" fill="${INK}">CEO</text>`,
};

export function backgroundSVG(spot: Spot): string {
  return `<svg viewBox="0 0 1000 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${BG[spot]()}</svg>`;
}

export function deskSVG(spot: Spot): string {
  const f = FG[spot];
  return f ? `<svg viewBox="0 0 1000 220" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${f()}</svg>` : '';
}

/**
 * Room sets. A case (`Case.set`) or a scene step can hold the trial somewhere other than the conference room.
 * The courtroom seats then use `bg/<set>_<seat>` art; a seat without its own picture shows the set's one
 * picture of the whole room, named here; and with neither, the conference room as usual.
 * A set has one desk for every seat: `desk/<set>_desk`, or the desk that goes with its whole-room picture.
 */
export const ROOM_WHOLE: Record<string, string> = { dataroom: 'dataroom', potluckr: 'bullpen', potluckr13: 'bullpen', party: 'party', lodge: 'lodge', manor: 'manor' };
/** The light in a room set: a pumpkin flicker for Halloween 2013, cold winter light at the lodge (snow falls on the dock only), candles at the manor. */
export const ROOM_MOOD: Record<string, string> = { potluckr13: 'halloween', lodge: 'winter', manor: 'candle' };
/** A room set that uses another set's desk: Potluckr at Halloween 2013 has the same desk as Potluckr in 2014. */
export const ROOM_DESK: Record<string, string> = { potluckr13: 'potluckr' };
/** The seats a room set replaces. Calls, Slack and the investigation rooms are never affected. */
export const ROOM_SEATS: Spot[] = ['judge', 'prosecution', 'witness', 'defense', 'overview'];

/** Spots where the portrait faces left (mirrored), so pointing aims across the room. */
export const MIRRORED: Spot[] = ['prosecution'];
/** Spots that show no portrait. */
export const EMPTY: Spot[] = ['overview', 'slack', 'dataroom'];
