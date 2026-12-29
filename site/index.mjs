// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Polycode Limited

// The site on AWS: the function behind the HTTP API of infra/stacks/site.mjs.

import { answer } from "./pages.mjs";

export async function handler({ rawPath, requestContext }) {
  const { status, headers, body } = answer(requestContext.http.method, rawPath);
  return { statusCode: status, headers, body };
}
