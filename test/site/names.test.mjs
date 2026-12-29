// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Polycode Limited

// The site uses nothing of another game. The test reads each file of site/, and with BASE_URL each live page too.

import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { extname } from "node:path";
import { describe, it } from "node:test";

const NAMES = /pong|atari/i;
// Text alone: a picture, a sound or a typeface of another maker cannot be in one of these with nobody seeing it.
const KINDS = new Set([".css", ".html", ".js", ".mjs", ".svg"]);
// The addresses of others that the site names, but for this machine. A page links to the first three, and the last names the form of a picture.
const ADDRESSES = new Set(["https://www.gnu.org/licenses/agpl-3.0.html", "https://github.com/polycode-public/avon-proof", "https://github.com/polycode-public/avon-proof/issues", "http://www.w3.org/2000/svg"]);

const site = new URL("../../site/", import.meta.url);
const paths = readdirSync(site, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => `${entry.parentPath}/${entry.name}`);
const files = paths.map((path) => ({ path, text: readFileSync(path, "utf8") }));
const isOwn = (path) => !path.endsWith("/accessibility.html");

describe("the site", () => {
  it("has files, and each one is text", () => {
    assert.ok(files.length > 5);
    assert.deepEqual(paths.filter((path) => !KINDS.has(extname(path))), []);
  });

  it("does not use the name of another game or of its maker", () => {
    assert.deepEqual(files.filter(({ path, text }) => NAMES.test(path.slice(path.indexOf("/site/"))) || NAMES.test(text)).map(({ path }) => path), []);
  });

  it("says in each file that Polycode made it, and under which licence", () => {
    const silent = files.filter(({ path, text }) => isOwn(path) && !(text.includes("Copyright (C) 2026 Polycode Limited") && text.includes("SPDX-License-Identifier: AGPL-3.0-only")));
    assert.deepEqual(silent.map(({ path }) => path), []);
  });

  it("names no other address than those of the list", () => {
    const named = files.filter(({ path }) => isOwn(path)).flatMap(({ text }) => text.match(/https?:\/\/[^\s"'`<)]+/g) ?? []);
    assert.deepEqual(named.filter((address) => !ADDRESSES.has(address) && !/^http:\/\/(localhost|127\.0\.0\.1)\b/.test(address)), []);
  });
});

describe("the live site", { skip: process.env.BASE_URL ? false : "BASE_URL gives no address" }, () => {
  const shown = paths.filter((path) => path.includes("/public/") && !path.endsWith("/404.html")).map((path) => path.split("/").at(-1));

  it("serves the files of this commit and none of the names", async () => {
    for (const name of shown) {
      const response = await fetch(new URL(name, process.env.BASE_URL));
      const text = await response.text();
      assert.equal(response.status, 200, name);
      assert.equal(text, readFileSync(new URL(`public/${name}`, site), "utf8"), `${name} is another version`);
      assert.doesNotMatch(text, NAMES);
    }
  });

  it("lets the browser load nothing from another address", async () => {
    const { headers } = await fetch(process.env.BASE_URL);
    assert.match(headers.get("content-security-policy"), /^default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self';/);
    assert.equal(headers.get("set-cookie"), null);
  });
});
