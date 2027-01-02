import { onMounted, ref, type Ref } from 'vue';
import type { Piece, SavedPiece, SequenceFrame } from '../interface/threeSymbols';
import type { SpinableBounds } from '../interface/spinable';
import { readSequence, restore, snapshot } from '../utils/threeSymbolsSequence';

const key = 'three-symbols-sequence-v1';

export function useThreeSymbolsSequence(pieces: Piece[], bounds: Ref<SpinableBounds>) {
  const frames = ref<SequenceFrame[]>([]);
  const selected = ref('');
  const duration = ref<SequenceFrame['duration']>(0.5);
  const transition = ref<SequenceFrame['transition']>('linear');
  const warning = ref('');
  let writable = true;

  onMounted(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw !== null) frames.value = readSequence(raw, pieces);
    } catch {
      writable = false;
      warning.value = 'Cannot read saved frames. Changes will stay in this tab only.';
    }
  });

  function persist() {
    if (!writable) return;
    try {
      localStorage.setItem(key, JSON.stringify({ version: 1, frames: frames.value }));
      warning.value = '';
    } catch {
      warning.value = 'Could not save to this browser. Changes are in memory only.';
    }
  }

  function apply(saved: SavedPiece[]) {
    saved.forEach((piece, i) => Object.assign(pieces[i], restore(piece, bounds.value)));
  }

  function select(frame: SequenceFrame) {
    selected.value = frame.id;
    duration.value = frame.duration;
    transition.value = frame.transition;
    apply(frame.pieces);
  }

  function save(update: boolean) {
    const index = frames.value.findIndex(f => f.id === selected.value);
    if (update && index < 0) return;
    const frame = {
      id: update ? selected.value : crypto.getRandomValues(new Uint32Array(4)).join('-'),
      duration: duration.value, transition: transition.value, pieces: snapshot(pieces, bounds.value),
    };
    if (update) frames.value[index] = frame;
    else frames.value.push(frame);
    selected.value = frame.id;
    persist();
  }

  function remove(index: number) {
    if (frames.value[index].id === selected.value) selected.value = '';
    frames.value.splice(index, 1);
    persist();
  }

  function move(index: number, delta: number) {
    const target = index + delta;
    if (target < 0 || target >= frames.value.length) return;
    const [frame] = frames.value.splice(index, 1);
    frames.value.splice(target, 0, frame);
    persist();
  }
  return { frames, selected, duration, transition, warning, apply, select, save, remove, move };
}
