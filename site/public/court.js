// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Polycode Limited

// Draws the court: an evening garden with two rounded bats and a glowing ball. The colours are in style.css.

import { BALL, BAT, COURT } from "./rules.js";

const TRAIL = 9;

export function courtOf(canvas) {
  const draw = canvas.getContext("2d");
  const style = getComputedStyle(canvas);
  const colour = (name) => style.getPropertyValue(`--${name}`).trim();
  const colours = { near: colour("court"), far: colour("court-far"), line: colour("line"), you: colour("bat-you"), them: colour("bat-them"), ball: colour("ball") };
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let trail = [];

  function ground() {
    draw.fillStyle = colours.near;
    draw.fillRect(0, 0, COURT.width, COURT.height);
    // Mown stripes, and a round pond in the middle where each ball starts.
    draw.fillStyle = colours.far;
    for (let x = 0; x < COURT.width; x += 80) draw.fillRect(x, 0, 40, COURT.height);
    draw.strokeStyle = colours.line;
    draw.lineWidth = 3;
    for (const radius of [26, 38]) {
      draw.beginPath();
      draw.arc(COURT.width / 2, COURT.height / 2, radius, 0, Math.PI * 2);
      draw.stroke();
    }
  }

  function bat(left, centre, fill) {
    draw.fillStyle = fill;
    draw.beginPath();
    draw.roundRect(left, centre - BAT.height / 2, BAT.width, BAT.height, BAT.width / 2);
    draw.fill();
  }

  function dot({ x, y }, radius, strength) {
    draw.globalAlpha = strength;
    draw.fillStyle = colours.ball;
    draw.beginPath();
    draw.arc(x, y, radius, 0, Math.PI * 2);
    draw.fill();
    draw.globalAlpha = 1;
  }

  return function show(game) {
    draw.setTransform(canvas.width / COURT.width, 0, 0, canvas.height / COURT.height, 0, 0);
    ground();
    bat(BAT.inset, game.player, colours.you);
    bat(COURT.width - BAT.inset - BAT.width, game.computer, colours.them);
    if (game.over) return;
    const { x, y } = game.ball;
    trail = calm.matches || game.wait > 0 ? [] : [...trail, { x, y }].slice(-TRAIL);
    for (const [index, spot] of trail.entries()) dot(spot, BALL.radius * (0.3 + (0.6 * index) / TRAIL), 0.05 + (0.25 * index) / TRAIL);
    dot({ x, y }, BALL.radius, 1);
  };
}
