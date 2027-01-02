import type { SpinableProps } from './spinable';

export interface Piece extends SpinableProps { id: string; rhythm: number }
export type SavedPiece = Omit<Piece, 'blip' | 'turnedOn'>;
export const frameDurations = [0.5, 1, 1.5, 5, 7.5] as const;

export interface SequenceFrame {
  id: string;
  pieces: SavedPiece[];
  duration: typeof frameDurations[number];
  transition: 'linear' | 'ease-in' | 'abrupt';
}
