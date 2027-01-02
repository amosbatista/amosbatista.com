import { expect, it } from 'vitest';
import { frameDurations, type Piece, type SequenceFrame } from '../interface/threeSymbols';
import { readSequence, restore, snapshot, timeline } from './threeSymbolsSequence';

const bounds = { width: 600, height: 380 };
const piece: Piece = { id: 'circle', type: 'circle', color: 'green', position: { x: 45, y: 335 },
  rotation: 350, rhythm: 0, lockDrag: false, lockSpin: false, blip: true, turnedOn: false };
const a = snapshot([piece], bounds);
const b = snapshot([{ ...piece, position: { x: 555, y: 45 }, rotation: 10, rhythm: 4 }], bounds);

for (const duration of frameDurations) {
  for (const transition of ['linear', 'ease-in', 'abrupt'] as const) {
    it(transition + ' over ' + duration + ' seconds and wraparound', () => {
      const at = timeline([{ id: 'a', duration, transition, pieces: a },
        { id: 'b', duration: 1, transition: 'linear', pieces: b }]);
      const t = transition === 'linear' ? .5 : transition === 'ease-in' ? .25 : 0;
      expect(at(duration/2).pieces[0]).toMatchObject({ rotation: 350 + 20*t, rhythm: 4*t, position: { x:t, y:1-t } });
      expect(at(duration).pieces).toEqual(b);
      expect(at(duration+.5).pieces[0].position.x).toBe(.5);
      expect(at(duration+1).pieces).toEqual(a);
    });
  }
}
it('stores independent normalized positions and restores silence after resize', () => {
  expect(a[0]).not.toHaveProperty('blip');
  expect(a[0]).not.toHaveProperty('turnedOn');
  expect(restore(a[0], {width: 310,height: 250}).position).toEqual({x:45,y:205});
  expect(a[0].position).not.toBe(piece.position);
});
it('validates storage and loops repeated frames', () => {
  const frame: SequenceFrame = { id:'a', duration:1, transition:'linear', pieces:a };
  const frames = [frame, {...frame,id:'b'}];
  expect(readSequence(JSON.stringify({version:1,frames}), [piece])).toEqual(frames);
  expect(timeline(frames)(3.5).pieces).toEqual(a);
  expect(() => readSequence(JSON.stringify({version:1,frames:[frame,frame]}), [piece])).toThrow();
  expect(() => readSequence('invalid', [piece])).toThrow();
});
