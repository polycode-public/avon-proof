// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Polycode Limited

// The steps of the journey "find who made the game".

import { expect } from "@playwright/test";

export const findTheMaker = [
  {
    name: "Open the game and go to the page about it",
    run: async (page) => {
      await page.goto("./");
      await page.getByRole("link", { name: "About this game" }).click();
      await expect(page.getByRole("heading", { level: 1 })).toHaveText("About Bat & Rally");
    },
  },
  {
    name: "Read the maker, the licence and that there is no link with another game",
    run: async (page) => {
      const main = page.getByRole("main");
      await expect(main).toContainText("Polycode Limited made this game");
      await expect(main).toContainText("has no link with the maker of another game");
      await expect(main.getByRole("link", { name: "GNU Affero General Public License, version 3" })).toBeVisible();
    },
  },
  {
    name: "Go back to the game",
    run: async (page) => {
      await page.getByRole("link", { name: "Play the game" }).click();
      await expect(page.getByRole("button", { name: "Start" })).toBeVisible();
    },
  },
];
