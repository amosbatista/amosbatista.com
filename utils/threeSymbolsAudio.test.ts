import { expect, it } from 'vitest';
import { safetyRadius } from './spinableGeometry';
import { createRhythmDial, gateOpen, periods, voiceSettings } from './threeSymbolsAudio';

it.each(['circle', 'triangle', 'square'] as const)('maps the reachable edges of %s', type => {
  const r = safetyRadius(type);
  const at = (x: number, y: number) => voiceSettings({ type, position: { x, y }, rhythm: 0 }, { width: 600, height: 380 });
  expect(at(r, 380 - r)).toMatchObject({ frequency: 40, gain: 0 });
  expect(at(600 - r, r)).toMatchObject({ frequency: 10000, gain: 1 });
  expect(at(300, 190).frequency).toBeCloseTo(Math.sqrt(400000));
  expect(at(300, 190).gain).toBeCloseTo(0.25);
});

it('aligns all subdivisions at the second and gates for half the period', () => {
  for (const [i, pulses] of [1,2,4,8,16].entries()) {
    const period = periods[i];
    expect(period).toBe(32 / pulses);
    const open = Array.from({length: 32}, (_, t) => gateOpen(t, period));
    expect(open.filter(Boolean)).toHaveLength(16);
    expect(open.filter((v,i) => v && !open[i-1])).toHaveLength(pulses);
    expect(gateOpen(32, period)).toBe(true);
  }
  expect(periods[5]).toBe(0);
  expect(gateOpen(31, 0)).toBe(true);
});


it('responds to short turns, reversals, and fresh gestures at any level', () => {
  const dial = createRhythmDial();
  expect(dial.turn(0, 1)).toBe(0);
  expect(dial.turn(0, 2)).toBe(1);
  expect(dial.turn(1, 30)).toBe(3);
  expect(dial.turn(3, -3)).toBe(2);
  dial.reset();
  expect(dial.turn(2, -3)).toBe(1);
  expect(dial.turn(1, 90)).toBe(5);
  expect(dial.turn(5, -3)).toBe(4);
  expect(dial.turn(4, -90)).toBe(0);
  expect(dial.turn(0, 3)).toBe(1);
});
