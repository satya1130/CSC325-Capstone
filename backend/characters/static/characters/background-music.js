(() => {
  "use strict";

  // Chapter marks in the supplied 67:42 mix. Its first 22:34 sequence repeats 3x.
  // Each range is a complete song; seek within the FIRST cycle only.
  // Reusing the existing MP3 avoids committing duplicate audio to the repository.
  const TRACKS = [
    { title: "The Avengers Theme", start: 0, end: 118.975 },
    { title: "Iron Man 3 Theme", start: 118.975, end: 198.975 },
    { title: "Captain America: The First Avenger", start: 198.975, end: 316.975 },
    { title: "Thor: The Dark World", start: 316.975, end: 485.975 },
    { title: "Spider-Man Classic Theme", start: 485.975, end: 696.975 },
    { title: "X-Men '97 Theme", start: 696.975, end: 801.975 },
    { title: "Loki Theme – TVA", start: 801.975, end: 999.975 },
    { title: "Hooked on a Feeling – Guardians of the Galaxy", start: 999.975, end: 1148.975 },
    { title: "Black Panther – Wakanda", start: 1148.975, end: 1246.975 },
    { title: "Doctor Strange Theme", start: 1246.975, end: 1354.103 },
  ];
  const KEY = "marvelclash.music.shuffle.v1";
  const VOLUME_KEY = "marvelclash.music.volume";
  const ENABLED_KEY = "marvelclash.music.enabled";
  const audio = document.getElementById("background-music");
  const toggle = document.getElementById("music-toggle");
  const next = document.getElementById("music-next");
  const slider = document.getElementById("music-volume");
  const volumeDisplay = document.getElementById("music-volume-value");
  const nowPlaying = document.getElementById("music-now-playing");
  const status = document.getElementById("music-status");
  if (![audio, toggle, next, slider, volumeDisplay, nowPlaying, status].every(Boolean)) return;

  const read = key => { try { return localStorage.getItem(key); } catch { return null; } };
  const write = (key, value) => { try { localStorage.setItem(key, String(value)); } catch {} };
  const isIndex = x => Number.isInteger(x) && x >= 0 && x < TRACKS.length;
  const shuffleBag = previous => {
    const bag = TRACKS.map((_, index) => index);
    for (let i = bag.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [bag[i], bag[j]] = [bag[j], bag[i]];
    }
    // At the boundary between shuffle rounds, never play the same song twice.
    if (bag[0] === previous && bag.length > 1) [bag[0], bag[1]] = [bag[1], bag[0]];
    return bag;
  };
  const loadState = () => {
    try {
      const saved = JSON.parse(read(KEY));
      if (saved && isIndex(saved.current) && Array.isArray(saved.remaining) &&
          saved.remaining.every(isIndex) &&
          new Set(saved.remaining).size === saved.remaining.length &&
          !saved.remaining.includes(saved.current) &&
          Number.isFinite(saved.offset) && saved.offset >= 0 &&
          saved.offset < TRACKS[saved.current].end - TRACKS[saved.current].start) {
        return saved;
      }
    } catch { /* Storage absent, corrupt or blocked; begin fresh shuffle. */ }
    const bag = shuffleBag(null);
    return { current: bag.shift(), remaining: bag, offset: 0 };
  };
  let state = loadState();
  let enabled = read(ENABLED_KEY) === "true";
  const oldVolume = Number(read(VOLUME_KEY));
  const volume = read(VOLUME_KEY) !== null && Number.isFinite(oldVolume)
    ? Math.max(0, Math.min(100, oldVolume)) : 15;
  audio.volume = volume / 100;
  slider.value = String(volume);
  volumeDisplay.textContent = volume + "%";

  const track = () => TRACKS[state.current];
  const writeState = () => write(KEY, JSON.stringify(state));
  const note = message => { status.textContent = message; };
  const sync = () => {
    nowPlaying.textContent = "Now playing: " + track().title;
    const audible = enabled && !audio.paused && audio.volume > 0;
    toggle.textContent = !enabled ? "🔇 Music off" : audible ? "🔊 Music on" : "▶ Resume music";
    toggle.setAttribute("aria-pressed", String(enabled));
  };
  const seekToSong = () => {
    // Browsers may defer a seek until metadata loads; repeat on loadedmetadata.
    try { audio.currentTime = track().start + state.offset; } catch { /* wait for metadata */ }
  };
  const savePosition = () => {
    const t = audio.currentTime - track().start;
    if (Number.isFinite(t) && t >= 0 && t < track().end - track().start) {
      state.offset = t;
    }
    writeState();
  };
  const play = () => {
    if (!enabled || audio.volume === 0) { sync(); return; }
    seekToSong();
    // Do not await metadata before play(): synchronous gesture matters for Safari.
    const attempt = audio.play();
    if (attempt && typeof attempt.catch === "function") {
      attempt.catch(() => {
        if (enabled) note("Tap Resume music to allow sound in your browser.");
        sync();
      });
    }
    sync();
  };
  const skip = () => {
    const previous = state.current;
    if (!state.remaining.length) state.remaining = shuffleBag(previous);
    state.current = state.remaining.shift();
    state.offset = 0;
    writeState();
    seekToSong();
    sync();
    if (enabled && audio.volume > 0) play();
  };

  audio.addEventListener("loadedmetadata", () => {
    if (audio.duration && audio.duration < TRACKS.at(-1).end - 0.75) {
      enabled = false;
      audio.pause();
      note("This soundtrack does not match the shuffle timestamps.");
      write(ENABLED_KEY, false);
      sync();
      return;
    }
    seekToSong();
  });
  audio.addEventListener("timeupdate", () => {
    if (audio.currentTime >= track().end - 0.16) {
      skip();
    } else if (Math.floor(audio.currentTime) % 5 === 0) {
      savePosition();
    }
  });
  audio.addEventListener("ended", () => { if (enabled) skip(); });
  audio.addEventListener("play", () => { note(""); sync(); });
  audio.addEventListener("pause", sync);
  audio.addEventListener("error", () => {
    note("Soundtrack unavailable. Please try again later.");
    sync();
  });
  window.addEventListener("pagehide", savePosition);

  toggle.addEventListener("click", () => {
    // Retry browser-blocked or muted playback instead of turning it off.
    if (enabled && audio.paused) {
      if (audio.volume === 0) {
        audio.volume = 0.15;
        slider.value = "15";
        volumeDisplay.textContent = "15%";
        write(VOLUME_KEY, 15);
      }
      note("");
      play();
      return;
    }
    enabled = !enabled;
    write(ENABLED_KEY, enabled);
    if (enabled) { note(""); play(); }
    else { audio.pause(); savePosition(); note(""); }
    sync();
  });
  next.addEventListener("click", () => { skip(); });
  slider.addEventListener("input", () => {
    const value = Math.max(0, Math.min(100, Number(slider.value) || 0));
    audio.volume = value / 100;
    volumeDisplay.textContent = value + "%";
    write(VOLUME_KEY, value);
    if (!value) audio.pause();
    else if (enabled && audio.paused) play();
    sync();
  });

  // Restore shuffle position across normal Django page navigation.
  // Automatic resume may be browser-blocked until the visitor taps Resume music.
  seekToSong();
  writeState();
  sync();
  if (enabled) play();
})();
