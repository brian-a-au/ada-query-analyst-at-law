import type { Look, Pose } from '../engine/types';

/**
 * Original cel-shaded portraits drawn as SVG: bold ink outlines, flat color,
 * one shadow tone. Each character is a Look (colors + hair + outfit) and each
 * pose swaps the brows, eyes, mouth and arm.
 *
 * Coordinates: a 400×480 bust facing the viewer, face centered at (200, 190).
 * The desk in front hides everything below roughly y = 385.
 */

const INK = '#21162b';
const SW = 5; // main outline width

function shade(hex: string, amt: number): string {
  const n = parseInt(hex.slice(1), 16);
  const f = (c: number) => Math.max(0, Math.min(255, Math.round(amt < 0 ? c * (1 + amt) : c + (255 - c) * amt)));
  const r = f(n >> 16), g = f((n >> 8) & 255), b = f(n & 255);
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}

const line = (d: string, w = SW, color = INK) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const fill = (d: string, f: string, w = SW, extra = '') =>
  `<path d="${d}" fill="${f}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round"${extra}/>`;
/** Draw markup for the left side, then mirrored for the right. */
const mirror = (s: string) => `<g transform="matrix(-1 0 0 1 400 0)">${s}</g>`;

// ---------------------------------------------------------------- faces

type Brow = 'normal' | 'angry' | 'worried' | 'raised';
type Eye = 'normal' | 'shock' | 'smug' | 'happy';
type Mouth = 'neutral' | 'grimace' | 'shock' | 'smirk' | 'smile' | 'determined' | 'flat';

interface Face {
  browL: Brow;
  browR: Brow;
  eye: Eye;
  mouth: Mouth;
  /** Iris offset in world space (positive = viewer's right). */
  look?: [number, number];
  sweat?: boolean;
  blush?: boolean;
  arm?: 'point';
}

const FACES: Record<Pose, Face> = {
  normal: { browL: 'normal', browR: 'normal', eye: 'normal', mouth: 'neutral' },
  sweat: { browL: 'worried', browR: 'worried', eye: 'normal', mouth: 'grimace', look: [-4, 2], sweat: true },
  shock: { browL: 'raised', browR: 'raised', eye: 'shock', mouth: 'shock' },
  smug: { browL: 'raised', browR: 'normal', eye: 'smug', mouth: 'smirk', look: [5, 0] },
  happy: { browL: 'raised', browR: 'raised', eye: 'happy', mouth: 'smile', blush: true },
  think: { browL: 'raised', browR: 'worried', eye: 'normal', mouth: 'flat', look: [-6, -4] },
  point: { browL: 'angry', browR: 'angry', eye: 'normal', mouth: 'determined', arm: 'point' },
  // Robot-only poses; people fall back to something close.
  glitch: { browL: 'raised', browR: 'raised', eye: 'shock', mouth: 'shock' },
  sorry: { browL: 'worried', browR: 'worried', eye: 'normal', mouth: 'flat', look: [0, 4] },
  stitched: { browL: 'raised', browR: 'raised', eye: 'happy', mouth: 'smile' },
  // A lie breaking, drawn as a bigger shock until a character has its own picture for it.
  broken: { browL: 'worried', browR: 'worried', eye: 'shock', mouth: 'shock', sweat: true },
};

const BROWS: Record<Brow, string> = {
  normal: 'M150,166 Q170,155 192,161',
  angry: 'M150,157 Q172,160 194,171',
  worried: 'M150,166 Q172,161 192,152',
  raised: 'M150,154 Q170,141 192,149',
};

function eye(kind: Eye, eyeColor: string, dx: number, dy: number): string {
  const cx = 172 + dx, cy = 191 + dy;
  switch (kind) {
    case 'shock':
      return `<ellipse cx="172" cy="190" rx="17" ry="15" fill="#fff" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="172" cy="190" r="4.5" fill="${INK}"/>`;
    case 'happy':
      return line('M153,195 Q172,176 191,195', 6.5);
    case 'smug':
    case 'normal': {
      let s = `<path d="M152,191 Q170,174 192,186 Q187,201 170,202 Q158,201 152,191 Z" fill="#fff"/>
        <clipPath id="ec"><path d="M152,191 Q170,174 192,186 Q187,201 170,202 Q158,201 152,191 Z"/></clipPath>
        <g clip-path="url(#ec)">
          <circle cx="${cx}" cy="${cy}" r="10" fill="${eyeColor}" stroke="${INK}" stroke-width="2"/>
          <circle cx="${cx}" cy="${cy + 1}" r="4.8" fill="${INK}"/>
          <circle cx="${cx + 3.5}" cy="${cy - 4}" r="3" fill="#fff"/>
        </g>
        ${line('M148,190 Q168,169 195,184', 6.5)}`;
      if (kind === 'smug') {
        s += `<path d="M146,176 L198,176 L198,189 Q172,184 148,193 Z" fill="__SKIN__"/>${line('M149,192 Q172,183 196,187', 5.5)}`;
      }
      return s;
    }
  }
}

