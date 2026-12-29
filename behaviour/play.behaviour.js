// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Polycode Limited

// One journey: a visitor plays a whole game with the keyboard alone. The steps are in steps/play.js.

import { test } from "@playwright/test";
import { runSteps } from "./lib/steps.js";
import { playByKeyboard } from "./steps/play.js";

test("a visitor plays a whole game with the keyboard", async ({ page }, testInfo) => {
  test.setTimeout(120_000);
  await runSteps(page, testInfo, playByKeyboard);
});
