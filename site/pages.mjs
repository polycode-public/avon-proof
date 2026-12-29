// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Polycode Limited

// The answer to a request, the same on this machine (server.js) and on AWS (index.mjs). Each file of public/ has the
// address of its name, and "/" is index.html.

import { readdirSync, readFileSync } from "node:fs";
import { extname } from "node:path";

const TYPES = new Map([
  [".html", "text/html; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".svg", "image/svg+xml"],
  [".txt", "text/plain; charset=utf-8"],
]);

const HEADERS = {
  "cache-control": "no-cache",
  // The site loads nothing from another address, and no other site can put it in a frame.
  "content-security-policy":
    "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
  "referrer-policy": "no-referrer",
  "strict-transport-security": "max-age=31536000",
  "x-content-type-options": "nosniff",
};

const folder = new URL("public/", import.meta.url);
const files = new Map(
  readdirSync(folder).map((name) => [`/${name}`, { type: TYPES.get(extname(name)), body: readFileSync(new URL(name, folder), "utf8") }]),
);

export function answer(method, path) {
  if (method !== "GET" && method !== "HEAD") return { status: 405, headers: { ...HEADERS, allow: "GET, HEAD" }, body: "" };
  const found = files.get(path === "/" ? "/index.html" : path);
  const { type, body } = found ?? files.get("/404.html");
  return { status: found ? 200 : 404, headers: { ...HEADERS, "content-type": type }, body: method === "HEAD" ? "" : body };
}
