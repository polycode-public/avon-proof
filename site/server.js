// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Polycode Limited

// The site on this machine: node site/server.js, and PORT for another port.

import { createServer } from "node:http";
import { answer } from "./pages.mjs";

const server = createServer((request, response) => {
  const { status, headers, body } = answer(request.method, new URL(request.url, "http://localhost").pathname);
  response.writeHead(status, headers);
  response.end(body);
});

server.listen(Number(process.env.PORT ?? 3000), "127.0.0.1", () => console.log(`http://127.0.0.1:${server.address().port}/`));
