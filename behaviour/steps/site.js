// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Polycode Limited

// The steps of the journey "find the way to the game".

import { expect } from "@playwright/test";

export const findTheGame = [
  {
    name: "Open an address that has no page",
    run: async (page) => {
      await page.goto("./no-such-page");
      await expect(page.getByRole("heading", { level: 1 })).toHaveText("There is no page at this address");
    },
  },
  {
    name: "Go to the game",
    run: async (page) => {
      await page.getByRole("link", { name: "Go to the game" }).click();
      await expect(page.getByRole("heading", { level: 1 })).toHaveText("Bat & Rally");
    },
  },
];
