import type { SpinableBounds, SpinablePosition, SpinableType } from '../interface/spinable';

export const SPINABLE_SIZE = 100;
export const SPINABLE_STROKE = 10;

// All paths are centered at (50, 50). The triangle has its centroid there.
// Rounded joins keep the painted outline within vertex radius + half a stroke.
export const SPINABLE_SHAPES: Record<SpinableType, { path: string; radius: number }> = {
  triangle: { path: 'M 50 8 L 86.37306696 71 L 13.62693304 71 Z', radius: 42 },
  circle: { path: 'M 90 50 A 40 40 0 1 1 10 50 A 40 40 0 1 1 90 50 Z', radius: 40 },
  square: { path: 'M 20 20 H 80 V 80 H 20 Z', radius: Math.hypot(30, 30) },
};

/** Radius of a circle containing the entire painted shape at every angle. */
export function safetyRadius(type: SpinableType, size = SPINABLE_SIZE): number {
  return (SPINABLE_SHAPES[type].radius + SPINABLE_STROKE / 2) * size / SPINABLE_SIZE;
}

/** Shrink uniformly if the box is too small to contain a full-size element. */
export function fitSize(bounds: SpinableBounds): number {
  return Math.max(0, Math.min(SPINABLE_SIZE, bounds.width, bounds.height));
}

function clampAxis(value: number, extent: number, radius: number): number {
  if (extent <= radius * 2) return extent / 2;
  const coordinate = Number.isFinite(value) ? value : extent / 2;
  return Math.max(radius, Math.min(extent - radius, coordinate));
}

export function clampPosition(position: SpinablePosition, bounds: SpinableBounds, radius: number): SpinablePosition {
  return {
    x: clampAxis(position.x, bounds.width, radius),
    y: clampAxis(position.y, bounds.height, radius),
  };
}

/** The screen Y axis points down, so increasing angles are clockwise. */
export function pointerAngle(pointer: SpinablePosition, center: SpinablePosition): number {
  return Math.atan2(pointer.y - center.y, pointer.x - center.x) * 180 / Math.PI;
}

/** Shortest signed change, including crossings of the atan2 branch cut. */
export function angleDelta(previous: number, next: number): number {
  return ((next - previous + 180) % 360 + 360) % 360 - 180;
}
