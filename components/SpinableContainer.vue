<script setup lang="ts">
import { onBeforeUnmount, onMounted, provide, readonly, ref } from 'vue';
import type { SpinableBounds } from '../interface/spinable';
import { spinableContainerKey } from '../composables/useSpinable';

const emit = defineEmits<{ resize: [bounds: SpinableBounds] }>();
const stage = ref<HTMLDivElement | null>(null);
const bounds = ref<SpinableBounds | null>(null);
let observer: ResizeObserver | undefined;

function measure() {
  if (!stage.value) return;
  const width = stage.value.clientWidth;
  const height = stage.value.clientHeight;
  if (bounds.value?.width !== width || bounds.value?.height !== height) {
    bounds.value = { width, height };
    emit('resize', { width, height });
  }
}

provide(spinableContainerKey, {
  bounds: readonly(bounds),
  toLocalPoint(clientX, clientY) {
    if (!stage.value || !bounds.value) return null;
    const rect = stage.value.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    // Convert viewport coordinates into the stage's CSS pixel coordinate space.
    return {
      x: (clientX - rect.left) * bounds.value.width / rect.width,
      y: (clientY - rect.top) * bounds.value.height / rect.height,
    };
  },
});

onMounted(() => {
  measure();
  observer = new ResizeObserver(measure);
  if (stage.value) observer.observe(stage.value);
});

onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
  <div class="spinable-container">
    <div ref="stage" class="spinable-container__stage">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.spinable-container {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 320px;
  overflow: hidden;
}

.spinable-container__stage {
  position: absolute;
  inset: 0;
  overflow: hidden;
}
</style>
