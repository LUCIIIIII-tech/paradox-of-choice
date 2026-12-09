# The 3AM Handbook: art spec

Reverse-engineered from the user's reference video by measuring its 1080p frames and studying crops. This is grammar only: no characters, scenes, logos or shots from the reference are used.

## Build method

The reference is two layers, not one painting.

1. **Environment = simple 3D geometry, toon-rendered.** Flat-shaded faces, each with a soft gradient, and hairline edges. Detail comes from repetition and accurate perspective, not from texture.
2. **Characters and hero props = 2D cutouts on top.** Thick outline, smooth gradient fills, fold lines, glossy highlights, thin soft white glow around the silhouette.

## Measured numbers

| Property | Value |
|---|---|
| Environment line | 1 px at 1080p, near-black at low opacity |
| Character outline, full figure | 5 to 9 px |
| Character outline, close prop | 12 to 20 px |
| Interior frames | mean luminance 130 to 165, saturation about 0.26 |
| Night exterior frames | mean luminance 75 to 100, saturation about 0.49 |
| Interior whites | #EEEEDD, #DDDDCC, #CCCCBB (warm cream, never pure) |
| Night sky | #001133, #001144, #001122 |
| Asphalt | #223344, #334455, #445566 |
| Ink | #333344 to #222233 (slate, not black) |

## Light

- Whites bloom softly. Lamps get a hot core, a soft halo, and two wide overlapping translucent cones.
- Sky is stacked translucent elliptical bands over navy, with sparse stars that each have a tiny glow.
- Ground takes soft pools of light under lamps. Objects get soft contact shadows.
- Lit signage has a soft text glow.

## Character finish

- Fill is a smooth 2-stop gradient, never flat.
- A darker shape on the side away from the light, with soft edges.
- Fold lines are short, thin, tapered strokes at joints.
- Glossy objects get one soft white ellipse highlight.
- Hair has a few long strand lines following its flow.
- Faces: small features, dark iris with a light catch, thick soft brows, small hooked nose, short flat mouth.

## Cars and machines

Low-poly faceted bodies with flat faces, hairline edges and detailed wheels (rim spokes, dark tyre, hub).

## Overlays

Faint letter-spaced file line top left, timecode top right. Bold caps caption on a soft dark band. Warning plate with hazard stripes. Red X.

## Anatomy rules

- **Dog:** model the skeleton first: skull with stop and jaw, neck into withers, deep forechest, elbow at chest bottom, straight forearm, carpus, sloped pastern, toes with nails, dewclaw. Sitting hind leg folds as thigh, stifle, hock, then metatarsus flat on the floor. Belly tucks up between elbow and thigh.
- **Human:** cranium, temple, cheekbone, jaw angle, chin. Neck shows sternomastoids and throat. Trapezius slopes into deltoids. Pectoral line and armpit folds read through the shirt. Hands have knuckles, finger joints and nails.
