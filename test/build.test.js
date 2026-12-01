const test = require("node:test");
const assert = require("node:assert");
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");

test("single-file build has no external scripts and no network URLs", () => {
  execFileSync("node", ["scripts/build.js"], { stdio: "pipe" });
  const html = fs.readFileSync("dist/lumio-stack.html", "utf8");
  assert.ok(!/<script src=/.test(html));
  assert.ok(!/https?:\/\//.test(html));
  assert.ok(html.includes("LumioStack"));
});
