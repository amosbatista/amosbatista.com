import { describe, expect, it } from 'vitest';
import { angleDelta, clampPosition, fitSize, pointerAngle, safetyRadius } from './spinableGeometry';

describe('Spinable geometry', () => {
  it('includes the full stroke and the furthest vertex in each safety radius', () => {
    expect(safetyRadius('circle')).toBe(45);
    expect(safetyRadius('triangle')).toBe(47);
    expect(safetyRadius('square')).toBeCloseTo(Math.hypot(30, 30) + 5);
  });

  it('clamps the center at every boundary, independent of rotation', () => {
    const radius = safetyRadius('square');
    const bounds = { width: 300, height: 200 };
    expect(clampPosition({ x: -20, y: 220 }, bounds, radius)).toEqual({ x: radius, y: 200 - radius });
    expect(clampPosition({ x: 320, y: -20 }, bounds, radius)).toEqual({ x: 300 - radius, y: radius });
    expect(clampPosition({ x: 150, y: 100 }, bounds, radius)).toEqual({ x: 150, y: 100 });
  });

  it('fits small stages without allowing the shape to escape', () => {
    const bounds = { width: 35, height: 20 };
    const size = fitSize(bounds);
    const radius = safetyRadius('square', size);
    expect(size).toBe(20);
    expect(radius * 2).toBeLessThan(bounds.height);
    expect(clampPosition({ x: -10, y: -10 }, bounds, radius)).toEqual({ x: radius, y: radius });
    expect(fitSize({ width: 0, height: 20 })).toBe(0);
  });

  it('handles branch-cut crossings in both directions', () => {
    expect(angleDelta(179, -179)).toBe(2);
    expect(angleDelta(-179, 179)).toBe(-2);
  });

  it('accumulates multiple clockwise and counterclockwise turns', () => {
    const angles = [0, 90, 180, -90, 0, 90, 180, -90, 0];
    const total = (values: number[]) => values.slice(1).reduce((sum, angle, i) => sum + angleDelta(values[i], angle), 0);
    expect(total(angles)).toBe(720);
    expect(total([...angles].reverse())).toBe(-720);
  });

  it('uses clockwise-positive screen angles', () => {
    const center = { x: 100, y: 100 };
    expect(pointerAngle({ x: 100, y: 120 }, center)).toBe(90);
    expect(pointerAngle({ x: 100, y: 80 }, center)).toBe(-90);
  });
});