const MOUTHS: Record<Mouth, [closed: string, open: string]> = {
  neutral: [
    line('M189,241 Q200,245 211,241', 4),
    fill('M187,237 Q200,233 213,237 Q210,253 200,254 Q190,253 187,237 Z', '#8c2f39', 4) +
      `<path d="M193,249 Q200,245 207,249 Q200,253 193,249 Z" fill="#e56b6f"/>`,
  ],
  flat: [line('M190,243 L208,241', 4), fill('M190,239 Q200,237 208,239 Q206,249 199,249 Q192,249 190,239 Z', '#8c2f39', 4)],
  grimace: [
    line('M184,242 q4,-5 8,0 q4,5 8,0 q4,-5 8,0 q4,5 8,0', 4),
    fill('M184,235 L216,235 L213,250 L187,250 Z', '#fff', 4) + line('M185,242 L215,242', 2.5),
  ],
  shock: [
    fill('M200,236 Q207,236 207,245 Q207,254 200,254 Q193,254 193,245 Q193,236 200,236 Z', '#8c2f39', 4),
    fill('M200,232 Q211,232 211,246 Q211,262 200,262 Q189,262 189,246 Q189,232 200,232 Z', '#8c2f39', 4),
  ],
  smirk: [line('M187,243 Q204,246 215,233', 4), fill('M187,240 Q205,245 215,232 Q213,249 197,250 Q189,249 187,240 Z', '#8c2f39', 4)],
  smile: [
    line('M182,234 Q200,254 218,234', 4.5),
    fill('M182,233 Q200,237 218,233 Q214,258 200,258 Q186,258 182,233 Z', '#8c2f39', 4) +
      `<path d="M190,250 Q200,244 210,250 Q200,257 190,250 Z" fill="#e56b6f"/>`,
  ],
  determined: [
    line('M187,243 L213,240', 4.5),
    fill('M183,232 Q200,229 217,232 Q215,259 200,261 Q185,259 183,232 Z', '#8c2f39', 4) + `<path d="M186,234 L214,234 L213,240 L187,240 Z" fill="#fff"/>`,
  ],
};

// ---------------------------------------------------------------- hair

interface HairParts {
  back: string;
  front: string;
  extraBack?: string;
  extraFront?: string;
  shine: string;
}

function hair(l: Look): HairParts {
  const h = l.hair, dark = shade(h, -0.35), light = shade(h, 0.35);
  switch (l.hairStyle) {
    case 'bob':
      return {
        back: fill('M124,178 C114,96 160,58 204,58 C254,58 292,98 280,180 L286,272 Q258,282 246,254 L244,214 L156,214 L154,254 Q142,282 114,272 Z', h),
        front: fill('M132,186 C126,110 166,72 210,74 C254,76 278,112 270,186 C262,150 248,128 230,114 C224,138 208,154 182,158 C194,144 199,130 197,116 C178,142 156,162 132,186 Z', h),
        extraFront: line('M140,200 Q132,236 142,262', 7, dark),
        shine: line('M168,94 Q200,82 236,96', 5, light),
      };
    case 'quiff':
      return {
        back: fill('M136,182 C126,108 164,74 204,74 C250,74 278,110 268,182 Z', h),
        front: fill('M134,180 C124,110 148,56 212,42 C266,32 300,68 286,114 C278,98 264,88 248,90 C258,106 258,122 250,138 C236,118 212,110 188,114 C166,120 148,144 134,180 Z', h),
        shine: line('M190,58 Q232,44 266,62', 5, light),
      };
    case 'bun':
      return {
        extraBack: fill('M200,24 Q232,24 232,56 Q232,86 200,86 Q168,86 168,56 Q168,24 200,24 Z', h) +
          `<path d="M160,36 L244,74" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><path d="M160,36 L244,74" stroke="#f4c430" stroke-width="6" stroke-linecap="round"/>`,
        back: fill('M132,184 C122,104 162,68 202,68 C248,68 284,104 270,186 Z', h),
        front: fill('M132,182 C132,112 172,80 214,82 C250,84 270,112 270,160 C246,128 210,118 180,128 C160,138 144,156 132,182 Z', h),
        extraFront: line('M138,186 Q128,224 142,256', 8, h) + line('M138,186 Q128,224 142,256', 2.5, dark),
        shine: line('M178,90 Q206,82 236,94', 5, light),
      };
    case 'messy':
      return {
        back: fill('M130,186 C122,106 160,70 202,70 C248,70 282,106 272,186 Z', h),
        front: fill('M132,174 L126,122 L148,130 L150,94 L172,110 L182,74 L200,100 L216,70 L226,102 L248,84 L248,116 L272,108 L268,174 C254,138 228,124 200,124 C172,124 148,138 132,174 Z', h),
        shine: line('M172,112 Q196,100 222,106', 4.5, light),
      };
    case 'slick':
      return {
        back: fill('M134,184 C126,110 164,74 204,74 C250,74 278,110 268,184 Z', h),
        front: fill('M134,176 C130,106 168,76 210,76 C252,78 274,108 268,170 C260,130 238,108 206,104 C224,114 214,124 194,120 C168,116 146,136 134,176 Z', h),
        extraFront: line('M206,104 Q188,94 170,100', 4, dark),
        shine: line('M214,88 Q244,92 260,116', 5, light),
      };
  }
}

