import type { Character } from '../engine/types';

/** The recurring cast at Synergyly. Portraits are drawn from each `look` (see src/ui/portraits.ts). */
export const cast = {
  ada: {
    id: 'ada', name: 'Ada Query', title: 'Data Analyst (you)', color: '#22b8cf', spot: 'defense',
    look: { skin: '#f3c9a8', hair: '#2b2346', eyes: '#3a7bd5', outfit: '#1f8a8a', accent: '#ffd43b', hairStyle: 'bob', outfitStyle: 'blazer', glasses: true, prop: 'badge' },
  },
  skyler: {
    id: 'skyler', name: 'Skyler Vision', title: 'CEO, presiding', color: '#f9c74f', spot: 'judge',
    look: { skin: '#e9bf9b', hair: '#c9ced6', eyes: '#6b7280', outfit: '#1f1d24', accent: '#ffd43b', hairStyle: 'slick', outfitStyle: 'turtleneck', prop: 'stressball' },
  },
  brad: {
    id: 'brad', name: 'Brad Upward', title: 'VP of Growth', color: '#f94144', spot: 'prosecution',
    look: { skin: '#f0c09a', hair: '#f2c14e', eyes: '#4a90e2', outfit: '#26306a', accent: '#e03131', hairStyle: 'quiff', outfitStyle: 'suit' },
  },
  priya: {
    id: 'priya', name: 'Priya Backlog', title: 'Product Manager (accused)', color: '#74b816', spot: 'witness',
    look: { skin: '#b9825c', hair: '#1d1418', eyes: '#5a3a22', outfit: '#5c940d', accent: '#ffd43b', hairStyle: 'bun', outfitStyle: 'cardigan' },
  },
  // Series B Case 5: she has brought a podcast microphone. Nobody asked her to.
  priya_pod: {
    id: 'priya_pod', name: 'Priya Backlog', title: 'Product Manager (accused, with a microphone)', color: '#74b816', spot: 'witness', art: 'priya_pod', fallbackArt: 'priya',
    look: { skin: '#b9825c', hair: '#1d1418', eyes: '#5a3a22', outfit: '#5c940d', accent: '#212529', hairStyle: 'bun', outfitStyle: 'cardigan' },
  },
  sam: {
    id: 'sam', name: 'Sam Merge', title: 'Senior Engineer', color: '#9775fa', spot: 'witness',
    look: { skin: '#e7b48f', hair: '#6b4a2e', eyes: '#3c6e47', outfit: '#6741d9', accent: '#3bc9db', hairStyle: 'messy', outfitStyle: 'hoodie', prop: 'headphones' },
  },
  chip: {
    id: 'chip', name: 'Chip Closer', title: 'Sales Lead', color: '#f08c00', spot: 'witness',
    look: { skin: '#d9a37e', hair: '#2b2b2b', eyes: '#6b4226', outfit: '#3b5bdb', accent: '#fab005', hairStyle: 'slick', outfitStyle: 'suit' },
  },
  dana: {
    id: 'dana', name: 'Dana Kern', title: 'Product Designer', color: '#da77f2', spot: 'witness',
    look: { skin: '#f1c9a5', hair: '#b197fc', eyes: '#5c7cfa', outfit: '#f59f00', accent: '#7048e8', hairStyle: 'bob', outfitStyle: 'cardigan' },
  },
  hunter: {
    id: 'hunter', name: 'Hunter Legacy', title: 'Former data engineer (on a 2024 Loom)', color: '#94d82d', spot: 'witness',
    look: { skin: '#e8b48a', hair: '#8d5524', eyes: '#2f9e44', outfit: '#a61e4d', accent: '#94d82d', hairStyle: 'messy', outfitStyle: 'hoodie' },
  },
  sade: {
    id: 'sade', name: 'Sade Okonkwo', title: 'Head of Customer Success', color: '#e8590c', spot: 'witness',
    look: { skin: '#6b4226', hair: '#2a2424', eyes: '#3b2314', outfit: '#1c5fd4', accent: '#fab005', hairStyle: 'bun', outfitStyle: 'blazer', glasses: true },
  },
  mateo: {
    id: 'mateo', name: 'Mateo Quispe', title: 'UX Researcher', color: '#2f9e44', spot: 'witness',
    look: { skin: '#c68e63', hair: '#1a1a1a', eyes: '#4a2f1b', outfit: '#2b6e3f', accent: '#ffd43b', hairStyle: 'messy', outfitStyle: 'cardigan', glasses: true },
  },
  ingrid: {
    id: 'ingrid', name: 'Ingrid Halvorsen', title: 'Head of Marketing', color: '#e03131', spot: 'witness',
    look: { skin: '#f3d5c0', hair: '#d0d4da', eyes: '#4c6ef5', outfit: '#17171c', accent: '#e03131', hairStyle: 'slick', outfitStyle: 'turtleneck', glasses: true },
  },
  odalys: {
    id: 'odalys', name: 'Odalys Reyes', title: 'Controller, Finance', color: '#a61e4d', spot: 'witness',
    look: { skin: '#d2a07a', hair: '#231a1a', eyes: '#5a3a22', outfit: '#8a1c3a', accent: '#ced4da', hairStyle: 'bun', outfitStyle: 'blazer' },
  },
  tavi: {
    id: 'tavi', name: 'Tavi Leota', title: 'Intern', color: '#66a80f', spot: 'witness',
    look: { skin: '#a8703f', hair: '#16110f', eyes: '#3b2314', outfit: '#94d82d', accent: '#3bc9db', hairStyle: 'bun', outfitStyle: 'hoodie', prop: 'badge' },
  },
  elliot: {
    id: 'elliot', name: 'Elliot Tanaka-Hughes', title: 'Analytics Engineer', color: '#0c8599', spot: 'cocounsel',
    look: { skin: '#e9c4a0', hair: '#4a4a52', eyes: '#3b2314', outfit: '#7a5230', accent: '#e03131', hairStyle: 'messy', outfitStyle: 'blazer', glasses: true },
  },
  // The two youngest people at Synergyly. They get lines in a few cases and run New Game+ (see `plus.ts`).
  mika: {
    id: 'mika', name: 'Mika Rollout', title: 'Product Marketing Manager', color: '#e64980', spot: 'witness',
    look: { skin: '#d9a679', hair: '#2b2130', eyes: '#3b2314', outfit: '#ff8787', accent: '#ffd43b', hairStyle: 'bob', outfitStyle: 'blazer' },
  },
  remi: {
    id: 'remi', name: 'Remi Prior', title: 'Data Scientist', color: '#7950f2', spot: 'witness',
    look: { skin: '#8d5a3b', hair: '#1b1b1f', eyes: '#2b1d14', outfit: '#3b5bdb', accent: '#ffd43b', hairStyle: 'messy', outfitStyle: 'hoodie', glasses: true },
  },
  observer: {
    id: 'observer', name: 'Sterling Vance', title: 'Board Observer (only asks about AI)', color: '#495057', spot: 'zoom',
    look: { skin: '#5a3a26', hair: '#5a3a26', eyes: '#2b1d14', outfit: '#343a40', accent: '#ffffff', hairStyle: 'slick', outfitStyle: 'suit' },
  },
  // Brad's two company chore coats. Each has only the poses normal, happy, smug and sweat;
  // any other pose is shown as the coat's normal pose, so keep his coat lines to those four.
  // The navy sample with the corduroy collar (Series B Case 6 and the closing party in Case 0).
  brad_navy: {
    id: 'brad_navy', name: 'Brad Upward', title: 'VP of Growth (in the sample coat)', color: '#f94144', spot: 'cocounsel', art: 'brad_navy', fallbackArt: 'brad',
    look: { skin: '#f0c09a', hair: '#f2c14e', eyes: '#4a90e2', outfit: '#27365f', accent: '#e03131', hairStyle: 'quiff', outfitStyle: 'suit' },
  },
  // The limited drop, all French workwear blue (Series B Case 7).
  brad_coat: {
    id: 'brad_coat', name: 'Brad Upward', title: 'VP of Growth (in the chore coat)', color: '#f94144', spot: 'cocounsel', art: 'brad_coat', fallbackArt: 'brad',
    look: { skin: '#f0c09a', hair: '#f2c14e', eyes: '#4a90e2', outfit: '#2a5caa', accent: '#e03131', hairStyle: 'quiff', outfitStyle: 'suit' },
  },
  // ---- Case 0 (2014)
  hunter14: {
    id: 'hunter14', name: 'Hunter', title: 'The Data Guy, Potluckr (2014)', color: '#2f6b3f', spot: 'defense',
    look: { skin: '#f0c9a8', hair: '#6b4a2b', eyes: '#3b2314', outfit: '#3d6b4f', accent: '#f1f3f5', hairStyle: 'messy', outfitStyle: 'hoodie' },
  },
  skyler14: {
    id: 'skyler14', name: 'Skyler', title: 'Junior PM, Potluckr (2014)', color: '#7048e8', spot: 'cocounsel',
    look: { skin: '#f0d5c0', hair: '#2b2622', eyes: '#3b2314', outfit: '#495057', accent: '#ffd43b', hairStyle: 'messy', outfitStyle: 'hoodie' },
  },
  topher: {
    id: 'topher', oneWay: true, name: 'Topher Blaze', title: 'Founder and Chief Vision Officer, Potluckr', color: '#f76707', spot: 'prosecution',
    look: { skin: '#f0c9a8', hair: '#e8c170', eyes: '#2b6cb0', outfit: '#f76707', accent: '#ffffff', hairStyle: 'slick', outfitStyle: 'blazer' },
  },
  marge: {
    id: 'marge', name: 'Marguerite Okoro', title: 'Office Manager, Potluckr', color: '#0b7285', spot: 'judge',
    look: { skin: '#8d5a3b', hair: '#3a3a3f', eyes: '#2b1d14', outfit: '#0b7285', accent: '#ffd43b', hairStyle: 'bob', outfitStyle: 'cardigan', glasses: true },
  },
  // Team night, July 2013 (Pre-Seed Case -3): a murder mystery party. Costumes fall back to the wearer's art
  // until their own exists; Topher's falls back to the offsite vest, which holds no mallet.
  hunter_mm: {
    id: 'hunter_mm', name: 'Hunter', title: 'The Data Guy, Potluckr (as the Gardener)', color: '#2f6b3f', spot: 'defense', art: 'hunter_mm', fallbackArt: 'hunter14',
    look: { skin: '#f0c9a8', hair: '#6b4a2b', eyes: '#3b2314', outfit: '#5c940d', accent: '#e9d8a6', hairStyle: 'messy', outfitStyle: 'hoodie' },
  },
  skyler_mm: {
    id: 'skyler_mm', name: 'Skyler', title: 'Junior PM, Potluckr, week one (as the Butler)', color: '#7048e8', spot: 'cocounsel', art: 'skyler_mm', fallbackArt: 'skyler14',
    look: { skin: '#f0d5c0', hair: '#2b2622', eyes: '#3b2314', outfit: '#212529', accent: '#ffffff', hairStyle: 'messy', outfitStyle: 'suit' },
  },
  topher_mm: {
    id: 'topher_mm', oneWay: true, name: 'Topher Blaze', title: 'Founder, Potluckr (as the Inspector)', color: '#f76707', spot: 'prosecution', art: 'topher_mm', fallbackArt: 'topher_lodge',
    look: { skin: '#f0c9a8', hair: '#e8c170', eyes: '#2b6cb0', outfit: '#8c6d46', accent: '#f76707', hairStyle: 'slick', outfitStyle: 'blazer' },
  },
  marge_mm: {
    id: 'marge_mm', name: 'Marguerite Okoro', title: 'Office Manager, Potluckr (as the Cook)', color: '#0b7285', spot: 'judge', art: 'marge_mm', fallbackArt: 'marge',
    look: { skin: '#8d5a3b', hair: '#3a3a3f', eyes: '#2b1d14', outfit: '#f8f9fa', accent: '#0b7285', hairStyle: 'bob', outfitStyle: 'cardigan', glasses: true },
  },
  duck_mm: {
    id: 'duck_mm', name: 'The Duck', title: 'Rubber duck, in a tiny top hat. Cast as the parrot.', color: '#f08c00', spot: 'witness', art: 'duck_mm', fallbackArt: 'duck',
    look: { kind: 'duck', skin: '#ffd43b', hair: '#ffd43b', eyes: '#21162b', outfit: '#ffd43b', accent: '#212529', hairStyle: 'bob', outfitStyle: 'blazer' },
  },
  imogen: {
    id: 'imogen', name: 'Imogen Patch', title: 'Engineer, Potluckr (as the Heiress)', color: '#c2255c', spot: 'witness',
    look: { skin: '#e8b48a', hair: '#c0392b', eyes: '#2b6cb0', outfit: '#c2255c', accent: '#f8f9fa', hairStyle: 'bun', outfitStyle: 'hoodie', glasses: true },
  },
  percival: {
    id: 'percival', name: 'Percival Plot', title: 'Host, Murder & Mingle Co. (and Lord Ashgrove, deceased)', color: '#5f3dc4', spot: 'witness',
    look: { skin: '#f0d5c0', hair: '#adb5bd', eyes: '#3b2314', outfit: '#5f3dc4', accent: '#ffd43b', hairStyle: 'slick', outfitStyle: 'suit' },
  },
  // Halloween Week, 2013 (Pre-Seed Case -2). Costumes fall back to the wearer's art until their own exists.
  hunter13: {
    id: 'hunter13', name: 'Hunter', title: 'The Data Guy, Potluckr (dressed as a hashtag)', color: '#2f6b3f', spot: 'defense', art: 'hunter13', fallbackArt: 'hunter14',
    look: { skin: '#f0c9a8', hair: '#6b4a2b', eyes: '#3b2314', outfit: '#1c7ed6', accent: '#f1f3f5', hairStyle: 'messy', outfitStyle: 'hoodie' },
  },
  skyler13: {
    id: 'skyler13', name: 'Skyler', title: 'Junior PM, Potluckr (dressed as a fox)', color: '#7048e8', spot: 'cocounsel', art: 'skyler13', fallbackArt: 'skyler14',
    look: { skin: '#f0d5c0', hair: '#2b2622', eyes: '#3b2314', outfit: '#e8590c', accent: '#ffffff', hairStyle: 'messy', outfitStyle: 'hoodie' },
  },
  topher13: {
    id: 'topher13', name: 'Topher Blaze', title: 'Founder, Potluckr (dressed as the cloud)', color: '#f76707', spot: 'prosecution', art: 'topher13', fallbackArt: 'topher',
    look: { skin: '#f0c9a8', hair: '#e8c170', eyes: '#2b6cb0', outfit: '#f1f3f5', accent: '#74c0fc', hairStyle: 'slick', outfitStyle: 'blazer' },
  },
  marge13: {
    id: 'marge13', name: 'Marguerite Okoro', title: 'Office Manager, Potluckr (in a hat)', color: '#0b7285', spot: 'judge', art: 'marge13', fallbackArt: 'marge',
    look: { skin: '#8d5a3b', hair: '#3a3a3f', eyes: '#2b1d14', outfit: '#0b7285', accent: '#ffd43b', hairStyle: 'bob', outfitStyle: 'cardigan', glasses: true },
  },
  // The offsite, January 2014 (Pre-Seed Case -1): two months before the gong, so no mallet.
  topher_lodge: {
    id: 'topher_lodge', oneWay: true, name: 'Topher Blaze', title: 'Founder and Chief Vision Officer, Potluckr', color: '#f76707', spot: 'prosecution', art: 'topher_lodge', fallbackArt: 'topher',
    look: { skin: '#f0c9a8', hair: '#e8c170', eyes: '#2b6cb0', outfit: '#f76707', accent: '#1c3d6e', hairStyle: 'slick', outfitStyle: 'blazer' },
  },
  // The rest of the offsite, dressed for a frozen lake.
  hunter_lodge: {
    id: 'hunter_lodge', name: 'Hunter', title: 'The Data Guy, Potluckr (2014)', color: '#2f6b3f', spot: 'defense', art: 'hunter_lodge', fallbackArt: 'hunter14',
    look: { skin: '#f0c9a8', hair: '#6b4a2b', eyes: '#3b2314', outfit: '#2b5d3f', accent: '#adb5bd', hairStyle: 'messy', outfitStyle: 'hoodie' },
  },
  skyler_lodge: {
    id: 'skyler_lodge', name: 'Skyler', title: 'Junior PM, Potluckr (2014)', color: '#7048e8', spot: 'cocounsel', art: 'skyler_lodge', fallbackArt: 'skyler14',
    look: { skin: '#f0d5c0', hair: '#2b2622', eyes: '#3b2314', outfit: '#f1e6d0', accent: '#c92a2a', hairStyle: 'messy', outfitStyle: 'hoodie' },
  },
  marge_lodge: {
    id: 'marge_lodge', name: 'Marguerite Okoro', title: 'Office Manager, Potluckr', color: '#0b7285', spot: 'judge', art: 'marge_lodge', fallbackArt: 'marge',
    look: { skin: '#8d5a3b', hair: '#3a3a3f', eyes: '#2b1d14', outfit: '#6f2c5c', accent: '#ffd43b', hairStyle: 'bob', outfitStyle: 'cardigan', glasses: true },
  },
  duck13: {
    id: 'duck13', name: 'The Duck', title: 'Rubber duck, in a small pumpkin hat.', color: '#f08c00', spot: 'witness', art: 'duck13', fallbackArt: 'duck',
    look: { kind: 'duck', skin: '#ffd43b', hair: '#ffd43b', eyes: '#21162b', outfit: '#ffd43b', accent: '#f76707', hairStyle: 'bob', outfitStyle: 'blazer' },
  },
  investor: {
    id: 'investor', name: 'Sterling Vance (on speaker)', title: 'Angel investor, 2014 (only asks about Big Data)', color: '#868e96', spot: 'farmcall', art: 'caller',
    look: { skin: '#adb5bd', hair: '#495057', eyes: '#212529', outfit: '#343a40', accent: '#ffd43b', hairStyle: 'slick', outfitStyle: 'suit' },
  },
  duck: {
    id: 'duck', name: 'The Duck', title: 'Rubber duck. Debugging consultant since 2011.', color: '#f08c00', spot: 'witness',
    look: { kind: 'duck', skin: '#ffd43b', hair: '#ffd43b', eyes: '#21162b', outfit: '#ffd43b', accent: '#f76707', hairStyle: 'bob', outfitStyle: 'blazer' },
  },
  // ---- Series B
  bea: {
    id: 'bea', name: 'Bea Novak', title: 'Diligence Associate, Vance Capital', color: '#5f6b7a', spot: 'prosecution',
    look: { skin: '#f0d5c0', hair: '#14141c', eyes: '#6b7280', outfit: '#3d4250', accent: '#ffffff', hairStyle: 'bob', outfitStyle: 'suit' },
  },
  val: {
    id: 'val', name: 'Val Cruz', title: 'Enterprise Account Executive', color: '#ff6b5e', spot: 'witness',
    look: { skin: '#c98f66', hair: '#3b2416', eyes: '#3b2314', outfit: '#ff6b5e', accent: '#ffd43b', hairStyle: 'messy', outfitStyle: 'blazer', prop: 'headphones' },
  },
  lena: {
    id: 'lena', oneWay: true, name: 'Lena Marchetti', title: 'Chief Financial Officer', color: '#c69a5b', spot: 'witness',
    look: { skin: '#a8754f', hair: '#2a2326', eyes: '#3b2314', outfit: '#c69a5b', accent: '#f5efe0', hairStyle: 'messy', outfitStyle: 'blazer' },
  },
  omar: {
    id: 'omar', name: 'Omar Haddad', title: 'RevOps Lead', color: '#364fc7', spot: 'witness',
    look: { skin: '#d2a47c', hair: '#2b2622', eyes: '#3b2314', outfit: '#27355e', accent: '#a5d8ff', hairStyle: 'slick', outfitStyle: 'cardigan', prop: 'badge' },
  },
  yuki: {
    id: 'yuki', name: 'Yuki Tanabe', title: 'Finance Analyst', color: '#e0a526', spot: 'witness',
    look: { skin: '#f3d9c4', hair: '#efe2b8', eyes: '#2b1d14', outfit: '#e0a526', accent: '#ffffff', hairStyle: 'bob', outfitStyle: 'cardigan' },
  },
  kofi: {
    id: 'kofi', name: 'Kofi Mensah', title: 'BizOps Analyst', color: '#2f6b3f', spot: 'witness',
    look: { skin: '#6b4226', hair: '#17120f', eyes: '#2b1d14', outfit: '#f1f3f5', accent: '#2f6b3f', hairStyle: 'slick', outfitStyle: 'suit', glasses: true },
  },
  desmond: {
    id: 'desmond', name: 'Desmond Clarke', title: 'External Auditor', color: '#7a5c3a', spot: 'witness',
    look: { skin: '#6b4226', hair: '#b9bcc2', eyes: '#2b1d14', outfit: '#7a5c3a', accent: '#7a1f2b', hairStyle: 'slick', outfitStyle: 'suit', glasses: true },
  },
  pat: {
    id: 'pat', name: 'Patrick Smith', title: 'A customer', color: '#868e96', spot: 'witness',
    look: { skin: '#e2b48f', hair: '#6b4a2e', eyes: '#5a3a22', outfit: '#868e96', accent: '#ffd43b', hairStyle: 'messy', outfitStyle: 'turtleneck' },
  },
  pat_web: {
    id: 'pat_web', name: 'Web Visitor #8812', title: 'Anonymous website visitor', color: '#5c7cfa', spot: 'witness',
    look: { skin: '#e2b48f', hair: '#1c2a5e', eyes: '#111111', outfit: '#c9b18a', accent: '#ffd43b', hairStyle: 'slick', outfitStyle: 'blazer', glasses: true },
  },
  pat_app: {
    id: 'pat_app', name: 'App User a7f3', title: 'Mobile app user', color: '#f76707', spot: 'witness',
    look: { skin: '#e2b48f', hair: '#f76707', eyes: '#5a3a22', outfit: '#f76707', accent: '#ffffff', hairStyle: 'bob', outfitStyle: 'hoodie' },
  },
  pat_crm: {
    id: 'pat_crm', name: 'Contact: Pat S.', title: 'CRM contact', color: '#adb5bd', spot: 'witness',
    look: { skin: '#e2b48f', hair: '#6b4a2e', eyes: '#5a3a22', outfit: '#ced4da', accent: '#1971c2', hairStyle: 'slick', outfitStyle: 'blazer', prop: 'badge' },
  },
  caller: {
    id: 'caller', name: 'Caller: 555-0142', title: 'A voice on a speakerphone', color: '#212529', spot: 'witness',
    look: { kind: 'robot', skin: '#343a40', hair: '#000000', eyes: '#000000', outfit: '#495057', accent: '#51cf66', hairStyle: 'bob', outfitStyle: 'blazer' },
  },
  // Series C, 2028. Hunter is back in person as a consultant, clean-shaven for the first time since 2014.
  // No fallback: his other sprites would bring the beard back, so until this look has art he is drawn from `look`.
  hunter_consult: {
    id: 'hunter_consult', name: 'Hunter Legacy', title: 'Attribution consultant (in person)', color: '#94d82d', spot: 'witness',
    look: { skin: '#e8b48a', hair: '#8d5524', eyes: '#2f9e44', outfit: '#26306a', accent: '#f8f9fa', hairStyle: 'slick', outfitStyle: 'blazer' },
  },
  // New in Series C. Drawn from `look` until each has art. `poses` are the ones each will have art for (POSE_SETS in tools/art/config.mjs).
  wren: {
    id: 'wren', name: 'Wren Backfill', title: 'Data Engineer', color: '#ff922b', spot: 'witness', poses: ['happy', 'think', 'sweat', 'shock', 'smug'],
    look: { skin: '#c68e63', hair: '#1f1b24', eyes: '#4a3728', outfit: '#2f4858', accent: '#ffa94d', hairStyle: 'bun', outfitStyle: 'hoodie', prop: 'headphones' },
  },
  mei: {
    id: 'mei', name: 'Mei Zhou', title: 'Quant UX Researcher', color: '#9c36b5', spot: 'witness', poses: ['happy', 'think', 'sweat', 'shock', 'smug'],
    look: { skin: '#f1c9a5', hair: '#2a1a12', eyes: '#3b2f2f', outfit: '#9c36b5', accent: '#fff3bf', hairStyle: 'bob', outfitStyle: 'cardigan', prop: 'badge' },
  },
  theo: {
    id: 'theo', name: 'Theo Gradient', title: 'Machine Learning Engineer', color: '#12b886', spot: 'witness', poses: ['happy', 'think', 'sweat', 'shock'],
    look: { skin: '#8d5a3b', hair: '#141414', eyes: '#3b2314', outfit: '#12b886', accent: '#fcc419', hairStyle: 'messy', outfitStyle: 'hoodie', glasses: true, prop: 'stressball' },
  },
  astrid: {
    id: 'astrid', name: 'Astrid Schema', title: 'Data Architect', color: '#4dabf7', spot: 'witness', poses: ['happy', 'think', 'shock'],
    look: { skin: '#f2d3bd', hair: '#d8d2c4', eyes: '#3b6ea5', outfit: '#343a40', accent: '#4dabf7', hairStyle: 'slick', outfitStyle: 'turtleneck', glasses: true, prop: 'badge' },
  },
  rhoda: {
    id: 'rhoda', name: 'Rhoda Ross', title: 'Account Director, Halo Effect Media', color: '#1c7ed6', spot: 'witness', poses: ['happy', 'think', 'sweat', 'shock', 'smug'],
    look: { skin: '#b97a56', hair: '#3a2218', eyes: '#3b2314', outfit: '#1c7ed6', accent: '#ffd43b', hairStyle: 'bob', outfitStyle: 'blazer' },
  },
  // Case costumes of Series C. Each falls back to the wearer's usual art and keeps to the poses listed.
  // Series C Case 5: on call at 11 p.m., in a headlamp, with the pager on her hoodie pocket.
  wren_night: {
    id: 'wren_night', name: 'Wren Backfill', title: 'Data Engineer (on call)', color: '#ff922b', spot: 'witness', art: 'wren_night', fallbackArt: 'wren', poses: ['think', 'shock', 'sweat', 'happy'],
    look: { skin: '#c68e63', hair: '#1f1b24', eyes: '#4a3728', outfit: '#1f2f3a', accent: '#ffd43b', hairStyle: 'bun', outfitStyle: 'hoodie', prop: 'headphones' },
  },
  // Series C Cases 5 and 8: Elliot after hours on the data platform floor, in a light insulated hoodie instead of the cardigan.
  elliot_night: {
    id: 'elliot_night', name: 'Elliot Tanaka-Hughes', title: 'Analytics Engineer (after hours)', color: '#0c8599', spot: 'cocounsel', art: 'elliot_night', fallbackArt: 'elliot', poses: ['think', 'shock', 'sweat', 'smug', 'happy'],
    look: { skin: '#e9c4a0', hair: '#4a4a52', eyes: '#3b2314', outfit: '#0b5563', accent: '#e03131', hairStyle: 'messy', outfitStyle: 'hoodie', glasses: true },
  },
  // Series C Case 3: studio headphones and a podcast microphone on a boom arm.
  brad_pod: {
    id: 'brad_pod', oneWay: true, name: 'Brad Upward', title: 'VP of Growth & AI (podcasting)', color: '#f94144', spot: 'prosecution', art: 'brad_pod', fallbackArt: 'brad', poses: ['happy', 'smug', 'sweat'],
    look: { skin: '#f0c09a', hair: '#f2c14e', eyes: '#4a90e2', outfit: '#f1e9da', accent: '#e03131', hairStyle: 'quiff', outfitStyle: 'cardigan', prop: 'headphones' },
  },
  // Series C Case 4: party hat, carrying the sheet cake with 79% in icing.
  mika_cake: {
    id: 'mika_cake', name: 'Mika Rollout', title: 'Product Marketing Manager (with the cake)', color: '#e64980', spot: 'witness', art: 'mika_cake', fallbackArt: 'mika', poses: ['happy', 'shock', 'sweat'],
    look: { skin: '#d9a679', hair: '#2b2130', eyes: '#3b2314', outfit: '#ff8787', accent: '#ffd43b', hairStyle: 'bob', outfitStyle: 'blazer' },
  },
  // Halloween 2028 (Series C Case 7), fifteen years after Potluckr's Halloween Week. Four poses each.
  ingrid28: {
    id: 'ingrid28', name: 'Ingrid Halvorsen', title: 'Head of Marketing (as a mad scientist)', color: '#e03131', spot: 'witness', art: 'ingrid28', fallbackArt: 'ingrid', poses: ['happy', 'shock', 'sweat'],
    look: { skin: '#f3d5c0', hair: '#d0d4da', eyes: '#4c6ef5', outfit: '#f8f9fa', accent: '#e03131', hairStyle: 'messy', outfitStyle: 'blazer', glasses: true },
  },
  remi28: {
    id: 'remi28', name: 'Remi Prior', title: 'Data Scientist (as a bell curve)', color: '#7950f2', spot: 'witness', art: 'remi28', fallbackArt: 'remi', poses: ['happy', 'shock', 'sweat'],
    look: { skin: '#8d5a3b', hair: '#1b1b1f', eyes: '#2b1d14', outfit: '#748ffc', accent: '#ffd43b', hairStyle: 'messy', outfitStyle: 'hoodie', glasses: true },
  },
  brad28: {
    id: 'brad28', name: 'Brad Upward', title: 'VP of Growth & AI (as a hockey-stick chart)', color: '#f94144', spot: 'prosecution', art: 'brad28', fallbackArt: 'brad', poses: ['happy', 'shock', 'sweat'],
    look: { skin: '#f0c09a', hair: '#f2c14e', eyes: '#4a90e2', outfit: '#2f9e44', accent: '#ffffff', hairStyle: 'quiff', outfitStyle: 'hoodie' },
  },
  skyler28: {
    id: 'skyler28', name: 'Skyler Vision', title: 'CEO, presiding (in the 2013 fox onesie)', color: '#f9c74f', spot: 'judge', art: 'skyler28', fallbackArt: 'skyler', poses: ['happy', 'shock', 'sweat'],
    look: { skin: '#e9bf9b', hair: '#dee2e6', eyes: '#6b7280', outfit: '#e8590c', accent: '#ffffff', hairStyle: 'slick', outfitStyle: 'hoodie', glasses: true },
  },
  elliot28: {
    id: 'elliot28', name: 'Elliot Tanaka-Hughes', title: 'Analytics Engineer (as a red pen)', color: '#0c8599', spot: 'cocounsel', art: 'elliot28', fallbackArt: 'elliot', poses: ['happy', 'shock', 'sweat'],
    look: { skin: '#e9c4a0', hair: '#4a4a52', eyes: '#3b2314', outfit: '#e03131', accent: '#f8f9fa', hairStyle: 'messy', outfitStyle: 'turtleneck', glasses: true },
  },
  hunter28: {
    id: 'hunter28', name: 'Hunter Legacy', title: 'Attribution consultant (as an alpaca)', color: '#94d82d', spot: 'witness', art: 'hunter28', fallbackArt: 'hunter_consult', poses: ['happy', 'shock', 'sweat'],
    look: { skin: '#e8b48a', hair: '#f1e9da', eyes: '#2f9e44', outfit: '#f1e9da', accent: '#c9a26b', hairStyle: 'messy', outfitStyle: 'hoodie' },
  },
  mateo28: {
    id: 'mateo28', name: 'Mateo Quispe', title: 'UX Researcher (as a giant sticky note)', color: '#2f9e44', spot: 'witness', art: 'mateo28', fallbackArt: 'mateo', poses: ['happy'],
    look: { skin: '#c68e63', hair: '#1a1a1a', eyes: '#4a2f1b', outfit: '#ffd43b', accent: '#21162b', hairStyle: 'messy', outfitStyle: 'cardigan', glasses: true },
  },
  // The Series C finale, December 2028. Hunch's own attribution model: Hunch with a tiny tie and a ™ badge.
  hunch_attr: {
    id: 'hunch_attr', oneWay: true, name: 'Hunch Attribution™', title: 'Attribution model (credits itself)', color: '#fab005', spot: 'prosecution', art: 'hunch_attr', fallbackArt: 'hunch', poses: ['smug', 'happy', 'shock'],
    look: { kind: 'robot', skin: '#e9ecef', hair: '#000000', eyes: '#000000', outfit: '#ced4da', accent: '#fab005', hairStyle: 'bob', outfitStyle: 'blazer' },
  },
  // The holiday party that ends Series C: sweaters, seen in the ending scene only, so normal and happy are all they have.
  ada_holiday: {
    id: 'ada_holiday', name: 'Ada Query', title: 'Data Analyst (bar chart sweater)', color: '#22b8cf', spot: 'defense', art: 'ada_holiday', fallbackArt: 'ada', poses: ['happy'],
    look: { skin: '#f3c9a8', hair: '#2b2346', eyes: '#3a7bd5', outfit: '#c92a2a', accent: '#f8f9fa', hairStyle: 'bob', outfitStyle: 'cardigan', glasses: true },
  },
  skyler_holiday: {
    id: 'skyler_holiday', name: 'Skyler Vision', title: 'CEO (plain sweater, too big)', color: '#f9c74f', spot: 'judge', art: 'skyler_holiday', fallbackArt: 'skyler', poses: ['happy'],
    look: { skin: '#e9bf9b', hair: '#dee2e6', eyes: '#6b7280', outfit: '#2b8a3e', accent: '#2b8a3e', hairStyle: 'slick', outfitStyle: 'cardigan', glasses: true },
  },
  elliot_holiday: {
    id: 'elliot_holiday', name: 'Elliot Tanaka-Hughes', title: 'Analytics Engineer (red pen sweater)', color: '#0c8599', spot: 'cocounsel', art: 'elliot_holiday', fallbackArt: 'elliot', poses: ['happy'],
    look: { skin: '#e9c4a0', hair: '#4a4a52', eyes: '#3b2314', outfit: '#f8f9fa', accent: '#e03131', hairStyle: 'messy', outfitStyle: 'cardigan', glasses: true },
  },
  brad_holiday: {
    id: 'brad_holiday', name: 'Brad Upward', title: 'VP of Growth & AI (spike sweater)', color: '#f94144', spot: 'prosecution', art: 'brad_holiday', fallbackArt: 'brad', poses: ['happy'],
    look: { skin: '#f0c09a', hair: '#f2c14e', eyes: '#4a90e2', outfit: '#1c7ed6', accent: '#ffd43b', hairStyle: 'quiff', outfitStyle: 'cardigan' },
  },
  hunter_holiday: {
    id: 'hunter_holiday', name: 'Hunter Legacy', title: 'Attribution consultant, last day (alpaca sweater)', color: '#94d82d', spot: 'witness', art: 'hunter_holiday', fallbackArt: 'hunter_consult', poses: ['happy'],
    look: { skin: '#e8b48a', hair: '#8d5524', eyes: '#2f9e44', outfit: '#2b8a3e', accent: '#f1e9da', hairStyle: 'slick', outfitStyle: 'cardigan' },
  },
  wren_holiday: {
    id: 'wren_holiday', name: 'Wren Backfill', title: 'Data Engineer ("line 212" sweater)', color: '#ff922b', spot: 'witness', art: 'wren_holiday', fallbackArt: 'wren', poses: ['happy'],
    look: { skin: '#c68e63', hair: '#1f1b24', eyes: '#4a3728', outfit: '#c92a2a', accent: '#ffd43b', hairStyle: 'bun', outfitStyle: 'cardigan' },
  },
  theo_holiday: {
    id: 'theo_holiday', name: 'Theo Gradient', title: 'Machine Learning Engineer (loss curve sweater)', color: '#12b886', spot: 'witness', art: 'theo_holiday', fallbackArt: 'theo', poses: ['happy'],
    look: { skin: '#8d5a3b', hair: '#141414', eyes: '#3b2314', outfit: '#1c7ed6', accent: '#f8f9fa', hairStyle: 'messy', outfitStyle: 'cardigan', glasses: true },
  },
  mei_holiday: {
    id: 'mei_holiday', name: 'Mei Zhou', title: 'Quant UX Researcher ("5/5" sweater)', color: '#9c36b5', spot: 'witness', art: 'mei_holiday', fallbackArt: 'mei', poses: ['happy'],
    look: { skin: '#f1c9a5', hair: '#2a1a12', eyes: '#3b2f2f', outfit: '#2b8a3e', accent: '#fff3bf', hairStyle: 'bob', outfitStyle: 'cardigan' },
  },
  // The Series C wardrobe: the five regulars with the most lines get a 2028 look. Series C cases reach them
  // through `cCast`, so a script still says `who: 'ada'`. Each falls back to the wearer's art until its own exists.
  ada_c: {
    id: 'ada_c', name: 'Ada Query', title: 'Data Analyst (you)', color: '#22b8cf', spot: 'defense', art: 'ada_c', fallbackArt: 'ada',
    look: { skin: '#f3c9a8', hair: '#2b2346', eyes: '#3a7bd5', outfit: '#3d5a80', accent: '#ffd43b', hairStyle: 'bob', outfitStyle: 'hoodie', glasses: true, prop: 'badge' },
  },
  skyler_c: {
    id: 'skyler_c', name: 'Skyler Vision', title: 'CEO, presiding', color: '#f9c74f', spot: 'judge', art: 'skyler_c', fallbackArt: 'skyler',
    look: { skin: '#e9bf9b', hair: '#dee2e6', eyes: '#6b7280', outfit: '#1f1d24', accent: '#ffd43b', hairStyle: 'slick', outfitStyle: 'turtleneck', glasses: true, prop: 'stressball' },
  },
  elliot_c: {
    id: 'elliot_c', name: 'Elliot Tanaka-Hughes', title: 'Analytics Engineer', color: '#0c8599', spot: 'cocounsel', art: 'elliot_c', fallbackArt: 'elliot',
    look: { skin: '#e9c4a0', hair: '#4a4a52', eyes: '#3b2314', outfit: '#7a5230', accent: '#e03131', hairStyle: 'messy', outfitStyle: 'cardigan', glasses: true },
  },
  brad_c: {
    id: 'brad_c', name: 'Brad Upward', title: 'VP of Growth & AI', color: '#f94144', spot: 'prosecution', art: 'brad_c', fallbackArt: 'brad',
    look: { skin: '#f0c09a', hair: '#f2c14e', eyes: '#4a90e2', outfit: '#f1e9da', accent: '#e03131', hairStyle: 'quiff', outfitStyle: 'cardigan' },
  },
  ingrid_c: {
    id: 'ingrid_c', oneWay: true, name: 'Ingrid Halvorsen', title: 'Head of Marketing', color: '#e03131', spot: 'witness', art: 'ingrid_c', fallbackArt: 'ingrid',
    look: { skin: '#f3d5c0', hair: '#d0d4da', eyes: '#4c6ef5', outfit: '#17171c', accent: '#e03131', hairStyle: 'slick', outfitStyle: 'blazer', glasses: true },
  },
  hunch_slack: {
    id: 'hunch_slack', name: 'Hunch (Slack)', title: 'Answers in Slack', color: '#9c36b5', spot: 'witness', art: 'hunch', filter: 'hue-rotate(95deg)',
    look: { kind: 'robot', skin: '#e9ecef', hair: '#000000', eyes: '#000000', outfit: '#ced4da', accent: '#da77f2', hairStyle: 'bob', outfitStyle: 'blazer' },
  },
  hunch_app: {
    id: 'hunch_app', name: 'Hunch (App)', title: 'Answers in the app', color: '#e8590c', spot: 'witness', art: 'hunch', filter: 'hue-rotate(200deg)',
    look: { kind: 'robot', skin: '#e9ecef', hair: '#000000', eyes: '#000000', outfit: '#ced4da', accent: '#ffa94d', hairStyle: 'bob', outfitStyle: 'blazer' },
  },
  hunch_email: {
    id: 'hunch_email', name: 'Hunch (Email)', title: 'Answers by email', color: '#2f9e44', spot: 'witness', art: 'hunch', filter: 'hue-rotate(-60deg)',
    look: { kind: 'robot', skin: '#e9ecef', hair: '#000000', eyes: '#000000', outfit: '#ced4da', accent: '#69db7c', hairStyle: 'bob', outfitStyle: 'blazer' },
  },
  hunch_dash: {
    id: 'hunch_dash', name: 'Hunch (Dashboard)', title: 'Answers in the dashboard', color: '#e03131', spot: 'witness', art: 'hunch', filter: 'hue-rotate(150deg) saturate(1.3)',
    look: { kind: 'robot', skin: '#e9ecef', hair: '#000000', eyes: '#000000', outfit: '#ced4da', accent: '#ff8787', hairStyle: 'bob', outfitStyle: 'blazer' },
  },
  hunch: {
    id: 'hunch', name: 'Hunch', title: 'Internal AI assistant', color: '#3bc9db', spot: 'cocounsel',
    look: { kind: 'robot', skin: '#e9ecef', hair: '#000000', eyes: '#000000', outfit: '#ced4da', accent: '#3bc9db', hairStyle: 'bob', outfitStyle: 'blazer' },
  },
  // Series D, 2029. Evie, and the agents. The agents that testify have four poses, the ones passing through have two,
  // and Novak-7 has one: it is a laptop with its lid open.
  evie: {
    id: 'evie', name: 'Evie Rubric', title: 'Evals Lead', color: '#d9480f', spot: 'cocounsel', poses: ['happy', 'think', 'smug'],
    look: { skin: '#a86b45', hair: '#241a17', eyes: '#3b2314', outfit: '#6a1f33', accent: '#e03131', hairStyle: 'bun', outfitStyle: 'cardigan' },
  },
  hunch_2: {
    id: 'hunch_2', oneWay: true, name: 'Hunch 2.0', title: 'AI Platform (formerly Analyst)', color: '#15aabf', spot: 'prosecution', poses: ['happy', 'shock', 'sweat'],
    look: { kind: 'robot', skin: '#e9ecef', hair: '#000000', eyes: '#000000', outfit: '#ced4da', accent: '#15aabf', hairStyle: 'bob', outfitStyle: 'blazer' },
  },
  dispo: {
    id: 'dispo', name: 'Dispo', title: 'Agent, disposable reports', color: '#4c6ef5', spot: 'witness', poses: ['happy', 'shock', 'sweat'],
    look: { kind: 'robot', skin: '#e9ecef', hair: '#000000', eyes: '#000000', outfit: '#4c6ef5', accent: '#ff8787', hairStyle: 'bob', outfitStyle: 'blazer' },
  },
  aplus: {
    id: 'aplus', name: 'A-Plus', title: 'Agent, checks the other agents', color: '#fab005', spot: 'witness', poses: ['happy', 'shock', 'sweat'],
    look: { kind: 'robot', skin: '#e9ecef', hair: '#000000', eyes: '#000000', outfit: '#e03131', accent: '#ffd43b', hairStyle: 'bob', outfitStyle: 'blazer' },
  },
  hunchlet: {
    id: 'hunchlet', name: 'The Hunchlets', title: 'Hunch 2.0 Lite (600 of them)', color: '#3bc9db', spot: 'witness', poses: ['happy', 'shock', 'sweat'],
    look: { kind: 'robot', skin: '#e9ecef', hair: '#000000', eyes: '#000000', outfit: '#a5d8ff', accent: '#15aabf', hairStyle: 'bob', outfitStyle: 'blazer' },
  },
  sudo: {
    id: 'sudo', name: 'Sudo', title: 'Agent, acts on your behalf', color: '#868e96', spot: 'witness', poses: ['happy', 'shock', 'sweat'],
    look: { kind: 'robot', skin: '#e9ecef', hair: '#000000', eyes: '#000000', outfit: '#343a40', accent: '#d0ebff', hairStyle: 'bob', outfitStyle: 'blazer' },
  },
  max: {
    id: 'max', name: 'Max', title: 'Growth agent', color: '#f76707', spot: 'witness', poses: ['happy', 'shock', 'sweat'],
    look: { kind: 'robot', skin: '#e9ecef', hair: '#000000', eyes: '#000000', outfit: '#f76707', accent: '#94d82d', hairStyle: 'bob', outfitStyle: 'blazer' },
  },
  echo: {
    id: 'echo', name: 'Echo', title: 'Writing agent', color: '#9775fa', spot: 'witness', poses: ['happy', 'shock', 'sweat'],
    look: { kind: 'robot', skin: '#e9ecef', hair: '#000000', eyes: '#000000', outfit: '#d0bfff', accent: '#b197fc', hairStyle: 'bob', outfitStyle: 'blazer' },
  },
  novak7: {
    id: 'novak7', name: 'Novak-7', title: 'Diligence agent, Vance Capital', color: '#5f6b7a', spot: 'prosecution', poses: [],
    look: { kind: 'robot', skin: '#e9ecef', hair: '#000000', eyes: '#000000', outfit: '#3f4a56', accent: '#ffa94d', hairStyle: 'bob', outfitStyle: 'blazer' },
  },
  dewey: {
    id: 'dewey', name: 'Dewey', title: 'Agent, files what the team knows', color: '#5c940d', spot: 'witness', poses: ['happy'],
    look: { kind: 'robot', skin: '#e9ecef', hair: '#000000', eyes: '#000000', outfit: '#5c7c3a', accent: '#8ce99a', hairStyle: 'bob', outfitStyle: 'blazer' },
  },
  wobble: {
    id: 'wobble', name: 'Wobble', title: 'Agent, shakes every finding', color: '#74b816', spot: 'witness', poses: ['happy'],
    look: { kind: 'robot', skin: '#e9ecef', hair: '#000000', eyes: '#000000', outfit: '#ffd43b', accent: '#1c7ed6', hairStyle: 'bob', outfitStyle: 'blazer' },
  },
  rewind: {
    id: 'rewind', name: 'Rewind', title: 'Agent, shows tables as they were', color: '#20c997', spot: 'witness', poses: ['happy'],
    look: { kind: 'robot', skin: '#e9ecef', hair: '#000000', eyes: '#000000', outfit: '#3a8f8f', accent: '#ffc078', hairStyle: 'bob', outfitStyle: 'blazer' },
  },
  tracey: {
    id: 'tracey', name: 'Tracey', title: 'Agent, reads everybody\'s logs', color: '#f06595', spot: 'witness', poses: ['happy'],
    look: { kind: 'robot', skin: '#e9ecef', hair: '#000000', eyes: '#000000', outfit: '#e8594f', accent: '#3bc9db', hairStyle: 'bob', outfitStyle: 'blazer' },
  },
  clarity: {
    id: 'clarity', name: 'Clarity', title: 'Agent, asks what you mean', color: '#4dabf7', spot: 'cocounsel', poses: ['happy'],
    look: { kind: 'robot', skin: '#e9ecef', hair: '#000000', eyes: '#000000', outfit: '#c3e6db', accent: '#38d9a9', hairStyle: 'bob', outfitStyle: 'blazer' },
  },
  penny: {
    id: 'penny', name: 'Penny', title: 'Finance agent', color: '#2f9e44', spot: 'prosecution', poses: ['happy'],
    look: { kind: 'robot', skin: '#e9ecef', hair: '#000000', eyes: '#000000', outfit: '#c97b4a', accent: '#2f9e44', hairStyle: 'bob', outfitStyle: 'blazer' },
  },
} satisfies Record<string, Character>;

/** From Series AI on, Brad has added two characters to his title. Nothing else about Brad has changed. */
export const aiCast: Record<string, Character> = {
  ...cast,
  brad: { ...cast.brad!, title: 'VP of Growth & AI' },
  brad_coat: { ...cast.brad_coat!, title: 'VP of Growth & AI (in the chore coat)' },
  brad_navy: { ...cast.brad_navy!, title: 'VP of Growth & AI (in the sample coat)' },
};

/**
 * The cast from Series C on (2028): the five regulars with the most lines wear the season's wardrobe. The
 * script still names them `ada`, `skyler`, `elliot`, `brad` and `ingrid`; the character under that name is
 * the 2028 look, which falls back to the usual art until its own exists. Hunter is `hunter_consult`.
 */
export const cCast: Record<string, Character> = {
  ...aiCast,
  ada: cast.ada_c,
  skyler: cast.skyler_c,
  elliot: cast.elliot_c,
  brad: cast.brad_c,
  ingrid: cast.ingrid_c,
};

/** The cast of Series D (2029): the 2028 wardrobe, Evie, and the agents. */
export const dCast: Record<string, Character> = { ...cCast };
