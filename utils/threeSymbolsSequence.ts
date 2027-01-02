import type { SpinableBounds } from '../interface/spinable';
import { frameDurations, type Piece, type SavedPiece, type SequenceFrame } from '../interface/threeSymbols';
import { angleDelta, fitSize, safetyRadius } from './spinableGeometry';

export function snapshot(pieces: Piece[], bounds: SpinableBounds): SavedPiece[] {
  return pieces.map(({ id, type, color, lockDrag, lockSpin, rotation, rhythm, position }) => {
    const r = safetyRadius(type, fitSize(bounds));
    const unit = (n: number, extent: number) => Math.min(1, Math.max(0, (n-r)/(extent-2*r)));
    return { id, type, color, lockDrag, lockSpin, rotation, rhythm,
      position: { x: unit(position.x, bounds.width), y: unit(position.y, bounds.height) } };
  });
}

export function restore(piece: SavedPiece, bounds: SpinableBounds) {
  const r = safetyRadius(piece.type, fitSize(bounds));
  const px = (n: number, extent: number) => n === 1 ? extent-r : r + n*(extent-2*r);
  return { ...piece, position: { x: px(piece.position.x, bounds.width), y: px(piece.position.y, bounds.height) } };
}

// Each frame owns the segment leaving it, including the last-to-first segment.
export function timeline(frames: SequenceFrame[]) {
  const duration = frames.reduce((sum, frame) => sum + frame.duration, 0);
  if (!duration) throw new Error('Empty sequence');
  return (elapsed: number) => {
    let time = Math.max(0, elapsed) % duration;
    let index = 0;
    while (time >= frames[index].duration) time -= frames[index++].duration;
    const from = frames[index];
    const to = frames[(index + 1) % frames.length];
    const progress = time / from.duration;
    const t = from.transition === 'abrupt' ? 0 : from.transition === 'ease-in' ? progress ** 2 : progress;
    const mix = (a: number, b: number) => a + (b-a)*t;
    const pieces = from.pieces.map((a, i) => {
      const b = to.pieces[i];
      return { ...a,
        position: { x: mix(a.position.x, b.position.x), y: mix(a.position.y, b.position.y) },
        rotation: a.rotation + angleDelta(a.rotation, b.rotation)*t,
        rhythm: Math.round(mix(a.rhythm, b.rhythm)),
      };
    });
    return { index, progress, pieces, abrupt: from.transition === 'abrupt' };
  };
}

export function readSequence(raw: string, pieces: Piece[]): SequenceFrame[] {
  const data = JSON.parse(raw);
  const ids = new Set<string>();
  const valid = data?.version === 1 && Array.isArray(data.frames) &&
    data.frames.every((f: SequenceFrame) => {
      if (!f || typeof f.id !== 'string' || !f.id || ids.has(f.id)) return false;
      ids.add(f.id);
      return frameDurations.includes(f.duration) && ['linear','ease-in','abrupt'].includes(f.transition) &&
        Array.isArray(f.pieces) && f.pieces.length === pieces.length &&
        f.pieces.every((p, i) => p?.id === pieces[i].id && p.type === pieces[i].type &&
          ['red','blue','green','yellow'].includes(p.color) && typeof p.lockSpin === 'boolean' &&
          typeof p.lockDrag === 'boolean' && Number.isFinite(p.rotation) &&
          Number.isInteger(p.rhythm) && p.rhythm >= 0 && p.rhythm <= 5 &&
          [p.position?.x,p.position?.y].every(n => Number.isFinite(n) && n >= 0 && n <= 1));
    });
  if (!valid) throw new Error('Invalid sequence');
  return data.frames;
}
