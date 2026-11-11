# Bakit Nga Ba Panget Pumasok sa Bahay ni Kuya?: design

A dark, sad-reality reel in Tagalog, 1080x1920, 24 fps, about 1:30. It lives in `bahay-ni-kuya/`. The viewer is "ikaw": an ordinary Filipino who finally gets into a reality-show house.

It is fiction. No real housemate, host, network, logo or the show's "eye" mark appears. The house is "bahay ni Kuya" in words only; on screen it is a generic house full of cameras, and Kuya is a voice from a speaker.

## Look

The art direction is the reference reel the user sent (a Filipino mystery-explainer page), made more cinematic, as in the `ghost-ship` sample:

- Round-head cartoon people: a round head, dot eyes, brows that carry the emotion, a thin outline, simple bodies with patterned clothes, cel shading with a cool rim light.
- Emotion is the point: brows, tears, a trembling lip, a forced smile, shoulders that drop.
- Moody, lit backgrounds: night blues, the red "recording" light, warm TV glow at home, cold hospital white. Film grain, bloom, vignette.
- Captions: bold white Montserrat 900 with a black outline, two or three words at a time, keywords in yellow or red, centred in the safe band (168 to 1330 px).

## Story

| Time | Beat | Picture | Narration (draft) |
|---|---|---|---|
| 0-4 s | Hook | A dark house. A camera lens opens like an eye and its red light comes on. | "Bakit nga ba panget pumasok sa bahay ni Kuya?" |
| 4-12 s | Setup | Five audition queues, rejected each time. The sixth time, the family jumps for joy in front of the TV. | "Limang beses kang nag-audition. Sa ikaanim, nakapasok ka. Pero walang nagsabi sa'yo ng totoo." |
| 12-28 s | Reason 1: no privacy | Cameras in every corner, a counter "47 CAMERA". The red light at the bed, the mirror. You try to cry under a blanket. | "Apatnapu't pitong camera. Sa kama. Sa salamin. Kahit umiyak, hindi mo na magawa nang mag-isa." |
| 28-44 s | Reason 2: the edit makes you | Day counter ARAW 1 to ARAW 100, you laughing, helping, cooking. One night you cry. An editing timeline cuts away everything except the crying. A TV outside shows "DRAMA QUEEN". | "Isang daang araw kang mabait. Isang gabi kang umiyak. Iyon lang ang ipinalabas." |
| 44-60 s | Reason 3: cut off from family | Split by a wall: inside, you dance in a task, smiling; outside, Nanay in a hospital bed, a phone ringing that no one may answer. | "Habang sumasayaw ka sa task, nasa ospital si Nanay. Bawal kang sabihan." |
| 60-76 s | Reason 4: the exit | Flashes, cheering, then your phone: a storm of hate comments. A calendar flips six months; the endorsement posters come down one by one. | "Paglabas mo, akala mo sikat ka. Libu-libong bashers. Anim na buwan, wala na ang lahat." |
| 76-86 s | Twist | Back at your old fast-food counter. A customer points: "Uy, ikaw yung umiiyak sa PBB!" You smile, forced. | "Hindi ikaw ang kilala nila. Ang karakter na ginawa ng edit." |
| 86-90 s | CTA | Back to the camera eye; its red light comes on again (loops to frame 1). | "Papasok ka pa rin ba?" |

The draft lines are tuned in `lines.json`; the voice may add emotion styles ("voice breaking") as in `hindi-namamatay`.

## Voice

One narrator: VoxCPM2 clone of `voice-tests/18_Vox_deep_narrator.mp3`, made with the `tts_vox.py` pipeline used by `gising` (Whisper word timings, retakes below 0.72). The customer's line and Kuya's speaker line can be short extra voices, or the narrator, if a second voice is not clean.

## Sound

A sad piano or drone bed under the voice (about 0.14 volume), a camera beep and the red-light hum at the hook, a hit on each "Dahilan", crowd cheer and camera flashes at the exit, notification pings for the bashers, a heartbeat under the hospital scene. Mix about -16 to -14 LUFS, true peak -1 dBTP or lower.

## Build

HyperFrames, as in `ghost-ship`. One sub-composition per beat in `bahay-ni-kuya/compositions/`, a root `index.html` with the narration, music and SFX, one captions sub-composition driven by the Whisper word timings. Characters are SVG parts (head, brows, eyes, mouth, body, arms) animated with GSAP so expressions can change per line. Backgrounds are SVG or canvas with gradients, light and grain.

## Done when

- The render is 1080x1920, about 1:30, with voice, music and SFX.
- Every line is captioned and in sync.
- `npx hyperframes check` passes with no errors, and snapshots of every beat are reviewed.
- No real show branding or real person appears.