// ---------------------------------------------------------------- body

function torso(l: Look): { back: string; front: string } {
  const o = l.outfit, od = shade(o, -0.3), shirt = '#f6f4ee';
  const body = fill('M56,480 C62,372 102,322 160,306 L200,318 L240,306 C298,322 338,372 344,480 Z', o) +
    `<path d="M252,312 C304,330 334,374 340,480 L272,480 C276,420 266,360 252,312 Z" fill="${od}" opacity=".5"/>`;
  const lapels = (c: string) =>
    fill('M162,307 L200,392 L176,366 L150,334 Z', c, 4) + mirror(fill('M162,307 L200,392 L176,366 L150,334 Z', c, 4));
  switch (l.outfitStyle) {
    case 'blazer':
      return { back: '', front: body + fill('M168,306 L200,374 L232,306 L218,300 Q200,320 182,300 Z', shirt, 4) + lapels(od) };
    case 'suit':
      return {
        back: '',
        front: body + fill('M168,306 L200,384 L232,306 L218,300 Q200,320 182,300 Z', shirt, 4) +
          fill('M190,312 L210,312 L206,328 L194,328 Z', l.accent, 3.5) +
          fill('M194,328 L206,328 L213,384 L200,400 L187,384 Z', l.accent, 3.5) +
          line('M196,344 L208,336', 2, shade(l.accent, -0.3)) + line('M193,362 L209,352', 2, shade(l.accent, -0.3)) +
          lapels(od),
      };
    case 'cardigan':
      return {
        back: '',
        front: body + fill('M170,308 Q200,336 230,308 L220,480 L180,480 Z', shirt, 4) +
          `<circle cx="178" cy="356" r="4.5" fill="${l.accent}" stroke="${INK}" stroke-width="2"/><circle cx="181" cy="386" r="4.5" fill="${l.accent}" stroke="${INK}" stroke-width="2"/>`,
      };
    case 'hoodie':
      return {
        back: fill('M128,312 C134,262 266,262 272,312 C250,348 150,348 128,312 Z', od),
        front: body + fill('M150,310 C164,290 236,290 250,310 C234,330 166,330 150,310 Z', od, 4) +
          line('M186,322 L182,374', 3.5, '#eee') + line('M214,322 L218,374', 3.5, '#eee') +
          `<circle cx="182" cy="376" r="4" fill="#eee" stroke="${INK}" stroke-width="2"/><circle cx="218" cy="376" r="4" fill="#eee" stroke="${INK}" stroke-width="2"/>`,
      };
    case 'turtleneck':
      return {
        back: '',
        front: body + fill('M174,256 L226,256 L230,318 Q200,334 170,318 Z', o, 4) +
          line('M182,270 L182,316', 2, od) + line('M194,270 L194,322', 2, od) + line('M206,270 L206,322', 2, od) + line('M218,270 L218,316', 2, od),
      };
  }
}

