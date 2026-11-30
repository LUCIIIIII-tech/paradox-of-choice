# Panakip Reel Visuals Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the visuals of the "panakip" reel (distraction from corruption) at a higher quality level: the narrator v3 and detailed, lamp-lit props, 2-3 shots per line.

**Architecture:** Canvas engine in `panakip/`. Files are concatenated by `build.sh` into `main.js`; `window.renderAt(t)` draws a frame. Art is painted once into offscreen canvases with `paint(mk(w, h), fn)` and placed per shot. Scenes read word times from `timeline.json` with `wx(id, word)`.

**Tech Stack:** Vanilla JS canvas 2D, Playwright render (`render.mjs`, `thumb.mjs`), ffmpeg.

## Global Constraints

- Daga look: one hero object per shot filling at least half the frame, texture strokes, one warm lamp, blurred set behind (`dof`), camera always moving.
- No real politician, party or named case. Hands, silhouettes and objects only.
- Text on the centre axis (CX = 540), one chip at a time, captions whole-phrase.
- Hook at frame 0, tagline right after it. Narrator: intro tagline, the reveal, the closing tagline only. Never in a corner.
- Every line cuts between 2-3 shots on its words (`subAt` + `amCut`).
- Duplicate top-level names across files are a SyntaxError: run the duplicate-name check after every `cat`.

## File Structure

- `panakip/nar3.js`: narrator v3. `narratorVec3(x, y, s, t, {talk, nod})`, helpers `n3Path`, `n3Piece`, `n3Cast`, `n3Fold`, `n3Soft`, `n3Speck`.
- `panakip/am1.js`: `amHost` switched to `narratorVec3`.
- `panakip/pk1.js`: props. `pkCashBox`, `pkGlove`, `pkTV`, `pkPhones`, `pkTable`, `pkCat`, `pkLedger`.
- `panakip/pk2.js`: sets. `pkArena`, `pkBread`, `pkHeadlines`, `pkSofa`, `pkMagnifier`, `pkNewspaper`.
- `panakip/scenes.js`: the ten lines, 2-3 sub-shots each.
- `panakip/mix.py`: sound.

---

### Task 1: Narrator v3

**Files:** Create `panakip/nar3.js`, `panakip/n3_one.js` (test sheet). Modify `panakip/am1.js` (`narratorVec2` to `narratorVec3`).

- [ ] Step 1: Render the test sheet: `cat $(cat .base) n3_one.js > main.js && node thumb.mjs`, copy `thumbnail.png` to `../narrator_v3.png`.
- [ ] Step 2: Check at full size and at a head crop. Pass when: the face reads (nose, mouth, jaw, stubble, eyes in shadow), the hat has a crease and band, the coat and suit share one light, the sleeves end in the pockets, no seam, no blob, no thin tail.
- [ ] Step 3: Fix what fails, re-render, re-check.
- [ ] Step 4: Commit `nar3.js`.

### Task 2: Props (`pk1.js`)

**Produces:**
- `pkCashBox(x, y, s, t, {open 0..1, cash 0..1, label})`: steel strongbox, lid on a hinge, banded stacks of bills inside, stencilled KABAN NG BAYAN.
- `pkGlove(x, y, s, rot, t, {grab 0..1})`: black leather gloved hand from a dark sleeve, five fingers, holding a stack.
- `pkTV(x, y, s, t, {flash 0..1, text, on})`: CRT/flat TV on a sideboard, red BREAKING banner drawn live (Anton), scanlines, glow light.
- `pkPhones(t, k)`: a field of phones in the dark lighting up one by one, each with a red notification.
- `pkTable(t)`: long meeting table in perspective under one hanging lamp, chairs as dark backs, papers.
- `pkCat(x, y, s, rot, t)`: a limp dark cat shape (stuffed-toy read, stitched X eye) with fur strokes.
- `pkLedger(x, y, s, t, {red 0..1})`: open ledger, ruled lines, handwritten numbers, a red line traced through.

- [ ] Step 1: Write the file. Step 2: Render one still per prop through a temporary `thumbDraw` sheet. Step 3: Fix, re-render. Step 4: Commit.

### Task 3: Sets (`pk2.js`)

**Produces:**
- `pkArena(t)`: Roman arena at night, arches, torches, crowd as dots, sand.
- `pkBread(t, k, phones 0..1)`: a hand tossing a round loaf to reaching hands; the same hands holding lit phones when `phones` = 1.
- `pkHeadlines(t, k)`: headline cards stacking; lower ones slide off the table edge into the dark.
- `pkSofa(t, {drop 0..1, tv})`: a person from behind on a sofa lit by a flickering TV; the remote falls from the hand.
- `pkMagnifier(x, y, s, t)`: brass magnifying glass with lens distortion highlight.
- `pkNewspaper(t, fade 0..1)`: a front page whose print fades to blank.

- [ ] Steps as in Task 2.

### Task 4: Scenes, mix, render

- [ ] Step 1: Write `scenes.js` per `panakip/script.md` with `subAt` cuts on the key words.
- [ ] Step 2: `python gen_fake.py && sh stills.sh <times>`; sheet; fix frames that fail the daga check.
- [ ] Step 3: When the voice is done: `python mix.py`, real-timeline stills, then `sh build.sh`.
- [ ] Step 4: Loudness and duration check, contact sheet, send, commit (no MP4, no logs).

### Task 5: Skill update

- [ ] Copy `nar3.js` to `~/.claude/skills/daga-look/kit/`, the new render to `ref/narrator_full.png`, and rewrite SKILL.md section 9 around v3 (piece recipe: shared gradient, texture, cast shadows, inner dark and warm bands, folds, outline; sharp-corner flags; the head as its own layer).
