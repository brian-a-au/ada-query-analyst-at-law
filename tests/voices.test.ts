import { beforeAll, describe, expect, it, vi } from 'vitest';
import { CASES } from '../src/data/cases';
import { spokenIn } from '../src/data/spoken';

/** Stands in for the whole of Web Audio: every property and every call gives it back, and as a number it is 0. */
const anything: unknown = new Proxy(function () {}, {
  get: (_, k) => (k === 'then' ? undefined : k === Symbol.toPrimitive ? () => 0 : k === 'decodeAudioData' ? async () => ({ duration: 1 }) : anything),
  apply: () => anything,
  construct: () => anything as object,
  set: () => true,
});

describe('voice clips in memory', () => {
  let audio: typeof import('../src/ui/audio');
  let arrive: (() => void)[] = [];
  beforeAll(async () => {
    vi.stubGlobal('window', { AudioContext: anything, setTimeout, clearTimeout });
    vi.stubGlobal('AudioContext', anything);
    vi.stubGlobal('fetch', () => new Promise((r) => arrive.push(() => r({ ok: true, arrayBuffer: async () => new ArrayBuffer(8) }))));
    audio = await import('../src/ui/audio');
    // Hundreds of clips are looked up on the way in, which is slow on a busy machine.
  }, 60_000);
  const land = async () => {
    for (const a of arrive.splice(0)) a();
    await new Promise((r) => setTimeout(r, 20));
  };
  const lines = (i: number) => spokenIn(CASES[i]!).map((l) => l.key);

  it('keeps only the clips of the case being played, however many were played before it', async () => {
    for (let i = 0; i < CASES.length; i++) {
      audio.caseVoices(lines(i));
      await land();
    }
    const held = audio.voicesHeld().map((k) => k.replace(/\.\d+$/, ''));
    expect(new Set(held)).toEqual(new Set(lines(CASES.length - 1)));
  });
  it('does not keep a clip that arrives after its case was left', async () => {
    audio.caseVoices(lines(0));
    audio.caseVoices(lines(1));
    await land();
    expect(new Set(audio.voicesHeld().map((k) => k.replace(/\.\d+$/, '')))).toEqual(new Set(lines(1)));
  });
  it('fetches a clip again when its case is played again', async () => {
    audio.caseVoices(lines(0));
    await land();
    expect(new Set(audio.voicesHeld().map((k) => k.replace(/\.\d+$/, '')))).toEqual(new Set(lines(0)));
  });
});
