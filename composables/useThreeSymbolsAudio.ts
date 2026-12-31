import { onBeforeUnmount, ref, watch, type Ref } from 'vue';
import * as Tone from 'tone';
import type { SpinableBounds, SpinableProps } from '../interface/spinable';
import { CLOCK_HZ, gateOpen, voiceSettings, waveforms } from '../utils/threeSymbolsAudio';

export function useThreeSymbolsAudio(pieces: (SpinableProps & { rhythm: number })[], bounds: Ref<SpinableBounds>) {
  const playing = ref(false);
  const starting = ref(false);
  const error = ref('');
  let cleanup: (() => void) | undefined;
  let disposed = false;

  function stop() {
    playing.value = false;
    cleanup?.();
    cleanup = undefined;
    pieces.forEach(piece => { piece.blip = false; });
  }

  async function start() {
    if (starting.value || playing.value) return;
    starting.value = true;
    error.value = '';
    const nodes: { dispose(): unknown }[] = [];
    function track<T extends { dispose(): unknown }>(node: T) {
      nodes.push(node);
      return node;
    }
    try {
      await Tone.start();
      if (disposed) return;
      const master = track(new Tone.Gain(0.1)).toDestination();
      const voices = pieces.map(piece => {
        const settings = () => voiceSettings(piece, bounds.value);
        const initial = settings();
        const level = track(new Tone.Gain(initial.gain)).connect(master);
        const gate = track(new Tone.Gain(0)).connect(level);

        const osc = track(new Tone.Oscillator(initial.frequency, waveforms[piece.type])).connect(gate);
        //const osc = track(new Tone.Synth()).connect(gate);
        //osc.oscillator.type =waveforms[piece.type];
        //osc.triggerAttack(initial.frequency);
        return { piece, settings, level, gate, osc, open: false };
      });
      const unwatch = watch(() => voices.map(v => v.settings()), (next, prev) => {
        voices.forEach(({ level, osc, piece }, i) => {
          const { frequency, gain, period } = next[i];
          if (frequency !== prev[i].frequency) osc.frequency.rampTo(frequency, 0.025);
          if (gain !== prev[i].gain) level.gain.rampTo(gain, 0.008);
          if (!gain || !period) piece.blip = false;
        });
      });
      let frame = 0;
      cleanup = () => {
        cancelAnimationFrame(frame);
        unwatch();
        nodes.reverse().forEach(node => node.dispose());
      };
      // Use a private clock so other Tone instruments keep their transport state.
      const clock = track(new Tone.Clock((time, tick = 0) => {
        for (const voice of voices) {
          const { piece, gate } = voice;
          const { period, gain } = voice.settings();
          const open = gain > 0 && gateOpen(tick, period);
          if (open !== voice.open) {
            gate.gain.setValueAtTime(voice.open ? 1 : 0, time);
            gate.gain.linearRampToValueAtTime(open ? 1 : 0, time + 0.003);
            voice.open = open;
          }

        }
      }, CLOCK_HZ));
      const origin = Tone.now() + 0.03;
      //voices.forEach(v => v.osc.oscillator.start(origin));
      voices.forEach(v => v.osc.start(origin));
      // Read the current audio phase each frame, skipping stale frames after a stall.
      function draw() {
        const tick = Math.floor((Tone.immediate() - origin) * CLOCK_HZ);
        for (const voice of voices) {
          const { piece } = voice;
          const { period } = voice.settings();
          piece.blip = tick >= 0 && piece.turnedOn && period > 0 && gateOpen(tick, period);
        }
        frame = requestAnimationFrame(draw);
      }
      clock.start(origin);
      draw();
      playing.value = true;
    } catch {
      if (cleanup) stop();
      else nodes.reverse().forEach(node => node.dispose());
      error.value = 'Audio could not start. Please try again.';
    } finally {
      starting.value = false;
    }
  }

  onBeforeUnmount(() => { disposed = true; stop(); });
  return { start, stop, playing, starting, error };
}

