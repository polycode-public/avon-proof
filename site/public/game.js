// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Polycode Limited

// The page of the game: the clock, the keys, the finger, the button and the words. The rules are in rules.js.

import { courtOf } from "./court.js";
import { COURT, newGame, step } from "./rules.js";
import { soundsOf } from "./sound.js";

const KEYS = new Map([
  ["ArrowUp", -1],
  ["KeyW", -1],
  ["ArrowDown", 1],
  ["KeyS", 1],
]);
// A frame that comes late, such as after another tab, moves the game by this many seconds at most.
const LATE = 0.05;

const find = (id) => document.getElementById(id);
const canvas = find("court");
const button = find("play");
const soundButton = find("sound");
const sounds = soundsOf();
const show = courtOf(canvas);

const held = new Set();
const input = { move: 0, target: undefined };
let game = newGame();
let running = false;
let before = 0;

function write(id, text) {
  const element = find(id);
  if (element.textContent !== String(text)) element.textContent = text;
}

function say(events) {
  write("you", game.you);
  write("them", game.them);
  write("longest", game.longest);
  const score = `You ${game.you}, computer ${game.them}.`;
  if (game.over) write("status", `Final score: ${score} ${game.you > game.them ? "You win!" : "The computer wins."}`);
  else if (events.includes("won")) write("status", `Your point. ${score}`);
  else if (events.includes("lost")) write("status", `A point to the computer. ${score}`);
}

function frame(now) {
  if (!running) return;
  const events = step(game, input, Math.min(LATE, Math.max(0, now - before) / 1000));
  before = now;
  if (soundButton.ariaPressed === "true") for (const event of events) sounds.play(event);
  say(events);
  show(game);
  if (game.over) stop("Play again");
  else requestAnimationFrame(frame);
}

function stop(next) {
  running = false;
  button.textContent = next;
}

function start() {
  if (game.over) game = newGame();
  running = true;
  button.textContent = "Pause";
  write("status", "The game is on.");
  say([]);
  requestAnimationFrame((now) => {
    before = now;
    frame(now);
  });
}

function pause() {
  stop("Go on");
  write("status", `The game waits. You ${game.you}, computer ${game.them}.`);
}

button.addEventListener("click", () => (running ? pause() : start()));

// The sound is off until the visitor asks for it.
soundButton.addEventListener("click", () => {
  const on = soundButton.ariaPressed !== "true";
  soundButton.ariaPressed = String(on);
  if (on) {
    sounds.open();
    sounds.play("bat");
  }
});

function press(event) {
  const move = KEYS.get(event.code);
  if (!move || !running || event.ctrlKey || event.metaKey || event.altKey) return;
  // The arrows move the bat, and do not scroll the page while a game is on.
  event.preventDefault();
  held.add(event.code);
  input.move = move;
  input.target = undefined;
}

function release({ code }) {
  held.delete(code);
  input.move = KEYS.get([...held].at(-1)) ?? 0;
}

// A finger or a mouse on the court gives the height that the bat goes to. A finger that leaves the court keeps the bat.
function point(event) {
  const { top, height } = canvas.getBoundingClientRect();
  input.target = ((event.clientY - top) / height) * COURT.height;
}

canvas.addEventListener("pointerdown", (event) => {
  canvas.setPointerCapture(event.pointerId);
  point(event);
});
canvas.addEventListener("pointermove", point);
addEventListener("keydown", press);
addEventListener("keyup", release);
addEventListener("blur", () => {
  held.clear();
  input.move = 0;
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden && running) pause();
});

show(game);
