// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Polycode Limited

// Whole games, played by the rules alone.

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { BALL, BAT, COURT, newGame, step, TO_WIN } from "../../site/public/rules.js";

const FRAME = 1 / 60;
const HOUR = 3600;

// Numbers from 0 to 1 that are the same on each run.
function numbers(seed) {
  let state = seed;
  return () => {
    state = (state * 1103515245 + 12345) % 2147483648;
    return state / 2147483648;
  };
}

function play(player, seed) {
  const random = numbers(seed);
  const game = newGame(random);
  const events = [];
  let seconds = 0;
  while (!game.over && seconds < HOUR) {
    events.push(...step(game, player(game), FRAME, random));
    seconds += FRAME;
    assert.ok(game.player >= BAT.height / 2 && game.player <= COURT.height - BAT.height / 2, "the bat stays in the court");
    assert.ok(game.ball.y >= BALL.radius - 0.001 && game.ball.y <= COURT.height - BALL.radius + 0.001, "the ball stays between the walls");
  }
  return { game, events, seconds };
}

const seeds = Array.from({ length: 40 }, (_, index) => index + 1);
// Goes for the ball, and hits it with the end of the bat.
const good = ({ ball }) => ({ target: ball.y + 26 });
const still = () => ({});

describe("the rules", () => {
  it("bring each game to a final score", () => {
    for (const seed of seeds) {
      for (const player of [good, still]) {
        const { game, events } = play(player, seed);
        assert.equal(game.over, true, `seed ${seed}`);
        assert.equal(Math.max(game.you, game.them), TO_WIN);
        assert.equal(events.filter((event) => event === "won").length, game.you);
        assert.equal(events.filter((event) => event === "lost").length, game.them);
      }
    }
  });

  it("let a good player win, and a player who does nothing lose", () => {
    const wins = (player) => seeds.filter((seed) => play(player, seed).game.you === TO_WIN).length;
    assert.ok(wins(good) > seeds.length * 0.8, `a good player won ${wins(good)} of ${seeds.length}`);
    assert.ok(wins(still) < seeds.length * 0.1, `a player who does nothing won ${wins(still)} of ${seeds.length}`);
  });

  it("send the first ball where a bat that does not move meets it", () => {
    for (const seed of seeds) assert.ok(play(still, seed).game.longest >= 1, `seed ${seed}`);
  });

  it("make a game last between ten seconds and ten minutes", () => {
    for (const seed of seeds) {
      const { seconds } = play(good, seed);
      assert.ok(seconds > 10 && seconds < 600, `seed ${seed}: ${Math.round(seconds)} s`);
    }
  });

  it("move the bat by the keys, and stop it at the edge", () => {
    const game = newGame(numbers(1));
    step(game, { move: -1 }, 0.1);
    assert.ok(game.player < COURT.height / 2);
    step(game, { move: 1 }, 5);
    assert.equal(game.player, COURT.height - BAT.height / 2);
  });

  it("change nothing but the bats when the game is over", () => {
    const { game } = play(still, 3);
    const { you, them } = game;
    assert.deepEqual(step(game, { move: 1 }, 10), []);
    assert.deepEqual([game.you, game.them], [you, them]);
  });
});
