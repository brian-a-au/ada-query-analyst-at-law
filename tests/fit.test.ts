import { describe, expect, it } from 'vitest';
import { fitFor } from '../src/ui/fit';

describe('sizes for big windows', () => {
  it('leaves phones and laptops alone', () => {
    for (const [w, h] of [[360, 640], [640, 360], [768, 1024], [1280, 720], [1280, 2000]] as const) expect(fitFor(w, h), `${w}×${h}`).toEqual({ ui: 1, menu: 1 });
  });
  it('grows with the window, by whichever side is tighter, up to a limit', () => {
    expect(fitFor(1920, 1080)).toEqual({ ui: 1.46, menu: 1.08 });
    expect(fitFor(2560, 1300).ui).toBeGreaterThan(fitFor(1920, 1080).ui);
    expect(fitFor(3840, 800).ui).toBeLessThan(1.1);
    expect(fitFor(20000, 20000)).toEqual({ ui: 2.4, menu: 2.4 });
  });
});
