"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const SCRIPT = fs.readFileSync(path.join(__dirname, "background-music.js"), "utf8");

class Fake {
  constructor() { this.listeners = {}; this.textContent = ""; this.value = ""; this.attrs = {}; }
  addEventListener(event, handler) { (this.listeners[event] ??= []).push(handler); }
  dispatch(event) { (this.listeners[event] ?? []).forEach(cb => cb({ target: this })); }
  setAttribute(key, value) { this.attrs[key] = value; }
}
class FakeAudio extends Fake {
  constructor() {
    super();
    this.currentTime = 0; this.volume = 0; this.paused = true;
    this.duration = 4062.38; this.readyState = 1; this.rejectNext = false;
  }
  play() {
    if (this.rejectNext) { this.rejectNext = false; return Promise.reject(Error("autoplay rejected")); }
    this.paused = false; this.dispatch("play"); return Promise.resolve();
  }
  pause() { this.paused = true; this.dispatch("pause"); }
}
const IDS = ["background-music", "music-toggle", "music-next", "music-volume",
  "music-volume-value", "music-now-playing", "music-status"];
function environment(storage = new Map(), options = {}) {
  const elements = Object.fromEntries(IDS.map(id => [id, id === "background-music" ? new FakeAudio() : new Fake()]));
  Object.assign(elements["background-music"], options.audio || {});
  const localStorage = {
    getItem: key => storage.has(key) ? storage.get(key) : null,
    setItem: (key, value) => storage.set(key, value),
  };
  const window = new Fake();
  const document = { getElementById: id => elements[id] };
  vm.runInNewContext(SCRIPT, { document, window, localStorage, Math, Number, JSON, Set, String }, { timeout: 3000 });
  return {
    elements, storage, window, audio: elements["background-music"],
    click(id) { elements[id].dispatch("click"); },
    input(value) { elements["music-volume"].value = String(value); elements["music-volume"].dispatch("input"); },
    state() { return JSON.parse(storage.get("marvelclash.music.shuffle.v1")); },
  };
}

test("music is OFF by default with 15% volume and ten-track shuffle bag", () => {
  const app = environment();
  assert.equal(app.audio.paused, true);
  assert.equal(app.audio.volume, .15);
  assert.equal(app.elements["music-volume-value"].textContent, "15%");
  assert.ok(app.elements["music-now-playing"].textContent.startsWith("Now playing: "));
  assert.equal(app.state().remaining.length, 9);
});
test("toggle enables/disables and saves the chosen volume", () => {
  const app = environment();
  app.click("music-toggle");
  assert.equal(app.audio.paused, false);
  assert.equal(app.storage.get("marvelclash.music.enabled"), "true");
  app.input(32);
  assert.equal(app.audio.volume, .32);
  assert.equal(app.storage.get("marvelclash.music.volume"), "32");
  app.click("music-toggle");
  assert.equal(app.audio.paused, true);
  assert.equal(app.storage.get("marvelclash.music.enabled"), "false");
});
test("all ten different tracks play once per shuffle, avoiding immediate repeats", () => {
  const app = environment();
  const observed = [app.state().current];
  for (let i = 0; i < 19; i++) { app.click("music-next"); observed.push(app.state().current); }
  assert.equal(new Set(observed.slice(0, 10)).size, 10);
  assert.equal(new Set(observed.slice(10, 20)).size, 10);
  assert.notEqual(observed[9], observed[10]);
});
test("song-end chapter timestamp automatically advances the playlist", () => {
  const app = environment();
  app.click("music-toggle");
  const old = app.state();
  const ends = [118.975, 198.975, 316.975, 485.975, 696.975, 801.975, 999.975, 1148.975, 1246.975, 1354.103];
  app.audio.currentTime = ends[old.current] - 0.05;
  app.audio.dispatch("timeupdate");
  assert.notEqual(app.state().current, old.current);
  assert.equal(app.state().offset, 0);
  assert.equal(app.audio.paused, false);
});
test("page navigation retains current song, remaining shuffle order, position and volume", () => {
  const storage = new Map();
  const first = environment(storage);
  first.click("music-toggle");
  first.input(27);
  const old = first.state();
  const starts = [0, 118.975, 198.975, 316.975, 485.975, 696.975, 801.975, 999.975, 1148.975, 1246.975];
  first.audio.currentTime = starts[old.current] + 12;
  first.window.dispatch("pagehide");
  const restored = environment(storage);
  assert.equal(restored.state().current, old.current);
  assert.equal(restored.state().remaining.length, 9);
  assert.ok(Math.abs(restored.state().offset - 12) < .05);
  assert.equal(restored.audio.volume, .27);
});
test("blocked autoplay allows an explicit retry without losing enabled preference", async () => {
  const app = environment(new Map(), { audio: { rejectNext: true } });
  app.click("music-toggle");
  await new Promise(r => setImmediate(r));
  assert.equal(app.storage.get("marvelclash.music.enabled"), "true");
  assert.equal(app.audio.paused, true);
  app.click("music-toggle");
  assert.equal(app.audio.paused, false);
  assert.equal(app.storage.get("marvelclash.music.enabled"), "true");
});
