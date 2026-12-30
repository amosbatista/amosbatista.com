<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import SpinableComponent from '../../components/SpinableComponent.vue';
import SpinableContainer from '../../components/SpinableContainer.vue';
import type { SpinableColor, SpinableDragEvent, SpinableProps, SpinableSpinEvent, SpinableType } from '../../interface/spinable';

interface Piece extends SpinableProps { id: string }

function initialPieces(): Piece[] {
  return [
    { id: 'triangle', type: 'triangle', color: 'red', position: { x: 76, y: 80 } },
    { id: 'circle', type: 'circle', color: 'green', position: { x: 210, y: 152 } },
    { id: 'square', type: 'square', color: 'blue', position: { x: 345, y: 85 } },
  ].map((piece) => ({
    ...piece, type: piece.type as SpinableType, color: piece.color as SpinableColor,
    rotation: 0, turnedOn: true, blip: false, lockDrag: false, lockSpin: false,
  }));
}

const pieces = reactive(initialPieces());
const selectedId = ref('triangle');
const selected = computed(() => pieces.find((piece) => piece.id === selectedId.value)!);
const lastEvent = ref('Nenhuma interação.');
const names: Record<SpinableType, string> = { triangle: 'Triângulo', circle: 'Círculo', square: 'Quadrado' };
const colors: SpinableColor[] = ['red', 'blue', 'green', 'yellow'];
const colorNames = { red: 'Vermelho', blue: 'Azul', green: 'Verde', yellow: 'Amarelo' };
const types: SpinableType[] = ['triangle', 'circle', 'square'];
const format = (value: number) => value.toFixed(1);

function onDrag(id: string, event: SpinableDragEvent) {
  selectedId.value = id;
  lastEvent.value = `drag — Δx: ${format(event.deltaX)}, Δy: ${format(event.deltaY)} px`;
}

function onSpin(id: string, event: SpinableSpinEvent) {
  selectedId.value = id;
  lastEvent.value = `spin — Δ: ${format(event.delta)}°`;
}

function reset() {
  pieces.splice(0, pieces.length, ...initialPieces());
  selectedId.value = 'triangle';
  lastEvent.value = 'Nenhuma interação.';
}
</script>

<template>
  <main class="experiment">
    <header>
      <NuxtLink to="/">← Home</NuxtLink>
      <h1>Spinable</h1>
      <p>Arraste pelo interior para mover. Arraste pela borda para girar.</p>
    </header>
    <div class="workspace">
      <SpinableContainer class="board">
        <SpinableComponent
          v-for="piece in pieces"
          :key="piece.id"
          v-model:position="piece.position"
          v-model:rotation="piece.rotation"
          v-model:blip="piece.blip"
          :type="piece.type"
          :color="piece.color"
          :turned-on="piece.turnedOn"
          :lock-drag="piece.lockDrag"
          :lock-spin="piece.lockSpin"
          @drag="onDrag(piece.id, $event)"
          @spin="onSpin(piece.id, $event)"
        />
      </SpinableContainer>
      <aside class="controls">
        <label for="piece">Elemento</label>
        <select id="piece" v-model="selectedId">
          <option v-for="piece in pieces" :key="piece.id" :value="piece.id">{{ piece.id }}</option>
        </select>
        <label for="shape">Forma</label>
        <select id="shape" v-model="selected.type">
          <option v-for="type in types" :key="type" :value="type">{{ names[type] }}</option>
        </select>
        <label for="color">Cor</label>
        <select id="color" v-model="selected.color">
          <option v-for="color in colors" :key="color" :value="color">{{ colorNames[color] }}</option>
        </select>
        <label class="check"><input v-model="selected.turnedOn" type="checkbox"> Ligado</label>
        <label class="check"><input v-model="selected.lockDrag" type="checkbox"> Bloquear drag</label>
        <label class="check"><input v-model="selected.lockSpin" type="checkbox"> Bloquear spin</label>
        <button :disabled="selected.blip" @click="selected.blip = true">Blip</button>
        <button class="secondary" @click="reset">Restaurar elementos</button>
        <dl>
          <dt>Posição X</dt><dd>{{ format(selected.position.x) }} px</dd>
          <dt>Posição Y</dt><dd>{{ format(selected.position.y) }} px</dd>
          <dt>Rotação</dt><dd>{{ format(selected.rotation) }}°</dd>
        </dl>
        <output>{{ lastEvent }}</output>
      </aside>
    </div>
  </main>
</template>

<style scoped>
.experiment { max-width: 1000px; margin: 0 auto; padding: 28px 20px; color: #293340; }
header { margin-bottom: 24px; }
header a { color: #315f9d; }
h1 { margin: 18px 0 4px; font-weight: 600; }
p { margin: 0; }
.workspace { display: grid; grid-template-columns: minmax(0, 1fr) 240px; gap: 16px; align-items: start; }
.board {
  height: 380px;
  border: 1px solid #9daab8;
  border-radius: 8px;
  background: #f8fafc;
  background-image: linear-gradient(#e5eaf0 1px, transparent 1px), linear-gradient(90deg, #e5eaf0 1px, transparent 1px);
  background-size: 20px 20px;
}
.controls { display: grid; gap: 8px; border: 1px solid #dce2e8; padding: 14px; border-radius: 8px; }
.controls label:not(.check) { font-weight: 600; font-size: 13px; }
select, button { font: inherit; border: 1px solid #aab6c2; border-radius: 5px; padding: 7px 10px; color: inherit; background: white; }
button { background: #315f9d; color: white; cursor: pointer; font-weight: 600; }
button:disabled { opacity: .6; cursor: default; }
.secondary { color: #315f9d; background: white; }
.check { display: flex; align-items: center; gap: 6px; font-size: 14px; }
dl { margin: 8px 0 0; display: grid; grid-template-columns: 1fr auto; gap: 4px; font-size: 13px; }
dd { margin: 0; font-variant-numeric: tabular-nums; }
output { border-top: 1px solid #dce2e8; padding-top: 8px; min-height: 30px; font-size: 12px; }
@media (max-width: 650px) { .workspace { grid-template-columns: 1fr; } .board { height: 300px; } }
</style>