function prop(l: Look): string {
  switch (l.prop) {
    case 'headphones':
      return line('M146,304 Q200,346 254,304', 11) + line('M146,304 Q200,346 254,304', 6, '#3a3a44') +
        fill('M128,282 L156,278 L160,318 L132,322 Z', '#2d2d36', 4) + fill('M244,278 L272,282 L268,322 L240,318 Z', '#2d2d36', 4) +
        `<rect x="135" y="290" width="16" height="5" rx="2" fill="${l.accent}"/><rect x="249" y="290" width="16" height="5" rx="2" fill="${l.accent}"/>`;
    case 'stressball':
      return fill('M300,316 Q332,316 332,346 Q332,376 300,376 Q268,376 268,346 Q268,316 300,316 Z', '#ffd43b', 4) +
        `<text x="300" y="344" text-anchor="middle" font-family="Bangers, Impact, sans-serif" font-size="14" fill="${INK}">SHIP</text>` +
        `<text x="300" y="360" text-anchor="middle" font-family="Bangers, Impact, sans-serif" font-size="14" fill="${INK}">IT</text>` +
        fill('M270,358 q8,-10 16,-2 q8,-10 16,-2 q8,-10 16,-2 q8,-6 12,6 L330,380 L270,380 Z', '__SKIN__', 4);
    case 'badge':
      return `<path d="M236,318 L246,356" stroke="${l.accent}" stroke-width="4"/>` +
        fill('M236,352 L262,352 L262,384 L236,384 Z', '#fff', 3) + `<rect x="240" y="358" width="18" height="6" fill="${l.accent}"/>` +
        line('M241,372 L257,372', 2) + line('M241,378 L253,378', 2);
    default:
      return '';
  }
}

function pointingArm(l: Look): string {
  const o = l.outfit;
  return (
    fill('M300,330 L398,272 L414,300 L318,366 Z', o) +
    `<path d="M306,340 L400,286" stroke="${shade(o, -0.3)}" stroke-width="10" opacity=".5"/>` +
    fill('M394,262 Q420,256 424,280 Q426,302 404,306 Q388,306 388,286 Z', '__SKIN__', 4.5) +
    `<path d="M414,270 L462,258" stroke="${INK}" stroke-width="17" stroke-linecap="round"/>` +
    `<path d="M414,270 L462,258" stroke="__SKIN__" stroke-width="9" stroke-linecap="round"/>` +
    line('M398,282 Q408,286 416,282', 3) + line('M396,292 Q406,296 414,292', 3)
  );
}

// ---------------------------------------------------------------- robot

/** A rubber duck. It has one expression. The poses differ by about two degrees. */
function duck(l: Look, pose: Pose): string {
  const ink = '#21162b';
  const tilt = pose === 'think' ? -4 : pose === 'shock' ? 3 : 0;
  const eye = pose === 'shock' ? 15 : 11;
  const drop = pose === 'sweat' ? `<path d="M286,150 q12,20 0,30 q-12,-10 0,-30 Z" fill="#74c0fc" stroke="${ink}" stroke-width="4"/>` : '';
  return `<g transform="rotate(${tilt} 200 380)">
    <ellipse cx="200" cy="350" rx="150" ry="96" fill="${l.skin}" stroke="${ink}" stroke-width="8"/>
    <path d="M300,300 q70,-30 60,40 q-30,24 -70,10 Z" fill="${l.skin}" stroke="${ink}" stroke-width="8" stroke-linejoin="round"/>
    <circle cx="186" cy="196" r="96" fill="${l.skin}" stroke="${ink}" stroke-width="8"/>
    <path d="M120,214 q-70,6 -72,34 q40,22 86,6 Z" fill="${l.accent}" stroke="${ink}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M60,244 q36,6 70,-4" fill="none" stroke="${ink}" stroke-width="5"/>
    <circle cx="170" cy="176" r="${eye}" fill="${ink}"/><circle cx="${170 - eye / 3}" cy="${176 - eye / 3}" r="${eye / 3}" fill="#fff"/>
    <path d="M214,120 q30,-40 60,-6" fill="none" stroke="${ink}" stroke-width="6" stroke-linecap="round"/>
    ${drop}
  </g>`;
}

