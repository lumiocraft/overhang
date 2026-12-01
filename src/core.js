// Pure game rules for Lumio Stack. No DOM, no timers. Works in browsers and Node.
(function (root) {
  "use strict";

  function Game(opts) {
    opts = opts || {};
    this.field = opts.field || 400;      // playfield width in px
    this.startW = opts.startW || 200;    // width of the first block
    this.tol = opts.tol === undefined ? 5 : opts.tol; // px that count as "perfect"
    this.reset();
  }

  Game.prototype.reset = function () {
    this.blocks = [{ x: (this.field - this.startW) / 2, w: this.startW }];
    this.level = 0;       // blocks placed after the base
    this.combo = 0;
    this.bestCombo = 0;
    this.score = 0;
    this.over = false;
    this.t = 0;
    this.cuts = [];
    this.curW = this.startW;
  };

  Game.prototype.top = function () { return this.blocks[this.blocks.length - 1]; };

  // Speed in px per second rises with the level, capped so it stays playable.
  Game.prototype.speed = function () { return Math.min(210 + this.level * 11, 560); };

  Game.prototype.tick = function (dt) { if (!this.over) this.t += dt * this.speed(); };

  // Ping-pong position of the moving block across the field.
  Game.prototype.x = function () {
    var range = this.field - this.curW;
    if (range <= 0) return 0;
    var u = this.t % (2 * range);
    return u < range ? u : 2 * range - u;
  };

  Game.prototype.drop = function () { return this.dropAt(this.x()); };

  // Place the moving block at x. Returns {perfect, cut, over}.
  Game.prototype.dropAt = function (x) {
    if (this.over) return { perfect: false, cut: null, over: true };
    var prev = this.top(), w = this.curW;
    var left = Math.max(x, prev.x), right = Math.min(x + w, prev.x + prev.w);
    var ov = right - left;
    if (ov <= 0) {
      this.over = true;
      this.cuts.push({ x: x, w: w });
      return { perfect: false, cut: { x: x, w: w }, over: true };
    }
    var perfect = Math.abs(x - prev.x) <= this.tol && Math.abs(w - prev.w) < 0.001;
    var nb, cut = null;
    if (perfect) {
      this.combo++;
      var grow = this.combo >= 3 ? 4 : 0;
      var nw = Math.min(prev.w + grow, this.startW);
      var nx = Math.min(Math.max(prev.x - (nw - prev.w) / 2, 0), this.field - nw);
      nb = { x: nx, w: nw };
      this.score += 2 + Math.min(this.combo, 8);
    } else {
      this.combo = 0;
      nb = { x: left, w: ov };
      var cw = w - ov;
      if (cw > 0.001) { cut = { x: x < prev.x ? x : right, w: cw }; this.cuts.push(cut); }
      this.score += 1;
    }
    if (this.combo > this.bestCombo) this.bestCombo = this.combo;
    this.blocks.push(nb);
    this.level++;
    this.curW = nb.w;
    // Keep the ping-pong phase continuous when the range shrinks.
    this.t = this.t % Math.max(2 * (this.field - this.curW), 1);
    return { perfect: perfect, cut: cut, over: false };
  };

  var api = { Game: Game };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.LumioStack = api;
})(typeof self !== "undefined" ? self : this);
