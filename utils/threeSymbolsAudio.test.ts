import { expect, it } from 'vitest';
import { safetyRadius } from './spinableGeometry';
import { gateOpen, periodTicks, voiceSettings } from './threeSymbolsAudio';

it.each(['circle', 'triangle', 'square'] as const)('maps the reachable edges of %s', type => {
  const r = safetyRadius(type);
  const at = (x: number, y: number) => voiceSettings({ type, position: { x, y }, rotation: 0 }, { width: 600, height: 380 });
  expect(at(r, 380 - r)).toMatchObject({ frequency: 40, gain: 0 });
  expect(at(600 - r, r)).toMatchObject({ frequency: 10000, gain: 1 });
  expect(at(300, 190).frequency).toBeCloseTo(Math.sqrt(400000));
  expect(at(300, 190).gain).toBeCloseTo(0.25);
});

it('aligns all subdivisions at the second and gates for half the period', () => {
  for (const [angle, pulses] of [[0,1],[180,2],[270,4],[315,8],[337.5,16]]) {
    const period = periodTicks(angle);
    expect(period).toBe(32 / pulses);
    const open = Array.from({length: 32}, (_, t) => gateOpen(t, period));
    expect(open.filter(Boolean)).toHaveLength(16);
    expect(open.filter((v,i) => v && !open[i-1])).toHaveLength(pulses);
    expect(gateOpen(32, period)).toBe(true);
  }
  expect(periodTicks(359)).toBe(2);
  expect(periodTicks(360)).toBe(0);
  expect(gateOpen(31, 0)).toBe(true);
});

