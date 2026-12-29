// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Polycode Limited

// The steps of the journey "play a whole game with a finger". Each touch goes through the browser, as from a real screen.

import { expect } from "@playwright/test";

const LONG = { timeout: 60_000 };

// Where the middle of the player's bat is on the court, from 0 at the top to 1 at the bottom, read from the picture.
const batPlace = (page) =>
  page.locator("#court").evaluate((canvas) => {
    const painter = canvas.getContext("2d");
    painter.fillStyle = getComputedStyle(canvas).getPropertyValue("--bat-you");
    const [red, green, blue] = [1, 3, 5].map((at) => Number.parseInt(painter.fillStyle.slice(at, at + 2), 16));
    const { data } = painter.getImageData(Math.round((22 / 400) * canvas.width), 0, 1, canvas.height);
    const rows = [];
    for (let row = 0; row < canvas.height; row++) if (data[row * 4] === red && data[row * 4 + 1] === green && data[row * 4 + 2] === blue) rows.push(row);
    return (rows[0] + rows.at(-1)) / 2 / canvas.height;
  });

// A finger on the screen. One session of the browser holds it from its first touch to its last.
async function withFinger(page, use) {
  const client = await page.context().newCDPSession(page);
  const touch = (type, ...touchPoints) => client.send("Input.dispatchTouchEvent", { type, touchPoints });
  await use(touch);
  await touch("touchEnd");
  await client.detach();
}

// The finger goes down on the court and moves to the place. Both are from 0 at the top to 1 at the bottom.
async function drag(page, from, to) {
  await page.locator("#court").scrollIntoViewIfNeeded();
  const box = await page.locator("#court").boundingBox();
  const at = (place) => ({ x: box.x + box.width / 2, y: box.y + box.height * place });
  const scrolled = await page.evaluate(() => scrollY);
  await withFinger(page, async (touch) => {
    await touch("touchStart", at(from));
    for (let part = 1; part <= 5; part++) await touch("touchMove", at(from + ((to - from) * part) / 5));
    // The bat is long, so its middle stops before the edge of the court.
    await expect.poll(() => batPlace(page)).toBeCloseTo(Math.min(0.89, Math.max(0.11, to)), 1);
    expect(await page.evaluate(() => scrollY), "the page does not scroll under the finger").toBe(scrolled);
  });
}

async function tap(page, name) {
  const button = page.getByRole("button", { name });
  await button.scrollIntoViewIfNeeded();
  const box = await button.boundingBox();
  await withFinger(page, (touch) => touch("touchStart", { x: box.x + box.width / 2, y: box.y + box.height / 2 }));
}

export const playByTouch = [
  {
    name: "Open the game on a phone",
    run: async (page) => {
      await page.goto("./");
      await expect(page.getByRole("button", { name: "Start" })).toBeInViewport();
    },
  },
  {
    name: "Start with a tap, and move the bat with a finger",
    run: async (page) => {
      await tap(page, "Start");
      await expect(page.getByRole("button", { name: "Pause" })).toBeVisible();
      await drag(page, 0.5, 0.1);
      await drag(page, 0.1, 0.7);
    },
  },
  {
    name: "Play to the final score by touch",
    run: async (page) => {
      await drag(page, 0.7, 1);
      await expect(page.getByRole("status")).toContainText("Final score", LONG);
      await expect(page.getByRole("button", { name: "Play again" })).toBeVisible();
    },
  },
];