function robot(l: Look, pose: Pose): string {
  const led = l.accent;
  const glow = `filter="url(#glow)"`;
  const faces: Record<Pose, [string, string]> = {
    normal: [`<rect x="160" y="160" width="20" height="30" rx="10" fill="${led}" ${glow}/><rect x="220" y="160" width="20" height="30" rx="10" fill="${led}" ${glow}/>`, 'M185,210 L215,210'],
    happy: [`<path d="M156,182 Q170,160 184,182 M216,182 Q230,160 244,182" stroke="${led}" stroke-width="7" fill="none" stroke-linecap="round" ${glow}/>`, 'M180,204 Q200,222 220,204'],
    shock: [`<circle cx="170" cy="174" r="15" fill="none" stroke="${led}" stroke-width="6" ${glow}/><circle cx="230" cy="174" r="15" fill="none" stroke="${led}" stroke-width="6" ${glow}/>`, 'M196,208 L204,208'],
    think: [`<circle cx="172" cy="178" r="6" fill="${led}" ${glow}/><circle cx="200" cy="178" r="6" fill="${led}" ${glow}/><circle cx="228" cy="178" r="6" fill="${led}" ${glow}/>`, 'M188,210 L206,206'],
    sweat: [`<path d="M158,166 L180,178 L158,190 M242,166 L220,178 L242,190" stroke="${led}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round" ${glow}/>`, 'M184,210 q4,-4 8,0 q4,4 8,0 q4,-4 8,0 q4,4 8,0'],
    smug: [`<path d="M158,178 L184,178 M216,178 L242,178" stroke="${led}" stroke-width="7" stroke-linecap="round" ${glow}/>`, 'M184,208 Q204,212 216,200'],
    point: [`<rect x="160" y="160" width="20" height="30" rx="10" fill="${led}" ${glow}/><rect x="220" y="160" width="20" height="30" rx="10" fill="${led}" ${glow}/>`, 'M185,210 L215,210'],
    glitch: [`<rect x="150" y="150" width="60" height="8" fill="${led}" ${glow}/><rect x="190" y="172" width="70" height="6" fill="${led}" ${glow}/><rect x="160" y="160" width="20" height="14" fill="${led}" ${glow}/><rect x="146" y="196" width="40" height="5" fill="${led}" ${glow}/>`, 'M176,212 L190,212 M204,212 L236,212'],
    sorry: [`<path d="M158,170 Q172,186 186,180 M214,180 Q228,186 242,170" stroke="${led}" stroke-width="7" fill="none" stroke-linecap="round" ${glow}/>`, 'M186,212 Q200,202 214,212'],
    stitched: [`<rect x="158" y="158" width="24" height="34" rx="12" fill="${led}" ${glow}/><rect x="218" y="158" width="24" height="34" rx="12" fill="${led}" ${glow}/>`, 'M182,204 Q200,218 218,204'],
    broken: [`<path d="M158,162 L182,186 M182,162 L158,186 M218,162 L242,186 M242,162 L218,186" stroke="${led}" stroke-width="7" stroke-linecap="round" ${glow}/>`, 'M182,212 L190,206 L198,212 L206,206 L214,212'],
  };
  const [eyes, mouth] = faces[pose];
  return `
    <defs><filter id="glow" filterUnits="userSpaceOnUse" x="0" y="0" width="400" height="480"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
    <g class="float">
      <ellipse cx="200" cy="420" rx="90" ry="14" fill="${led}" opacity=".25"/>
      ${line('M200,112 L200,78', 6)}
      <circle class="bulb" cx="200" cy="72" r="11" fill="${led}" stroke="${INK}" stroke-width="4" ${glow}/>
      ${fill('M168,262 Q168,244 200,244 Q232,244 232,262 L238,340 Q238,364 200,364 Q162,364 162,340 Z', l.outfit)}
      ${fill('M150,288 Q128,300 134,330', 'none', 9)}${fill('M250,288 Q272,300 266,330', 'none', 9)}
      ${fill('M112,138 Q112,104 150,104 L250,104 Q288,104 288,138 L288,214 Q288,252 250,252 L150,252 Q112,252 112,214 Z', l.skin)}
      ${fill('M100,160 L112,160 L112,200 L100,200 Z', l.outfit, 4)}${fill('M288,160 L300,160 L300,200 L288,200 Z', l.outfit, 4)}
      <rect x="130" y="122" width="140" height="112" rx="30" fill="#0b1d33" stroke="${INK}" stroke-width="4"/>
      <g class="eyes">${eyes}</g>
      <g class="m-closed"><path d="${mouth}" stroke="${led}" stroke-width="5" fill="none" stroke-linecap="round" ${glow}/></g>
      <g class="m-open"><rect x="186" y="200" width="28" height="16" rx="7" fill="${led}" ${glow}/></g>
      ${pose === 'sweat' ? fill('M280,96 Q290,114 284,122 Q274,126 271,116 Q272,106 280,96 Z', '#9bd4ff', 3) : ''}
    </g>`;
}

