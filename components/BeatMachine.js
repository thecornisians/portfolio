import { useCallback, useEffect, useRef, useState } from "react";
import { Play, Square } from "lucide-react";
import { createMachine, PRESETS, STEPS, toGrid, TRACKS } from "../lib/beat";

const SMALL = "(max-width: 740px)";

export default function BeatMachine({ onBeat }) {
  const [grid, setGrid] = useState(() => toGrid(PRESETS[0]));
  const [preset, setPreset] = useState(PRESETS[0].name);
  const [tempo, setTempo] = useState(PRESETS[0].tempo);
  const [playing, setPlaying] = useState(false);
  const [focus, setFocus] = useState([0, 0]);

  const pads = useRef(null);
  const machine = useRef(null);
  const state = useRef({});
  const beat = useRef(onBeat);

  // The scheduler runs outside React, so hand it the latest values.
  useEffect(() => {
    state.current.grid = grid;
    state.current.tempo = tempo;
    beat.current = onBeat;
  }, [grid, tempo, onBeat]);

  const clearLights = useCallback(() => {
    pads.current
      ?.querySelectorAll("[data-now]")
      .forEach((pad) => pad.removeAttribute("data-now"));
  }, []);

  const stop = useCallback(() => {
    machine.current?.stop();
    clearLights();
    setPlaying(false);
  }, [clearLights]);

  useEffect(() => {
    // Phones show, and loop, the first half of the bar.
    const small = window.matchMedia(SMALL);
    const fit = () => (state.current.length = small.matches ? 8 : STEPS);
    fit();
    small.addEventListener("change", fit);

    machine.current = createMachine({
      getState: () => state.current,
      onStep: (step) => {
        clearLights();
        pads.current
          ?.querySelectorAll(`[data-step="${step}"]`)
          .forEach((pad) => pad.setAttribute("data-now", ""));
        if (step % 4 === 0) beat.current?.(60 / state.current.tempo);
      },
    });

    const hide = () => document.hidden && stop();
    document.addEventListener("visibilitychange", hide);
    return () => {
      small.removeEventListener("change", fit);
      document.removeEventListener("visibilitychange", hide);
      machine.current.close();
    };
  }, [clearLights, stop]);

  const togglePlay = () => {
    if (playing) return stop();
    setPlaying(true);
    machine.current.start();
  };

  const togglePad = (row, step) => {
    const on = !grid[row][step];
    setGrid(
      grid.map((line, r) =>
        r === row ? line.map((v, s) => (s === step ? on : v)) : line,
      ),
    );
    setPreset(null);
    if (on && !playing) machine.current.hit(TRACKS[row].id, step);
  };

  const load = (next) => {
    setGrid(toGrid(next));
    setTempo(next.tempo);
    setPreset(next.name);
  };

  const clear = () => {
    setGrid(TRACKS.map(() => Array(STEPS).fill(false)));
    setPreset(null);
  };

  const move = (event) => {
    const by = {
      ArrowUp: [-1, 0],
      ArrowDown: [1, 0],
      ArrowLeft: [0, -1],
      ArrowRight: [0, 1],
    }[event.key];
    if (!by) return;
    event.preventDefault();
    const { length } = state.current;
    const row = (focus[0] + by[0] + TRACKS.length) % TRACKS.length;
    const step = (focus[1] + by[1] + length) % length;
    setFocus([row, step]);
    pads.current
      .querySelector(`[data-row="${row}"][data-step="${step}"]`)
      .focus();
  };

  return (
    <div className="machine" role="group" aria-label="Beat machine">
      <div className="controls">
        <button type="button" className="play" onClick={togglePlay}>
          {playing ? (
            <Square size={16} fill="currentColor" />
          ) : (
            <Play size={16} fill="currentColor" />
          )}
          {playing ? "Stop" : "Play"}
        </button>
        <div className="presets">
          {PRESETS.map((item) => (
            <button
              type="button"
              key={item.name}
              aria-pressed={preset === item.name}
              onClick={() => load(item)}
            >
              {item.name}
            </button>
          ))}
          <button type="button" onClick={clear}>
            Clear
          </button>
        </div>
        <label className="tempo">
          <span>{tempo} bpm</span>
          <input
            type="range"
            min="70"
            max="140"
            value={tempo}
            aria-label="Tempo"
            aria-valuetext={`${tempo} beats per minute`}
            onChange={(e) => setTempo(Number(e.target.value))}
          />
        </label>
      </div>
      <div className="pads" ref={pads} onKeyDown={move}>
        {TRACKS.map((track, row) => (
          <div className={`track ${track.id}`} key={track.id}>
            <span>{track.name}</span>
            {grid[row].map((on, step) => (
              <button
                type="button"
                key={step}
                data-row={row}
                data-step={step}
                tabIndex={focus[0] === row && focus[1] === step ? 0 : -1}
                aria-pressed={on}
                aria-label={`${track.name}, step ${step + 1}`}
                onFocus={() => setFocus([row, step])}
                onClick={() => togglePad(row, step)}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
