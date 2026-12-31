<script setup lang="ts">
import { computed, inject, onMounted, ref } from 'vue';
import type { SpinableColor, SpinableDragEvent, SpinablePosition, SpinableSpinEvent, SpinableType } from '../interface/spinable';
import { spinableContainerKey, useSpinable } from '../composables/useSpinable';
import { SPINABLE_SHAPES, SPINABLE_STROKE } from '../utils/spinableGeometry';
import { debug } from 'tone';

const props = withDefaults(defineProps<{
  type?: SpinableType;
  color?: SpinableColor;
  turnedOn?: boolean;
  lockDrag?: boolean;
  lockSpin?: boolean;
}>(), {
  type: 'circle',
  color: 'blue',
  turnedOn: true,
  lockDrag: false,
  lockSpin: false,
});

const position = defineModel<SpinablePosition>('position', { required: true });
const rotation = defineModel<number>('rotation', { required: true });
const blip = defineModel<boolean>('blip', { required: false });

const emit = defineEmits<{
  drag: [event: SpinableDragEvent];
  spin: [event: SpinableSpinEvent];
}>();

const container = inject(spinableContainerKey);
if (!container) throw new Error('SpinableComponent must be placed inside a SpinableContainer.');

const svg = ref<SVGSVGElement | null>(null);
// An SSR animation can finish before Vue attaches its animationend listener.
const mounted = ref(false);
onMounted(() => { mounted.value = true; });
const type = computed(() => props.type);
const color = computed(() => props.color);
const path = computed(() => SPINABLE_SHAPES[type.value].path);

const { size, effectivePosition, interactionState, start, move, end } = useSpinable({
  container,
  position,
  rotation,
  type: () => type.value,
  lockDrag: () => props.lockDrag,
  lockSpin: () => props.lockSpin,
  onDrag: (event) => emit('drag', event),
  onSpin: (event) => emit('spin', event),
});

const palette = { red: '#e34b4b', blue: '#387de0', green: '#32ab70', yellow: '#e6b82e' };
const styles = computed(() => ({
  left: `${effectivePosition.value.x}px`,
  top: `${effectivePosition.value.y}px`,
  width: `${size.value}px`,
  height: `${size.value}px`,
  visibility: container.bounds.value && size.value > 0 ? 'visible' as const : 'hidden' as const,
  '--spinable-color': palette[color.value],
}));

function finishBlip() {
  debug;
  console.log("fim do blip");
  if (blip.value) blip.value = false;
}
</script>

<template>
  <svg
    ref="svg"
    class="spinable"
    :class="{
      'spinable--off': !turnedOn,
      'spinable--blip': mounted && blip,
      'spinable--drag-locked': lockDrag,
      'spinable--spin-locked': lockSpin,
      'spinable--dragging': interactionState === 'dragging',
      'spinable--spinning': interactionState === 'spinning',
    }"
    :style="styles"
    viewBox="0 0 100 100"
    :aria-label="`${color} ${type}`"
    :data-interaction="interactionState"
    @pointermove="move"
    @pointerup="end"
    @pointercancel="end"
    @lostpointercapture="end"
  >
    <g :transform="`rotate(${rotation % 360} 50 50)`">
      <path
        :d="path"
        class="spinable__fill"
        @pointerdown="start($event, 'dragging', svg)"
      />
      <path
        :d="path"
        class="spinable__stroke"
        :stroke-width="SPINABLE_STROKE"
        stroke-linejoin="round"
        @animationend="finishBlip"
      />
      <path
        :d="path"
        class="spinable__spin-zone"
        :stroke-width="SPINABLE_STROKE + 8"
        stroke-linejoin="round"
        fill="none"
        stroke="transparent"
        @pointerdown="start($event, 'spinning', svg)"
      />
      <path v-if="type === 'circle'" class="spinable__marker" d="M 50 13 V 25" stroke-width="4" stroke-linecap="round" />
    </g>
  </svg>
</template>

<style scoped>
.spinable {
  position: absolute;
  transform: translate(-50%, -50%);
  pointer-events: none;
  touch-action: none;
  user-select: none;
  --spinable-stroke-color: var(--spinable-color);
  --spinable-fill-color: color-mix(in srgb, var(--spinable-color) 65%, white 35%);
}

.spinable--off {
  --spinable-stroke-color: color-mix(in srgb, var(--spinable-color) 45%, #18232e 55%);
  --spinable-fill-color: color-mix(in srgb, var(--spinable-color) 25%, #18232e 75%);
}

.spinable__fill {
  fill: var(--spinable-fill-color);
  pointer-events: fill;
  cursor: grab;
}

.spinable__stroke {
  fill: none;
  stroke: var(--spinable-stroke-color);
  pointer-events: none;
}

.spinable__spin-zone {
  touch-action: none;
  pointer-events: stroke;
  cursor: crosshair;
}

.spinable__marker {
  fill: none;
  stroke: var(--spinable-stroke-color);
  pointer-events: none;
}

.spinable--drag-locked .spinable__fill,
.spinable--spin-locked .spinable__spin-zone { cursor: not-allowed; }
.spinable--dragging .spinable__fill,
.spinable--dragging .spinable__spin-zone { cursor: grabbing; }
.spinable--spinning .spinable__fill,
.spinable--spinning .spinable__spin-zone { cursor: crosshair; }

.spinable--blip .spinable__fill { animation: spinable-fill-blip 100ms ease-out; }
.spinable--blip .spinable__stroke,
.spinable--blip .spinable__marker { animation: spinable-stroke-blip 100ms ease-out; }

@keyframes spinable-fill-blip {
  0%, 100% { fill: var(--spinable-fill-color); }
  50% { fill: color-mix(in srgb, var(--spinable-fill-color) 25%, white 75%); }
}

@keyframes spinable-stroke-blip {
  0%, 100% { stroke: var(--spinable-stroke-color); }
  50% { stroke: color-mix(in srgb, var(--spinable-stroke-color) 25%, white 75%); }
}
</style>
