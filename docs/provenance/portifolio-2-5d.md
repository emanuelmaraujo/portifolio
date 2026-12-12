# Provenance: /portifolio 2.5D scenes

Generated on 2026-12-12 with the Antigravity CLI (`agy` 1.5.30) image-generator subagent, tool `generate_image`. The tool names its model "Nano Banana" and does not expose a model id or version. Billing: the image quota of the Antigravity subscription; no API key, no pay-per-image call. The Gemini API route (Nano Banana 3, `gemini-api-cli`) was not used: no key is configured and it bills per image.

Each image was one call with the prompt passed verbatim, no retries. References were passed as `ImagePaths` (style and light only, unless the prompt asks for an edit). Masters live in `docs/portfolio-next/assets-src/generated/` (git-ignored, about 26 MB) and are prepared by `scripts/scenes.py` into `public/portifolio/scenes/` (AVIF q58 and WebP q82; depth maps 672 px, dilated and blurred).

## Shared style lock

> Visual language: cinematic macro photograph of a precise architectural scale model in a dark engineering chamber. Materials: matte graphite stone, blackened anodised aluminium, smoked glass, fine brushed titanium edges, thin engraved lines. Lighting: one warm orange (#ff5b22) light beam is the only saturated colour; soft cool grey-blue fill from the right; light volumetric haze; deep near-black background (#0f0e0d) with gentle falloff. Lens: 50mm, shallow depth of field, crisp focal plane, subtle film grain. Mood: calm, precise, authoritative. No people, no text, no letters, no logos, no UI screens, no neon cyberpunk, no blue holograms, no circuit-board clichés, no glowing brains.

## Derived passes (no generation)

- `orch-agents.png` is one sheet of six objects, split into six layers by connected components of its alpha (`SHEETS` in `scripts/scenes.py`).
- Objects get their alpha cleaned (low-alpha fringe removed) and trimmed. Depth maps are resized, dilated (max filter 7) and blurred (1.6 px) so edges do not tear in the shader.
- Torvya plaque faces are not images: they are drawn in code (`scene/plaque-faces.ts`) from the product layout. The QR pattern is decorative.

## Images

### `hero-plate.jpg`

- Call: `hero-plate`, aspect 16:9; result: hero_plate_1797095713114.jpg (1344x756)
- Prompt: A wide establishing shot of a vast dark engineering chamber seen at eye level. Far in the background, a low horizon of stacked monolithic slabs like an architectural model of a city built in strata. A faint engraved floor grid recedes into haze. In the upper left, a single thin warm orange light beam falls diagonally through the haze and grazes the far slabs. Generous empty negative space on the left half of the frame for text, darkest at the left edge. [style lock]

### `hero-clean.jpg`

- Call: `hero-clean`, aspect 16:9; result: hero_clean_1797095956109.jpg (1344x756)
- References: hero_plate_1797095713114.jpg
- Prompt: Edit the reference image: remove every stone slab structure and fill that area with the same dark engraved floor grid and haze continuing to the horizon. Keep the camera, the framing, the floor grid perspective, the haze and the diagonal orange light beam exactly as they are. Output the full image.

### `hero-depth.jpg`

- Call: `hero-depth`, aspect 16:9; result: hero_depth_1797096021314.jpg (1344x756)
- References: hero_plate_1797095713114.jpg
- Prompt: Edit the reference image into its monocular depth map: a smooth grayscale image at exactly the same framing where near surfaces are white and far surfaces are black. The floor is a smooth gradient from white at the bottom edge to black at the horizon, the slabs are lighter than the wall behind them, the back wall and the haze are black. No texture, no light beam, no shading, no noise, only depth.

### `hero-slabs.png`

- Call: `hero-slabs`, aspect 16:9; result: hero_slabs_1797095892155.png (1344x756)
- References: hero_plate_1797095713114.jpg
- Prompt: Edit the reference image: layer decomposition. Output ONLY the stepped stone slab structures (the strata city on the right and the low slabs in the middle), exactly where they are in the reference, at the same scale and framing, as a PNG with a fully transparent background. Remove the floor, the haze, the wall and the light beam entirely; keep the orange light that falls on the slab tops. Do not move, add or redraw slabs.

### `monolith.png`

- Call: `probe-alpha`, aspect 1:1; result: probe_alpha_1797095793521.png (1024x1024)
- References: hero_plate_1797095713114.jpg
- Prompt: A single isolated object, output as a PNG with a fully transparent background (alpha channel), no floor, no shadow plane, nothing else in frame: a monolith made of three thick stacked slabs of matte graphite stone, slightly offset like strata, seen from a three-quarter view, with a thin warm orange light beam cutting diagonally through the gap between the slabs and glowing on their edges. Same materials and lighting as the reference image. [style lock]

### `orch-core.png`

- Call: `orch-core`, aspect 1:1; result: orch_core_1797095967836.png (1024x1024)
- References: probe_alpha_1797095793521.png
- Prompt: Isolated single object on a fully transparent background (PNG alpha), no floor, no shadow plane, centred with margin: an orchestrator core, a compact precise sphere of blackened aluminium segmented into six petals around a glowing warm orange centre, thin engraved lines, like a high-end architectural model piece. [style lock]

### `orch-agents.png`

- Call: `orch-agents`, aspect 3:2; result: orch_agents_1797096053560.png (1248x832)
- References: probe_alpha_1797095793521.png
- Prompt: Six separate small isolated objects on one fully transparent background (PNG alpha), arranged in a strict grid of two rows and three columns with wide empty gaps so that no two objects touch or overlap, each object the same size and seen from the same elevated three-quarter view, all in matte graphite and blackened aluminium with thin warm orange accent lines: top row left a folded sheet of paper with a corner clip (the brief), top row middle a small stack of three thin books (the context), top row right a small precise robotic arm holding a stylus (the implementation), bottom row left a round analogue gauge with a needle (the verification), bottom row middle a magnifying lens on a stand (the review), bottom row right a heavy wax-seal stamp (the human approval). No floor, no shadows, no text. [style lock]

### `prumo-object.png`

- Call: `prumo-object`, aspect 3:4; result: prumo_object_1797096135244.png (864x1152)
- References: probe_alpha_1797095793521.png
- Prompt: Isolated object group on a fully transparent background (PNG alpha), no floor plane, centred with margin: a polished brass plumb bob hanging on a hair-thin taut line from the top edge, its tip pointing exactly at the lowest step of a small stepped bar chart sculpted from matte graphite blocks below it; that lowest step glows acid lime green (#c8f24b). [style lock]

### `traj-1.png`

- Call: `traj-1`, aspect 3:2; result: traj_1_1797095976727.png (1248x832)
- References: probe_alpha_1797095793521.png
- Prompt: Isolated single object on a fully transparent background (PNG alpha), no floor, no cast shadow plane, nothing else in frame, centred with margin on all sides, seen from a slightly elevated three-quarter view: one wide flat rectangular slab module (about four times wider than it is thick), the same footprint and proportions as the slabs of the reference monolith, lit softly from the upper left with a thin warm orange rim light on its top edge. This slab is pale weathered limestone; inlaid in its top surface, flush and miniature, a folded paper ledger and a slim fountain pen, like an architectural model detail. Calm, humble, foundational. [style lock]

### `traj-2.png`

- Call: `traj-2`, aspect 3:2; result: traj_2_1797096095567.png (1248x832)
- References: probe_alpha_1797095793521.png
- Prompt: Isolated single object on a fully transparent background (PNG alpha), no floor, no cast shadow plane, nothing else in frame, centred with margin on all sides, seen from a slightly elevated three-quarter view: one wide flat rectangular slab module (about four times wider than it is thick), the same footprint and proportions as the slabs of the reference monolith, lit softly from the upper left with a thin warm orange rim light on its top edge. This slab is blackened anodised aluminium; recessed into its top surface, flush and miniature, a neat row of tiny server blades with fine cable channels between them, like an architectural model detail. [style lock]

### `traj-3.png`

- Call: `traj-3`, aspect 3:2; result: traj_3_1797096184187.png (1248x832)
- References: probe_alpha_1797095793521.png
- Prompt: Isolated single object on a fully transparent background (PNG alpha), no floor, no cast shadow plane, nothing else in frame, centred with margin on all sides, seen from a slightly elevated three-quarter view: one wide flat rectangular slab module (about four times wider than it is thick), the same footprint and proportions as the slabs of the reference monolith, lit softly from the upper left with a thin warm orange rim light on its top edge. This slab is dark gunmetal steel; recessed into its top surface, flush and miniature, a round vault door with concentric rings and a small lock dial, like an architectural model detail. [style lock]

### `traj-4.png`

- Call: `traj-4`, aspect 3:2; result: traj_4_1797106611794.png (1248x832)
- References: probe_alpha_1797095793521.png
- Prompt: Isolated single object on a fully transparent background (PNG alpha), no floor, no cast shadow plane, nothing else in frame, centred with margin on all sides, seen from a slightly elevated three-quarter view: one wide flat rectangular slab module (about four times wider than it is thick), the same footprint and proportions as the slabs of the reference monolith, lit softly from the upper left with a thin warm orange rim light on its top edge. This slab is matte graphite stone; set into its top surface, flush and miniature, a small brass keystone shape and a fine brass compass dial, like an architectural model detail. [style lock]

### `traj-5.png`

- Call: `traj-5`, aspect 3:2; result: traj_5_1797106695368.png (1248x832)
- References: probe_alpha_1797095793521.png
- Prompt: Isolated single object on a fully transparent background (PNG alpha), no floor, no cast shadow plane, nothing else in frame, centred with margin on all sides, seen from a slightly elevated three-quarter view: one wide flat rectangular slab module (about four times wider than it is thick), the same footprint and proportions as the slabs of the reference monolith, lit softly from the upper left with a thin warm orange rim light on its top edge. This slab is thick smoked glass; suspended inside it, a delicate three-dimensional lattice of hair-thin lines and tiny nodes, softly lit warm orange from within, like an architectural model detail. [style lock]

### `pillar-aegis.jpg`

- Call: `pillar-aegis`, aspect 16:9; result: pillar_aegis_1797106359160.jpg (1344x756)
- References: hero_plate_1797095713114.jpg
- Prompt: Same chamber, camera and lighting style as the reference image. On the right half of the frame, a sculpture of defence in depth: several concentric rings of blackened steel and smoked glass standing upright around a small warm orange core of light, each ring slightly rotated, thin engraved lines on the rings. The left half of the frame is empty dark negative space for text. [style lock]

### `pillar-lattice.jpg`

- Call: `pillar-lattice`, aspect 16:9; result: pillar_lattice_1797106420707.jpg (1344x756)
- References: hero_plate_1797095713114.jpg
- Prompt: Same chamber, camera and lighting style as the reference image. On the right half of the frame, a tall precise lattice tower of hair-thin graphite rods and small smoked-glass nodes; many faint lines converge downwards into one single point of warm orange light on the floor. The left half of the frame is empty dark negative space for text. [style lock]

### `pillar-keystone.jpg`

- Call: `pillar-keystone`, aspect 16:9; result: pillar_keystone_1797106493711.jpg (1344x756)
- References: hero_plate_1797095713114.jpg
- Prompt: Same chamber, camera and lighting style as the reference image. On the right half of the frame, a monumental arch built from dark graphite stone blocks, with its keystone at the top lit by the warm orange beam, holding the arch together. The left half of the frame is empty dark negative space for text. [style lock]

### `torvya-counter.jpg`

- Call: `torvya-counter`, aspect 16:9; result: torvya_counter_1797106159347.jpg (1344x756)
- References: hero_plate_1797095713114.jpg
- Prompt: Same chamber style as the reference. A close shot of the end of a dark stone café counter, the counter top running from the left to the right edge in the lower third, softly lit with a cool blue-violet (#5b6cff) rim light and a little warm orange; the middle right of the counter top is empty and clean, a clear spot where a small object will stand. The left half is dark negative space. [style lock]

### `kreps-object.png`

- Call: `kreps-object`, aspect 1:1; result: kreps_object_1797106081061.png (1024x1024)
- References: probe_alpha_1797095793521.png
- Prompt: Isolated object on a fully transparent background (PNG alpha), no floor plane, centred with margin: a compact matte black thermal kitchen ticket printer seen in three-quarter view, a long blank white paper ticket curling out of its slot in a graceful loop, a warm yellow (#ffe11a) status light on its front. No text on the paper. [style lock]

### `horizon-plate.jpg`

- Call: `horizon-plate`, aspect 16:9; result: horizon_plate_1797106231243.jpg (1344x756)
- References: hero_plate_1797095713114.jpg
- Prompt: Same chamber, camera and lighting style as the reference image. A wide low horizon of stepped slab structures still under construction: some slabs only outlined by hair-thin scaffolding lines, two slender model cranes, one slab being lowered into place on a thin line. The warm orange beam is low and grazing. The upper two thirds are dark haze. [style lock]

### `contact-plate.jpg`

- Call: `contact-plate`, aspect 16:9; result: contact_plate_1797106293018.jpg (1344x756)
- References: hero_plate_1797095713114.jpg
- Prompt: Same chamber, camera and lighting style as the reference image. At the right third of the frame, alone on the engraved floor, a tall monolith made of three stacked offset slabs of graphite stone, and the warm orange light beam now rising vertically through the gaps between the slabs into the haze above, the end of a journey. The left half of the frame is empty dark negative space for text. [style lock]

### `contact-depth.jpg`

- Call: `contact-depth`, aspect 16:9; result: contact_depth_1797106761931.jpg (1344x756)
- References: $(cygpath -m $F)
- Prompt: Edit the reference image into its monocular depth map: a smooth grayscale image at exactly the same framing where near surfaces are white and far surfaces are black. The floor is a smooth gradient from white at the bottom edge to black at the horizon, the monolith is lighter than the wall behind it, the back wall and the haze are black. No texture, no light beam, no shading, no noise, only depth.
