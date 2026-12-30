import { computed, onBeforeUnmount, ref, watch, type InjectionKey, type Ref } from 'vue';
import type { SpinableBounds, SpinableDragEvent, SpinablePosition, SpinableSpinEvent, SpinableType } from '../interface/spinable';
import { angleDelta, clampPosition, fitSize, pointerAngle, safetyRadius } from '../utils/spinableGeometry';

export interface SpinableContainerContext {
  bounds: Readonly<Ref<SpinableBounds | null>>;
  toLocalPoint: (clientX: number, clientY: number) => SpinablePosition | null;
}

export const spinableContainerKey: InjectionKey<SpinableContainerContext> = Symbol('SpinableContainer');

type Gesture = {
  pointerId: number;
  target: SVGSVGElement;
  mode: 'dragging';
  startPoint: SpinablePosition;
  startPosition: SpinablePosition;
  lastPosition: SpinablePosition;
} | {
  pointerId: number;
  target: SVGSVGElement;
  mode: 'spinning';
  lastAngle: number | null;
  lastRotation: number;
};

interface Options {
  container: SpinableContainerContext;
  position: Ref<SpinablePosition>;
  rotation: Ref<number>;
  type: () => SpinableType;
  lockDrag: () => boolean;
  lockSpin: () => boolean;
  onDrag: (event: SpinableDragEvent) => void;
  onSpin: (event: SpinableSpinEvent) => void;
}

export function useSpinable(options: Options) {
  const { container, position, rotation } = options;
  const interactionState = ref<'idle' | 'dragging' | 'spinning'>('idle');
  let gesture: Gesture | null = null;

  const size = computed(() => container.bounds.value ? fitSize(container.bounds.value) : 100);
  const radius = computed(() => safetyRadius(options.type(), size.value));
  const clamp = (point: SpinablePosition) => container.bounds.value && size.value > 0
    ? clampPosition(point, container.bounds.value, radius.value)
    : point;
  const effectivePosition = computed(() => clamp(position.value));

  // Programmatic changes and container resizes are also constrained. They update
  // the model without emitting user-interaction events.
  watch(effectivePosition, (next) => {
    if (next.x !== position.value.x || next.y !== position.value.y) {
      position.value = next;
    }
  });

  function stop() {
    const active = gesture;
    gesture = null;
    interactionState.value = 'idle';
    if (active?.target.hasPointerCapture(active.pointerId)) {
      active.target.releasePointerCapture(active.pointerId);
    }
  }

  function start(event: PointerEvent, mode: 'dragging' | 'spinning', target: SVGSVGElement | null) {
    if (gesture || event.button !== 0 || !target || size.value <= 0) return;
    if (mode === 'dragging' ? options.lockDrag() : options.lockSpin()) return;
    const point = container.toLocalPoint(event.clientX, event.clientY);
    if (!point) return;
    const center = { ...effectivePosition.value };

    // Capture on the outer SVG, not the path that initiated the gesture.
    target.setPointerCapture(event.pointerId);
    event.preventDefault();
    event.stopPropagation();
    const common = { pointerId: event.pointerId, target };
    gesture = mode === 'dragging'
      ? { ...common, mode, startPoint: point, startPosition: center, lastPosition: center }
      : { ...common, mode, lastAngle: pointerAngle(point, center), lastRotation: rotation.value };
    interactionState.value = mode;
  }

  function move(event: PointerEvent) {
    const active = gesture;
    if (!active || active.pointerId !== event.pointerId) return;
    const point = container.toLocalPoint(event.clientX, event.clientY);
    if (!point) { stop(); return; }
    event.preventDefault();

    if (active.mode === 'dragging') {
      if (options.lockDrag()) { stop(); return; }
      const next = clamp({
        x: active.startPosition.x + point.x - active.startPoint.x,
        y: active.startPosition.y + point.y - active.startPoint.y,
      });
      const deltaX = next.x - active.lastPosition.x;
      const deltaY = next.y - active.lastPosition.y;
      if (!deltaX && !deltaY) return;
      active.lastPosition = { ...next };
      position.value = next;
      options.onDrag({ ...next, deltaX, deltaY });
      return;
    }

    if (options.lockSpin()) { stop(); return; }
    const center = effectivePosition.value;
    // Near the center, the pointer has no stable angular direction.
    if (Math.hypot(point.x - center.x, point.y - center.y) < 1) {
      active.lastAngle = null;
      return;
    }
    const angle = pointerAngle(point, center);
    const delta = active.lastAngle === null ? 0 : angleDelta(active.lastAngle, angle);
    active.lastAngle = angle;
    if (!delta) return;
    active.lastRotation += delta;
    rotation.value = active.lastRotation;
    options.onSpin({ rotation: active.lastRotation, delta });
  }

  function end(event: PointerEvent) {
    if (gesture?.pointerId !== event.pointerId) return;
    if (event.type === 'pointerup') move(event);
    stop();
  }

  watch([options.lockDrag, options.lockSpin], ([dragLocked, spinLocked]) => {
    if ((dragLocked && gesture?.mode === 'dragging') || (spinLocked && gesture?.mode === 'spinning')) stop();
  }, { flush: 'sync' });
  watch([container.bounds, options.type], stop, { flush: 'sync' });
  onBeforeUnmount(stop);

  return { size, effectivePosition, interactionState, start, move, end };
}
