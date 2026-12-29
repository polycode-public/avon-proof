// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Polycode Limited

// The steps of the journey "play a whole game with the keyboard". No step uses a mouse.

import { expect } from "@playwright/test";

const LONG = { timeout: 60_000 };
const status = (page) => page.getByRole("status");

export const playByKeyboard = [
  {
    name: "Open the game",
    run: async (page) => {
      await page.goto("./");
      await expect(page.getByRole("heading", { level: 1 })).toHaveText("Bat & Rally");
      await expect(status(page)).toHaveText("The first to 5 points wins.");
    },
  },
  {
    name: "Start, turn the sound on and return the first ball",
    run: async (page) => {
      const start = page.getByRole("button", { name: "Start" });
      for (let presses = 0; presses < 5 && !(await start.evaluate((element) => element === document.activeElement)); presses++) await page.keyboard.press("Tab");
      await expect(start).toBeFocused();
      await page.keyboard.press("Enter");
      // The game goes on while the visitor turns the sound on.
      await page.keyboard.press("Tab");
      await page.keyboard.press("Enter");
      await expect(page.getByRole("button", { name: "Sound" })).toHaveAttribute("aria-pressed", "true");
      await page.keyboard.press("Shift+Tab");
      await expect(page.locator("#longest")).not.toHaveText("0", LONG);
    },
  },
  {
    name: "Play to the final score",
    run: async (page) => {
      // The bat goes to the bottom and stays there, so the computer wins soon.
      await page.keyboard.down("ArrowDown");
      await expect(status(page)).toContainText("Final score", LONG);
      await page.keyboard.up("ArrowDown");
      await expect(status(page)).toHaveText(/^Final score: You \d, computer \d\. (You win!|The computer wins\.)$/);
    },
  },
  {
    name: "Play again",
    run: async (page) => {
      await expect(page.getByRole("button", { name: "Play again" })).toBeFocused();
      await page.keyboard.press("Enter");
      await expect(page.locator("#you")).toHaveText("0");
      await expect(page.locator("#them")).toHaveText("0");
    },
  },
  {
    name: "Pause the game",
    run: async (page) => {
      await page.keyboard.press("Enter");
      await expect(status(page)).toContainText("The game waits.");
      await expect(page.getByRole("button", { name: "Go on" })).toBeVisible();
    },
  },
];
