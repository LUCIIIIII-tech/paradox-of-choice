# Bahay ni Kuya Reel Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Render `bahay-ni-kuya/bahay-ni-kuya.mp4`, a 1:30 Tagalog sad-reality reel in the reference reel's round-head cartoon style, narrated by the cloned Vox voice.

**Architecture:** `tts_vox.py` (copied from `gising/`) turns `lines.json` into `voices/*.wav` and `timeline.json` (line and word times). `gen.py` reads `timeline.json` and writes the HyperFrames project in `bahay-ni-kuya/hf/`: one scene file per shot from `scenes/*.html` templates (cue times filled in), a captions scene from the word times, and `index.html` with voices, music and SFX. HyperFrames renders the MP4.

**Tech Stack:** VoxCPM2 + faster-whisper (the `.venv-vox` python), Python 3 for `gen.py`, HyperFrames 0.9.33 with GSAP 3.15 and SVG, ffmpeg.

## Global Constraints

- 1080x1920, 24 fps, about 86-92 s.
- Narrator: VoxCPM2 clone of `voice-tests/18_Vox_deep_narrator.mp3`; Nanay `voice-tests/refs/lola_ref.wav`; the customer `lalaki` voice.
- No real show logo, the show's eye mark, or real people. "PBB" only as a word the customer says.
- Captions: Montserrat 900, white with a black outline, keywords yellow (#ffd54a) or red (#ff4040), inside 168-1330 px.
- Mix about -14 LUFS, true peak -1.5 dBTP or lower.

---

### Task 1: Narration and timeline

**Files:** Create `bahay-ni-kuya/lines.json`, copy `gising/tts_vox.py`.

- [ ] Write the 22 lines (shots: hook, audition, family, cams, blanket, edit, hospital, exit, fade, counter, cta).
- [ ] Run `TARGET=86 $VPY tts_vox.py` until it exits 0 (it resumes missing lines).
- [ ] Check: `timeline.json` has `dur` between 80 and 95, every line has `words`; no line in `voices/raw/*.json` has `check` below 0.72 without a listen.
- [ ] Commit `lines.json`, `timeline.json`, `voices/timing.json` (not the wav cache).

### Task 2: Character kit

**Files:** Create `bahay-ni-kuya/scenes/_kit.js`.

**Produces:** `person(opts) -> SVG string` with ids `${id}-head`, `${id}-brow-l`, `${id}-brow-r`, `${id}-eyes`, `${id}-mouth-*` (smile, flat, sad, open), `${id}-tear`, `${id}-arm-l`, `${id}-arm-r`, `${id}-body`; `opts = {id, x, y, scale, skin, shirt, pattern, hair}`. `face(tl, id, mood, t)` switches brows and mouth to `happy | neutral | sad | cry | shock | forced`.

- [ ] Write the kit; inline it into each scene via `gen.py` (scenes cannot import across files).
- [ ] Snapshot a test scene with all six moods; read the frame.

### Task 3: Scenes

**Files:** Create `bahay-ni-kuya/scenes/{hook,audition,family,cams,blanket,edit,hospital,exit,fade,counter,cta}.html`.

Each template uses `{{DUR}}` and `{{CUE:<line id>:<word>}}` (seconds from the scene start) so motion lands on the spoken word.

- [ ] hook: dark house, camera lens opens like an eye, red light on.
- [ ] audition: five rejection stamps on the same face, the sixth is a gold ticket.
- [ ] family: the family in front of a TV, Nanay crying with joy.
- [ ] cams: a counter rolls to 47, cameras pop into every corner, red lights on the bed, mirror, bathroom door.
- [ ] blanket: you under a blanket, shaking, a red light reflected in the tear.
- [ ] edit: ARAW 1 to ARAW 100 montage of kind moments, then an editing timeline deletes every clip except the crying one; a TV outside reads DRAMA QUEEN.
- [ ] hospital: split wall; inside you dance and smile, outside Nanay in a hospital bed, a phone ringing unanswered.
- [ ] exit: camera flashes and cheering, then a phone flooding with hate comments.
- [ ] fade: a calendar flips six months, posters come down, the phone goes quiet.
- [ ] counter: the old fast-food counter, a customer points, your forced smile.
- [ ] cta: back to the camera eye, red light; ends on the frame the reel starts on.

### Task 4: Generator, captions and sound

**Files:** Create `bahay-ni-kuya/gen.py`, `bahay-ni-kuya/hf/` (generated).

- [ ] `gen.py`: scene hosts from the first `t0` to the next shot's first `t0`; voices as `<audio>` at `t0 - wav0` offsets; one captions scene grouping words 2-3 at a time, keywords coloured; music bed at 0.14 under the voice; SFX: camera beep at the hook, a hit on each reason (r1-r4), cheer + flashes at exit, notification pings, heartbeat in hospital.
- [ ] `npx hyperframes check --json`: no errors.

### Task 5: Review and render

- [ ] `npx hyperframes snapshot` at one moment per shot; read the contact sheet; fix what reads badly.
- [ ] `npx hyperframes render -q delivery --fps 24 -o ../bahay-ni-kuya.mp4`.
- [ ] `npx hyperframes audio` on the MP4: about -14 LUFS, no clipping.
- [ ] Commit sources (not the MP4 or caches).
