// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Polycode Limited

// One journey: a visitor plays a whole game on a phone, by touch. The steps are in steps/touch.js.

import { devices, test } from "@playwright/test";
import { runSteps } from "./lib/steps.js";
import { playByTouch } from "./steps/touch.js";

const { viewport, userAgent, deviceScaleFactor, isMobile, hasTouch } = devices["Pixel 7"];
test.use({ viewport, userAgent, deviceScaleFactor, isMobile, hasTouch });

test("a visitor plays a whole game on a phone by touch", async ({ page }, testInfo) => {
  test.setTimeout(120_000);
  await runSteps(page, testInfo, playByTouch);
});
