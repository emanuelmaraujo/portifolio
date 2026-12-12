# Fora da planta: provenance

The 404 plate and its depth map were generated, not photographed or rendered.

| File | Source | Model / tool | Date | Cost |
|---|---|---|---|---|
| `plate-1344.{avif,webp}`, `plate-960.{avif,webp}` | One generation, saved as `master.jpg` (1344×756 JPEG, the tool's native output) | Nano Banana through the Antigravity CLI `image-generator` subagent | 2026-12-12 | Within the Google AI subscription quota; no per-image charge |
| `depth.webp` | One edit of `master.jpg` asking for a pixel-aligned depth map | Same | 2026-12-12 | Same |

Style lock: frames `l/001` and `l/076` of the home take were attached as style references only (materials, palette, light). Composition, objects and framing are new.

Checks before use:
- Alignment: Sobel edges of the plate overlaid on the depth map; the bob, block and paper edge coincide.
- Depth was then dilated (MaxFilter 7, Gaussian 1.6) and downsized to 672×378, the same treatment as the take's Blender depth maps.
- `focus` = 0.545, the median depth of the paper behind the headline, so the copy area holds still.
- No text, people, logos or third-party marks in the image.

Prompts (as sent to the image model by the subagent):

Plate: "Use the two reference images strictly as STYLE REFERENCES ONLY … a 3/4 top-down view looking at the bottom-right corner of the same warm off-white matte drafting paper sheet … a single thin vermilion-orange ruled line … stops abruptly right at the paper's clean cut edge … a single polished turned brass teardrop plumb bob … hangs perfectly still … a single small matte white architectural maquette block has fallen off the sheet … Landscape 16:9 … Strictly no text …" (full text kept with the session evidence).

Depth: "Convert this exact photograph into a clean, pure grayscale monocular depth map … 100% pixel-aligned with the input image … nearer surfaces are brighter …"

Limit: the native output is 1344 px wide, so on large HiDPI screens the plate is upscaled and reads soft. A sharper plate needs a higher-resolution generation or a Blender render of the same scene.
