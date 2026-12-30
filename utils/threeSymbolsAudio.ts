import type { SpinableBounds, SpinableProps } from '../interface/spinable';
import { fitSize, safetyRadius } from './spinableGeometry';

export const CLOCK_HZ = 32;
//export const waveforms = { triangle: 'sawtooth', circle: 'sine', square: 'square' } as const;
export const waveforms = { triangle: 'sawtooth', circle: 'sawtooth', square: 'sawtooth' } as const;
//export const waveforms = { triangle: 'fattriangle', circle: 'fatsine', square: 'fatsquare' } as const;

// Two ticks per shortest pulse, including its silent half. Zero means sustained.
export function periodTicks(degrees: number) {
  if (degrees >= 360) return 0;
  if (degrees >= 337.5) return 2;
  if (degrees >= 315) return 4;
  if (degrees >= 270) return 8;
  if (degrees >= 180) return 16;
  return 32;
}

export function gateOpen(tick: number, period: number) {
  return period === 0 || tick % period < period / 2;
}

export function voiceSettings(piece: Pick<SpinableProps, 'type' | 'position' | 'rotation'>, bounds: SpinableBounds) {
  const radius = safetyRadius(piece.type, fitSize(bounds));
  const normalize = (value: number, extent: number) =>
    Math.max(0, Math.min(1, (value - radius) / (extent - 2 * radius)));
  const valid = bounds.width > 2 * radius && bounds.height > 2 * radius;
  const x = valid ? normalize(piece.position.x, bounds.width) : 0;
  const y = valid && piece.position.y < bounds.height - radius
    ? normalize(piece.position.y, bounds.height) : 1;
  return { frequency: 40 * 250 ** x, gain: (1 - y) ** 2, period: periodTicks(piece.rotation) };
}

