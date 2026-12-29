// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Polycode Limited

// The rules of the game, with no page and no clock, so that a test can play a whole game in a moment. The player has the
// bat on the left. Lengths are in units of the court, and times are in seconds.

export const COURT = { width: 400, height: 300 };
export const BAT = { width: 12, height: 64, inset: 16 };
export const BALL = { radius: 8 };
export const TO_WIN = 5;

const SPEED = { serve: 210, gain: 1.06, most: 520, keys: 330, pointer: 900, computer: 175 };
const STEEPEST = Math.PI / 3.6;
const WAIT = 0.9;
const LONGEST_STEP = 1 / 240;

const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
const toward = (from, to, most) => from + clamp(to - from, -most, most);
const inCourt = (y) => clamp(y, BAT.height / 2, COURT.height - BAT.height / 2);
const middle = COURT.height / 2;

// `side` is -1 for the player and 1 for the computer: the side that the ball goes to.
function serve(game, side, steepest, random) {
  const angle = (random() * 2 - 1) * steepest;
  game.ball = { x: COURT.width / 2, y: middle, dx: side * SPEED.serve * Math.cos(angle), dy: SPEED.serve * Math.sin(angle) };
  game.rally = 0;
  game.wait = WAIT;
  game.aim = 0;
}

export function newGame(random = Math.random) {
  const game = { player: middle, computer: middle, you: 0, them: 0, longest: 0, over: false };
  // The first ball is flat enough to meet a bat that does not move yet.
  serve(game, -1, 0.12, random);
  return game;
}

function moveBats(game, { move = 0, target }, seconds) {
  const wanted = move === 0 && target !== undefined ? toward(game.player, target, SPEED.pointer * seconds) : game.player + move * SPEED.keys * seconds;
  game.player = inCourt(wanted);
  const { ball } = game;
  // The computer goes for the ball when it comes, and back to the middle when it leaves.
  const goal = ball.dx > 0 ? ball.y + game.aim : middle;
  game.computer = inCourt(toward(game.computer, goal, SPEED.computer * seconds));
}

function bounce(game, side, random) {
  const { ball } = game;
  const bat = side < 0 ? game.player : game.computer;
  const face = side < 0 ? BAT.inset + BAT.width : COURT.width - BAT.inset - BAT.width;
  const past = (ball.x - face) * side + BALL.radius;
  const reach = BAT.height / 2 + BALL.radius;
  if (Math.sign(ball.dx) !== side || past < 0 || past > BAT.width + BALL.radius || Math.abs(ball.y - bat) > reach) return false;
  // Where the ball meets the bat sets its way: straight from the middle, steep from an end.
  const angle = ((ball.y - bat) / reach) * STEEPEST;
  const speed = Math.min(SPEED.most, Math.hypot(ball.dx, ball.dy) * SPEED.gain);
  ball.dx = -side * speed * Math.cos(angle);
  ball.dy = speed * Math.sin(angle);
  ball.x = face - side * BALL.radius;
  game.rally += 1;
  game.longest = Math.max(game.longest, game.rally);
  // The computer aims with another part of its bat each time, so its balls have different ways.
  game.aim = (random() * 2 - 1) * BAT.height * 0.45;
  return true;
}

function moveBall(game, seconds, random) {
  const { ball } = game;
  ball.x += ball.dx * seconds;
  ball.y += ball.dy * seconds;
  const low = BALL.radius;
  const high = COURT.height - BALL.radius;
  if ((ball.y < low && ball.dy < 0) || (ball.y > high && ball.dy > 0)) {
    ball.y = clamp(ball.y, low, high);
    ball.dy = -ball.dy;
    return "wall";
  }
  if (bounce(game, -1, random) || bounce(game, 1, random)) return "bat";
  if (ball.x > -BALL.radius && ball.x < COURT.width + BALL.radius) return undefined;
  const lost = ball.x < 0;
  if (lost) game.them += 1;
  else game.you += 1;
  game.over = Math.max(game.you, game.them) === TO_WIN;
  // The side that lost the point gets the next ball.
  serve(game, lost ? -1 : 1, 0.6, random);
  return lost ? "lost" : "won";
}

// Moves the game on and gives what happened, in order: "bat", "wall", "won" (a point for the player) and "lost".
// `move` is -1 for up, 1 for down and 0 for neither. `target` is the height that a finger or a mouse points at.
export function step(game, input, seconds, random = Math.random) {
  const events = [];
  for (let left = seconds; left > 0; left -= LONGEST_STEP) {
    const now = Math.min(left, LONGEST_STEP);
    moveBats(game, input, now);
    if (game.over) continue;
    if (game.wait > 0) {
      game.wait -= now;
      continue;
    }
    const event = moveBall(game, now, random);
    if (event) events.push(event);
  }
  return events;
}
