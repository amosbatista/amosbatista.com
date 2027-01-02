<script setup lang="ts">
import type { SavedPiece } from '../interface/threeSymbols';
import { SPINABLE_SHAPES } from '../utils/spinableGeometry';
import { restore } from '../utils/threeSymbolsSequence';

defineProps<{ pieces: SavedPiece[] }>();
const colors = { red: '#e34b4b', blue: '#387de0', green: '#32ab70', yellow: '#e6b82e' };
function transform(piece: SavedPiece) {
  const { x, y } = restore(piece, { width: 600, height: 380 }).position;
  return 'translate(' + (x-50) + ' ' + (y-50) + ') rotate(' + piece.rotation + ' 50 50)';
}
</script>

<template>
  <svg viewBox="0 0 600 380" width="100%" aria-hidden="true">
    <rect width="600" height="380" fill="#f5f7fa" />
    <g v-for="piece in pieces" :key="piece.id" :transform="transform(piece)"
       :opacity="piece.position.y === 1 ? 0.4 : 1">
      <path :d="SPINABLE_SHAPES[piece.type].path" :fill="colors[piece.color]"
        :stroke="colors[piece.color]" stroke-width="10" stroke-linejoin="round" fill-opacity=".55" />
      <path v-if="piece.type === 'circle'" d="M50 10V30" :stroke="colors[piece.color]" stroke-width="8" />
    </g>
  </svg>
</template>
