// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Polycode Limited

// One journey: a visitor finds who made the game and under which licence. The steps are in steps/about.js.

import { test } from "@playwright/test";
import { runSteps } from "./lib/steps.js";
import { findTheMaker } from "./steps/about.js";

test("a visitor finds who made the game", async ({ page }, testInfo) => {
  await runSteps(page, testInfo, findTheMaker);
});
