/**
 * The front of a desk, closed down to the bottom of its picture. On a phone the whole height of the desk is on
 * screen, so anything see-through under the table top shows the lower half of whoever sits behind it.
 *
 * `stretch`: the front goes on down to the bottom, from row `from`, column by column (between the columns `x`).
 * `tile`: a pattern that repeats goes on behind whatever stands in front of it: `rows` is one repeat of it, `under` is
 * the row from which it lies in the shadow of the bench.
 * Rows and columns are those of the packed picture, 1680 wide.
 */
export const FRONTS = {
  party_desk: { stretch: { from: 235 } },
  analyst: { stretch: { from: 300, x: [118, 1562] } },
  potluckr_desk: { stretch: { from: 455 } },
  agentfloor_witness: { stretch: { from: 318 } },
  lodge_desk: { tile: { rows: [122, 154], until: 184, under: 253, x: [252, 1428] } },
};

/** `data` is raw RGBA. It is changed in place. */
export function closeFront(name, data, w, h) {
  const f = FRONTS[name];
  if (!f) return data;
  const src = Buffer.from(data);
  const at = (x, y) => (y * w + x) * 4;
  if (f.stretch) {
    const { from, x: [x0, x1] = [0, w - 1] } = f.stretch;
    for (let x = x0; x <= x1; x++) {
      if (src[at(x, from) + 3] < 250) continue; // beside the desk
      let end = from;
      while (end < h && src[at(x, end) + 3] >= 250) end++;
      if (end >= h - 1) continue;
      // The dark line along the old bottom edge is left out: the front now runs off the picture.
      const room = Math.max(4, end - from - 9);
      for (let y = from; y < h; y++) {
        const at0 = from + ((y - from) * room) / (h - from);
        const a = Math.floor(at0), t = at0 - a;
        for (let c = 0; c < 4; c++) data[at(x, y) + c] = Math.round(src[at(x, a) + c] * (1 - t) + src[at(x, Math.min(a + 1, h - 1)) + c] * t);
      }
    }
  }
  if (f.tile) {
    const { rows: [r0, r1], until, under, x: [x0, x1] } = f.tile;
    for (let x = x0; x <= x1; x++) {
      for (let y = r1; y < h; y++) {
        const from = at(x, r0 + ((y - r1) % (r1 - r0)));
        const a = y < until ? 0 : src[at(x, y) + 3] / 255; // what stands in front of the cloth
        const shade = y < until ? 1 : y < under ? 0.8 : 0.62;
        for (let c = 0; c < 3; c++) data[at(x, y) + c] = Math.round(src[at(x, y) + c] * a + src[from + c] * shade * (1 - a));
        data[at(x, y) + 3] = 255;
      }
    }
  }
  return data;
}
