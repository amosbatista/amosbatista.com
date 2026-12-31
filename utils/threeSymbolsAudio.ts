import type { SpinableBounds, SpinableProps } from '../interface/spinable';
import { fitSize, safetyRadius } from './spinableGeometry';

export const CLOCK_HZ = 32;
//export const waveforms = { triangle: 'sawtooth', circle: 'sine', square: 'square' } as const;
export const waveforms = { triangle: 'sawtooth', circle: 'sawtooth', square: 'sawtooth' } as const;
//export const waveforms = { triangle: 'fattriangle', circle: 'fatsine', square: 'fatsquare' } as const;

// Two ticks per shortest pulse, including its silent half. Zero means sustained.
export const periods = [32, 16, 8, 4, 2, 0] as const;

export function createRhythmDial() {
  let direction = 0;
  let travel = 0;
  let threshold = 3;
  return {
    reset() {
      direction = 0;
      travel = 0;
      threshold = 3;
    },
    turn(level: number, delta: number) {
      if (!delta) return level;
      // A reversal starts a new short step, even at the two end stops.
      if (direction !== Math.sign(delta)) this.reset();
      direction = Math.sign(delta);
      travel += delta;
      while (Math.abs(travel) + 1e-7 >= threshold) {
        level = Math.max(0, Math.min(periods.length - 1, level + direction));
        travel -= direction * threshold;
        threshold = 15;
        if (Math.abs(travel) < 1e-7) travel = 0;
      }
      return level;
    },
  };
}

export function gateOpen(tick: number, period: number) {
  return period === 0 || tick % period < period / 2;
}

export function voiceSettings(piece: Pick<SpinableProps, 'type' | 'position'> & { rhythm: number }, bounds: SpinableBounds) {
  const radius = safetyRadius(piece.type, fitSize(bounds));
  const normalize = (value: number, extent: number) =>
    Math.max(0, Math.min(1, (value - radius) / (extent - 2 * radius)));
  const valid = bounds.width > 2 * radius && bounds.height > 2 * radius;
  const x = valid ? normalize(piece.position.x, bounds.width) : 0;
  const y = valid && piece.position.y < bounds.height - radius
    ? normalize(piece.position.y, bounds.height) : 1;
  return { frequency: 40 * 250 ** x, gain: (1 - y) ** 2, period: periods[piece.rhythm] };
}

