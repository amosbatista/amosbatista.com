<script setup lang="ts">

import type { SpinableBounds } from '../../interface/spinable';
import { createRhythmDial, voiceSettings, CLOCK_HZ } from '../../utils/threeSymbolsAudio';
import { useThreeSymbolsAudio } from '../../composables/useThreeSymbolsAudio';


import { frameDurations, type Piece } from '../../interface/threeSymbols';
import { useThreeSymbolsSequence } from '../../composables/useThreeSymbolsSequence';

function initialPieces(): Piece[] {
  return ([
    { id: 'triangle', type: 'triangle', color: 'red', position: { x: 76, y: 80 } },
    { id: 'circle', type: 'circle', color: 'green', position: { x: 210, y: 152 } },
    { id: 'square', type: 'square', color: 'blue', position: { x: 345, y: 85 } },
  ] as const).map((piece) => ({
    ...piece,
    rhythm: 0, rotation: 0, turnedOn: true, blip: false, lockDrag: false, lockSpin: false,
  }));
}

const pieces = reactive(initialPieces());
const bounds = ref<SpinableBounds>({ width: 0, height: 0 });
const settings = computed(() => pieces.map(piece => voiceSettings(piece, bounds.value)));
const { frames, selected, duration, transition, warning, select, save, remove, move } = useThreeSymbolsSequence(pieces, bounds);
const { playing, starting, start, stop, error, sequencing, current, progress } = useThreeSymbolsAudio(pieces, bounds);

watchEffect(() => {
  pieces.forEach((piece, i) => {
    piece.turnedOn = settings.value[i].gain > 0;
  });
});

function playSequence() {
  if (sequencing.value) return stop();
  if (playing.value) stop();
  selected.value = '';
  start(frames.value);
}

const dials = pieces.map(() => createRhythmDial());
</script>

<template>

  <div class="game">
    <h1>Three Symbols</h1>
    <p>Drag sideways for pitch and up for volume. Turn the edge to change the rhythm.</p>
    <button :disabled="starting || sequencing" @click="playing ? stop() : start()">
      {{ starting ? 'Starting...' : playing ? 'Stop Audio' : 'Play Audio' }}
    </button>
    <p v-if="error" role="alert">{{ error }}</p>
    <div class="workspace">

      <SpinableContainer class="three-symbols-board" @resize="bounds = $event">

        <SpinableComponent
          v-for="(piece, i) in pieces"
          :key="piece.id"
          v-model:position="piece.position"
          v-model:rotation="piece.rotation"
          v-model:blip="piece.blip"
          :type="piece.type"
          :color="piece.color"
          :turned-on="piece.turnedOn"
          :lock-drag="sequencing || piece.lockDrag"
          :lock-spin="sequencing || piece.lockSpin"
          @pointerdown.capture="dials[i].reset()"
          @spin="piece.rhythm = dials[i].turn(piece.rhythm, $event.delta)"
        />
      </SpinableContainer>
    </div>
    <!--<ul>
      <li v-for="(piece, i) in pieces" :key="piece.id">
        <strong>{{ piece.type }}</strong>
        {{ settings[i].frequency.toFixed(1) }} Hz
        &middot; {{ piece.turnedOn ? (settings[i].gain * 100).toFixed(1) + '%' : 'Off' }}
        &middot; {{ settings[i].period ? '1/' + (CLOCK_HZ / settings[i].period) + ' s' : 'Continuous' }}
      </li>
    </ul>-->
    <section class="sequence" aria-label="Sequence">
      <header>
        <h2>Sequence</h2>
        <button :disabled="starting || !frames.length" @click="playSequence">
          {{ sequencing ? 'Stop Sequence' : 'Play Sequence' }}
        </button>
      </header>
      <progress v-if="sequencing" :value="(current + progress) / frames.length" max="1" aria-label="Loop progress" />
      <fieldset :disabled="starting || sequencing || !bounds.width || !bounds.height">
        <legend>Transition to next frame</legend>
        <div class="actions">
          <label>Duration
            <select v-model.number="duration">
              <option v-for="seconds in frameDurations" :key="seconds" :value="seconds">{{ seconds }} s</option>
            </select>
          </label>
          <label>Transition
            <select v-model="transition">
              <option value="linear">Linear</option>
              <option value="ease-in">Ease-in</option>
              <option value="abrupt">Abrupt</option>
            </select>
          </label>
          <button @click="save(false)">+ Save Frame</button>
          <button class="secondary" :disabled="!selected" @click="save(true)">Update Frame</button>
        </div>
        <p v-if="!frames.length">Save the current symbols to start a loop.</p>
        <div class="frames">
          <div v-for="(frame, i) in frames" :key="frame.id" class="frame"
            :class="{ active: sequencing ? i === current : selected === frame.id }">
            <button class="preview" :aria-label="'Load frame ' + (i+1)" @click="select(frame)">
              <SequenceFramePreview :pieces="frame.pieces" />
              <b>Frame {{ i + 1 }}</b>
              <span>{{ frame.duration }} s &middot; {{ frame.transition }}</span>
            </button>
            <div class="tools">
              <button :disabled="!i" :aria-label="'Move frame ' + (i+1) + ' left'" @click="move(i,-1)">&larr;</button>
              <button :disabled="i === frames.length - 1" :aria-label="'Move frame ' + (i+1) + ' right'" @click="move(i,1)">&rarr;</button>
              <button :aria-label="'Delete frame ' + (i+1)" @click="remove(i)">&times;</button>
            </div>
          </div>
        </div>
      </fieldset>
      <p v-if="warning" role="alert">{{ warning }}</p>
    </section>
  </div>
