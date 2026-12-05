# Marvel Clash — Background Music Shuffle (PR #116)

> **Status:** PR #116 merged December 1, 2026; CI/CD passed on the December 1 main revision, including shuffle tests and soundtrack duration validation. Production browser playback and reuse permissions have not been independently verified. Based on the user-provided `Marvel Lofi Themes | 1 Hour Mix` MP3, whose embedded chapter tags identify the songs listed below.

## Why the mix is chaptered

The supplied MP3 is about **67 minutes 42 seconds** long (`4062.380` seconds). Its chapter metadata lists **10 original tracks**; the initial arrangement runs from 0:00 through approximately **22:34.103**, and the recording then repeats that arrangement twice. The final chapter metadata runs to the end of the entire file, so for shuffle purposes the first **Doctor Strange** track is bounded at **1354.103 seconds** instead of 4061.975 seconds.

| # | Chapter title in source | Start (seconds) | End (seconds) |
| --- | --- | ---: | ---: |
| 1 | The Avengers Theme | 0.000 | 118.975 |
| 2 | Iron Man 3 - Theme | 118.975 | 198.975 |
| 3 | Captain America: The First Avenger Theme | 198.975 | 316.975 |
| 4 | Thor: The Dark World Theme | 316.975 | 485.975 |
| 5 | Spider-Man Classic Theme | 485.975 | 696.975 |
| 6 | X-Men '97 Theme | 696.975 | 801.975 |
| 7 | Loki Theme - TVA | 801.975 | 999.975 |
| 8 | Hooked On A Feeling - Guardians Of The Galaxy | 999.975 | 1148.975 |
| 9 | Black Panther Theme - Wakanda | 1148.975 | 1246.975 |
| 10 | Dr Strange Theme | 1246.975 | **1354.103** |

**Note:** Source timestamps are accurate to the supplied MP3's chapter markers and the repeated-sequence boundary. A transcoded or replacement MP3 should be checked against these marks before release. The audio file already committed to Aryan's feature branch is retained; the user's larger uploaded source is not separately added to GitHub.

## Player behavior

- By default the soundtrack is **OFF**, and the starting volume is **15%** when it is enabled for the first time.
- The player chooses a **random song**, plays it from the beginning to the specified end timestamp, then chooses the next unused song in a shuffled bag of all 10.
- After 10 songs, it reshuffles; the new first song is never the same as the previous last song.
- The shared navigation includes a **Music** toggle, **Next** button, volume slider, percentage readout, and now-playing track title.
- Preferences, the current song, remaining shuffled order, and within-song position persist in browser `localStorage` through normal Django page navigation.
- When mobile/desktop browsers refuse to resume audio automatically, the UI says **Resume music**; the visitor must tap to start audio again. Audio does not play without prior opt-in.
- This implementation uses **virtual cuts via HTMLAudioElement seeking** on a single existing MP3, to avoid uploading ten redundant audio copies. There may be a momentary pause on full-page navigation: a newly loaded Django page creates a new audio element.
- The original uploaded source was also exported into **10 actual MP3 track files** as a downloadable ZIP in the user conversation. Those files are **not** committed to this PR, and the website currently reads segments from the existing single MP3, not the separate ZIP files.

## QA and CI

- Node tests: `cd backend/characters/static/characters && node --test background-music.test.cjs`.
- CI/CD runs the Node tests alongside roster filtering tests. [December 1 workflow](https://github.com/satya1130/CSC325-Capstone/actions/runs/46724784959) passed both the music shuffle tests and soundtrack duration validation. [PR #117](https://github.com/satya1130/CSC325-Capstone/pull/117) subsequently reorganized the shared header without changing shuffle logic.
- In a real browser, test the shared controls on the homepage, signup/login, and Brawl page, including mobile, music on/off, volume changes, `Next`, a complete chapter boundary, navigation while music is playing, reload, and autoplay restriction recovery.
- Independently confirm the `marvel-clash-soundtrack.mp3` in this PR contains the **same arrangement and timings** as the uploaded source, since only the source-uploaded mix's chapter metadata was available for segment analysis.
- Confirm licensing or reuse permissions and attribution for the selected soundtrack before production distribution.

This feature does not change the Django login/permissions, character data, MongoDB, OpenAI features, or deterministic Brawl engine.
