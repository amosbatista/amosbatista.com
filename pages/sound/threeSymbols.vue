<script setup lang="ts">

import type { SpinableBounds, SpinableProps, SpinableSpinEvent } from '../../interface/spinable';
import { voiceSettings, CLOCK_HZ } from '../../utils/threeSymbolsAudio';
import { useThreeSymbolsAudio } from '../../composables/useThreeSymbolsAudio';


interface Piece extends SpinableProps { id: string }

function initialPieces(): Piece[] {
  return ([
    { id: 'triangle', type: 'triangle', color: 'red', position: { x: 76, y: 80 } },
    { id: 'circle', type: 'circle', color: 'green', position: { x: 210, y: 152 } },
    { id: 'square', type: 'square', color: 'blue', position: { x: 345, y: 85 } },
  ] as const).map((piece) => ({
    ...piece,
    rotation: 0, turnedOn: true, blip: true, lockDrag: false, lockSpin: false,
  }));
}

const pieces = reactive(initialPieces());
const bounds = ref<SpinableBounds>({ width: 0, height: 0 });
const settings = computed(() => pieces.map(piece => voiceSettings(piece, bounds.value)));
const { playing, starting, start, stop, error } = useThreeSymbolsAudio(pieces, bounds);

watchEffect(() => {
  pieces.forEach((piece, i) => {
    piece.turnedOn = settings.value[i].gain > 0;
  });
});

function onSpin(piece: Piece, event: SpinableSpinEvent) {
  piece.rotation = Math.max(0, Math.min(360, piece.rotation + event.delta));
}
</script>

<template>

  <div class="game">
    <h1>Three Symbols</h1>
    <p>Drag sideways for pitch and up for volume. Turn the edge to change the rhythm.</p>
    <button :disabled="starting" @click="playing ? stop() : start()">
      {{ starting ? 'Starting...' : playing ? 'Stop Audio' : 'Play Audio' }}
    </button>
    <p v-if="error" role="alert">{{ error }}</p>
    <div class="workspace">

      <SpinableContainer class="three-symbols-board" @resize="bounds = $event">

        <SpinableComponent
          v-for="piece in pieces"
          :key="piece.id"
          v-model:position="piece.position"
          :rotation="piece.rotation"
          v-model:blip="piece.blip"
          :type="piece.type"
          :color="piece.color"
          :turned-on="piece.turnedOn"
          :lock-drag="piece.lockDrag"
          :lock-spin="piece.lockSpin"
          @spin="onSpin(piece, $event)"
        />
      </SpinableContainer>
    </div>
    <ul>
      <li v-for="(piece, i) in pieces" :key="piece.id">
        <strong>{{ piece.type }}</strong>
        {{ settings[i].frequency.toFixed(1) }} Hz
        &middot; {{ piece.turnedOn ? (settings[i].gain * 100).toFixed(1) + '%' : 'Off' }}
        &middot; {{ settings[i].period ? '1/' + (CLOCK_HZ / settings[i].period) + ' s' : 'Continuous' }}
      </li>
    </ul>
  </div>
</template>

<style scoped>
.game { padding: 24px 12px; box-sizing: border-box; text-align: center; color: #253447; }
h1, p { margin: 0 0 12px; }
button { background: #253447; color: white; border: 0; border-radius: 6px; padding: 10px 24px; margin: 6px 0 20px; cursor: pointer; font-weight: 600; }
ul { width: 100%; max-width: 600px; padding: 0; list-style: none; text-align: left; font-variant-numeric: tabular-nums; }
li { padding: 8px 0; border-bottom: 1px solid #dce1e7; }
strong { display: inline-block; width: 80px; font-weight: 600; text-transform: capitalize; }
/* Leave half the shortest cycle free for the boolean animation reset. */
.three-symbols-board :deep(.spinable--blip path) { animation-duration: 31.25ms; }
@media (prefers-reduced-motion: reduce) {
  .three-symbols-board :deep(.spinable--blip path) { animation-duration: 1ms; }
}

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
</style>