</template>

<style scoped>
.game { padding: 24px 12px; box-sizing: border-box; text-align: center; color: #253447; }
h1, p { margin: 0 0 12px; }
button { background: #253447; color: white; border: 0; border-radius: 6px; padding: 10px 24px; margin: 6px 0 20px; cursor: pointer; font-weight: 600; }
ul { width: 100%; max-width: 600px; padding: 0; list-style: none; text-align: left; font-variant-numeric: tabular-nums; }
li { padding: 8px 0; border-bottom: 1px solid #dce1e7; }
strong { display: inline-block; width: 80px; font-weight: 600; text-transform: capitalize; }
/* The audio clock controls both edges of the pulse. No animationend dependency. */
/*.three-symbols-board :deep(.spinable--blip path) { animation: none; }
@media (prefers-reduced-motion: no-preference) {
  .three-symbols-board :deep(.spinable--blip .spinable__fill) {
    fill: color-mix(in srgb, var(--spinable-fill-color) 25%, white 75%);
  }
  .three-symbols-board :deep(.spinable--blip .spinable__stroke),
  .three-symbols-board :deep(.spinable--blip .spinable__marker) {
    stroke: color-mix(in srgb, var(--spinable-stroke-color) 25%, white 75%);
  }
}*/

.game {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.workspace{
  width: 100%;
  display: flex;
  align-content: center;
  justify-content: center;
  align-items: center;
}
.three-symbols-board {
  height: 380px;
  max-width: 600px;
  border: 1px solid #9daab8;
  border-radius: 8px;
  background: #f8fafc;
}
.sequence { width: 100%; max-width: 600px; text-align: left; }
header, .actions, .frames, .tools { display: flex; align-items: center; gap: 8px; }
header { justify-content: space-between; }
h2 { font-size: 21px; font-weight: 600; }
fieldset { padding: 0; margin: 0; border: none; min-width: 0; }
legend { font-weight: 600; margin-bottom: 10px; }
.actions { flex-wrap: wrap; align-items: end; margin-bottom: 16px; }
label, .preview { display: grid; gap: 4px; font-size: 13px; }
.sequence button, select { margin: 0; padding: 8px 10px; font-size: 14px; min-height: 38px; }
select, .secondary { border-radius: 6px; border: 1px solid #9daab8; background: white; color: #253447; }
button:disabled { opacity: .45; cursor: default; }
.frames { overflow-x: auto; padding-bottom: 10px; }
.frame { flex: 0 0 138px; border: 2px solid #dce1e7; border-radius: 8px; overflow: hidden; }
.frame.active { border-color: #315f9d; background: #edf5ff; }
.frame button { color: #253447; background: transparent; width: 100%; }
.frame button:disabled { opacity: 1; }
.tools { border-top: 1px solid #dce1e7; gap: 0; }
.tools button { font-size: 20px; padding: 2px; }
.tools button:disabled { opacity: .35; }
.tools button:last-child { color: #ae3434; }
.preview span { font-size: 12px; }
.preview b { font-weight: 600; }
progress { width: 100%; accent-color: #315f9d; }
</style>
