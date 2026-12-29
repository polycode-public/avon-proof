// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Polycode Limited

// One journey: a visitor with a wrong address finds the game. The steps are in steps/site.js.

import { test } from "@playwright/test";
import { runSteps } from "./lib/steps.js";
import { findTheGame } from "./steps/site.js";

test("a visitor finds the way to the game", async ({ page }, testInfo) => {
  await runSteps(page, testInfo, findTheGame);
});
