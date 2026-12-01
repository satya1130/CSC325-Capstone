(() => {
  "use strict";
  const audio = document.getElementById("background-music");
  const button = document.getElementById("music-toggle");
  const slider = document.getElementById("music-volume");
  const output = document.getElementById("music-volume-value");
  if (!audio || !button || !slider || !output) return;
  const read = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
  const write = (key, value) => { try { localStorage.setItem(key, String(value)); } catch {} };
  const saved = read("marvelclash.music.volume");
  const volume = saved !== null && Number.isFinite(Number(saved)) ? Math.max(0, Math.min(100, Number(saved))) : 15;
  let enabled = read("marvelclash.music.enabled") === "true";
  audio.volume = volume / 100;
  slider.value = String(volume);
  output.textContent = volume + "%";
  const sync = () => {
    const playing = !audio.paused && !audio.muted && audio.volume > 0;
    button.textContent = playing ? "🔊 Music on" : "🔇 Music off";
    button.setAttribute("aria-pressed", String(playing));
  };
  const start = async () => {
    if (!enabled || audio.volume === 0) return;
    try { await audio.play(); } catch {}
    sync();
  };
  const restore = () => {
    const time = Number(read("marvelclash.music.position"));
    if (Number.isFinite(time) && time > 0 && time < audio.duration) audio.currentTime = time;
  };
  audio.addEventListener("loadedmetadata", restore, {once:true});
  audio.addEventListener("play", sync);
  audio.addEventListener("pause", sync);
  audio.addEventListener("error", sync);
  window.addEventListener("pagehide", () => {
    if (audio.readyState > 0) write("marvelclash.music.position", audio.currentTime);
  });
  button.addEventListener("click", () => {
    if (!audio.paused) {
      enabled = false;
      audio.pause();
    } else {
      enabled = true;
      if (audio.volume === 0) {
        audio.volume = 0.15;
        slider.value = "15";
        output.textContent = "15%";
        write("marvelclash.music.volume", 15);
      }
      start();
    }
    write("marvelclash.music.enabled", enabled);
    sync();
  });
  slider.addEventListener("input", () => {
    const next = Number(slider.value);
    audio.volume = next / 100;
    output.textContent = next + "%";
    write("marvelclash.music.volume", next);
    if (next === 0) audio.pause();
    else if (enabled) start();
    sync();
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest("#music-controls") && enabled && audio.paused) start();
  });
  sync();
  if (enabled) start();
})();