// ---------------------------------------------------------------- assemble

/** Returns a complete SVG for a character in a pose. */
export function portraitSVG(l: Look, pose: Pose): string {
  const style = 'overflow:visible';
  if (l.kind === 'duck') {
    return `<svg viewBox="0 0 400 480" class="portrait-svg" style="${style}" aria-hidden="true">${duck(l, pose)}</svg>`;
  }
  if (l.kind === 'robot') {
    return `<svg viewBox="0 0 400 480" class="portrait-svg" style="${style}" aria-hidden="true">${robot(l, pose)}</svg>`;
  }
  const f = FACES[pose];
  const skin = l.skin, skinD = shade(skin, -0.18);
  const hp = hair(l);
  const t = torso(l);
  const [lx, ly] = f.look ?? [0, 0];
  const brow = (b: Brow) => line(BROWS[b], 7, shade(l.hair, -0.45));
  const eyes = eye(f.eye, l.eyes, lx, ly) + mirror(eye(f.eye, l.eyes, -lx, ly).replace(/id="ec"/, 'id="ec2"').replace(/url\(#ec\)/, 'url(#ec2)'));
  const [mClosed, mOpen] = MOUTHS[f.mouth];

  const head =
    fill('M128,196 Q122,186 128,176 Q136,174 140,188 Z', skin, 4) + mirror(fill('M128,196 Q122,186 128,176 Q136,174 140,188 Z', skin, 4)) +
    fill('M140,150 C140,96 260,96 260,150 L258,206 C255,246 226,272 200,274 C174,272 145,246 142,206 Z', skin) +
    `<path d="M142,206 C145,246 174,272 200,274 C186,262 160,240 152,200 Z" fill="${skinD}" opacity=".55"/>`;

  const glasses = l.glasses
    ? `<g fill="none" stroke="${INK}" stroke-width="4"><rect x="146" y="172" width="52" height="38" rx="12" fill="rgba(255,255,255,.12)"/><rect x="202" y="172" width="52" height="38" rx="12" fill="rgba(255,255,255,.12)"/><path d="M198,186 Q200,182 202,186"/><path d="M146,184 L134,180"/><path d="M254,184 L266,180"/></g>
       <path d="M154,178 L166,190" stroke="#fff" stroke-width="3" opacity=".7"/><path d="M210,178 L222,190" stroke="#fff" stroke-width="3" opacity=".7"/>`
    : '';

  const svg = `<svg viewBox="0 0 400 480" class="portrait-svg" style="${style}" aria-hidden="true">
    ${hp.extraBack ?? ''}${hp.back}${t.back}
    ${fill('M178,250 L178,314 Q200,328 222,314 L222,250 Z', skin)}
    <path d="M178,262 Q200,292 222,262 L222,286 Q200,304 178,286 Z" fill="${skinD}" opacity=".7"/>
    ${t.front}${prop(l)}
    ${head}
    ${f.blush ? `<ellipse cx="160" cy="222" rx="15" ry="6" fill="#ff8fa3" opacity=".5"/><ellipse cx="240" cy="222" rx="15" ry="6" fill="#ff8fa3" opacity=".5"/>` : ''}
    <g class="eyes${f.eye === 'normal' || f.eye === 'smug' ? ' blinks' : ''}">${eyes}</g>
    ${brow(f.browL)}${mirror(brow(f.browR))}
    ${line('M202,206 Q196,216 199,223 L206,223', 3.5)}
    <g class="m-closed">${mClosed}</g><g class="m-open">${mOpen}</g>
    ${hp.front}${hp.extraFront ?? ''}${hp.shine}
    ${glasses}
    ${f.sweat ? `<g class="sweat">${fill('M268,128 Q280,150 274,160 Q262,166 258,154 Q259,142 268,128 Z', '#9bd4ff', 3.5)}${fill('M122,160 Q130,174 126,180 Q118,184 115,176 Q116,168 122,160 Z', '#9bd4ff', 3)}</g>` : ''}
    ${f.arm === 'point' ? pointingArm(l) : ''}
  </svg>`;
  return svg.replaceAll('__SKIN__', l.skin);
}
