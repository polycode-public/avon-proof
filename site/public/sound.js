// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Polycode Limited

// The sounds, made here from plain waves: a soft wooden knock for a bat, a lower one for a wall, and a short tune for a point.

const NOTES = new Map([
  ["bat", [[392, 0, 0.09]]],
  ["wall", [[262, 0, 0.07]]],
  ["won", [[440, 0, 0.12], [554, 0.1, 0.12], [659, 0.2, 0.2]]],
  ["lost", [[330, 0, 0.14], [247, 0.13, 0.24]]],
]);
const LOUD = 0.18;

export function soundsOf() {
  let audio;
  return {
    // A browser lets a page make sound only after a press of the visitor.
    open: () => {
      audio ??= new AudioContext();
      audio.resume();
    },
    play: (event) => {
      for (const [pitch, after, long] of NOTES.get(event)) {
        const start = audio.currentTime + after;
        const wave = new OscillatorNode(audio, { type: "triangle", frequency: pitch });
        const volume = new GainNode(audio, { gain: 0 });
        volume.gain.setValueAtTime(LOUD, start);
        volume.gain.exponentialRampToValueAtTime(0.001, start + long);
        wave.connect(volume).connect(audio.destination);
        wave.start(start);
        wave.stop(start + long);
      }
    },
  };
}
