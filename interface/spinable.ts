export type SpinableType = 'triangle' | 'circle' | 'square';
export type SpinableColor = 'red' | 'blue' | 'green' | 'yellow';

/** Position of the rotation center, in CSS pixels relative to the container. */
export interface SpinablePosition {
  x: number;
  y: number;
}

export interface SpinableBounds {
  width: number;
  height: number;
}

export interface SpinableProps {
  type: SpinableType;
  color: SpinableColor;
  turnedOn: boolean;
  blip: boolean;
  lockDrag: boolean;
  lockSpin: boolean;
  position: SpinablePosition;
  rotation: number;
}

export interface SpinableDragEvent extends SpinablePosition {
  deltaX: number;
  deltaY: number;
}

/** Degrees: clockwise is positive. Rotation is cumulative, not normalized. */
export interface SpinableSpinEvent {
  rotation: number;
  delta: number;
}
