const test = require("node:test");
const assert = require("node:assert");
const { Game } = require("../src/core.js");

const g0 = () => new Game({ field: 400, startW: 200, tol: 5 });

test("base block is centred", () => {
  const g = g0();
  assert.deepStrictEqual(g.top(), { x: 100, w: 200 });
});

test("a clean drop is perfect, keeps width, scores and builds combo", () => {
  const g = g0();
  const r = g.dropAt(100);
  assert.ok(r.perfect && !r.over);
  assert.strictEqual(g.top().w, 200);
  assert.strictEqual(g.combo, 1);
  assert.strictEqual(g.score, 3);
});

test("within tolerance snaps to the block below", () => {
  const g = g0();
  g.dropAt(104);
  assert.strictEqual(g.top().x, 100);
});

test("offset drop cuts the overhang and narrows the block", () => {
  const g = g0();
  const r = g.dropAt(130);
  assert.ok(!r.perfect && !r.over);
  assert.deepStrictEqual(g.top(), { x: 130, w: 170 });
  assert.deepStrictEqual(r.cut, { x: 300, w: 30 });
  assert.strictEqual(g.combo, 0);
});

test("left overhang is cut on the left", () => {
  const g = g0();
  const r = g.dropAt(60);
  assert.deepStrictEqual(g.top(), { x: 100, w: 160 });
  assert.deepStrictEqual(r.cut, { x: 60, w: 40 });
});

test("a complete miss ends the game", () => {
  const g = g0();
  const r = g.dropAt(310 - 5 + 0);
  assert.ok(r.over && g.over);
  assert.strictEqual(g.dropAt(100).over, true);
});

test("third perfect in a row regrows the block, capped at start width", () => {
  const g = g0();
  g.dropAt(130); // width 170, x 130
  g.dropAt(130); g.dropAt(130);
  assert.strictEqual(g.top().w, 170);
  g.dropAt(130);
  assert.strictEqual(g.top().w, 174);
  for (let i = 0; i < 20; i++) g.dropAt(g.top().x);
  assert.strictEqual(g.top().w, 200);
  assert.ok(g.top().x >= 0 && g.top().x + g.top().w <= 400);
});

test("moving block ping-pongs inside the field and speeds up", () => {
  const g = g0();
  const s0 = g.speed();
  for (let i = 0; i < 500; i++) {
    g.tick(0.016);
    const x = g.x();
    assert.ok(x >= 0 && x <= 200);
  }
  for (let i = 0; i < 100; i++) g.dropAt(g.top().x);
  assert.ok(g.speed() > s0 && g.speed() <= 560);
});
