# Third-party notices

## The public site from 9.5 (face-hair, https://aevos-hk.github.io/)
The public site is built by `npm run build:launch`. It does **not** publish these, though they stay in this repository:
- the HSRD-100 scans (`public/models/digital/`), because the dataset's CC BY 4.0 licence does not cover the likeness of the
  people scanned, and no legal review has been done;
- the MetaHuman people and viewer (`public/models/portrait/` — Aera, Aera KR, Kelvin — `public/models/mh/`, `public/mh/`).

The licence gate (`scripts/launch/asset-gate.mjs`) fails the build if any of their paths, their bytes under any name, or their
names appear in the built site. The 3D people on the public site are MakeHuman (CC0 1.0) and Microsoft Rocketbox (MIT),
described below. The sections about HSRD and MetaHuman further down describe what this repository holds, not what is published.

Beauty education: original short summaries link to [OpenStax Anatomy and Physiology 2e](https://openstax.org/books/anatomy-and-physiology-2e/pages/5-introduction) and the [American Academy of Dermatology](https://www.aad.org/public/diseases/hair-loss/treatment/tips). The app links to the original pages and does not distribute their illustrations.

Anatomy: BodyParts3D © The Database Center for Life Science (CC BY 4.0); female organs: Human Reference Atlas 3D Reference Organs, HuBMAP (CC BY 4.0); female body and hair: MakeHuman (CC0). Modified by open-anatomy-3d 0.1.0 (https://github.com/MervinR07/open-anatomy-3d), CC BY 4.0. Aevos re-colours and re-lights the models at run time.

Reference people (default, from v3.3.0-rc.3): MakeHuman community assets, CC0 1.0, assembled and exported by [vrm-avatar-maker at 1435345](https://github.com/ffunch/vrm-avatar-maker/tree/1435345c66da752e0e7a3b6cbae2c09bb1766c98) (code MIT, Copyright (c) 2026 Flemming Funch). Items, authors and the MIT text ship in [public/models/people/LICENSE-MakeHuman.md](public/models/people/LICENSE-MakeHuman.md). The base body is closed and hairless; hair, brows, lashes, eyes, teeth, tongue, clothes and shoes are separate meshes. Aevos sets the recipe, recolours the iris, fades the painted scalp stubble, derives a skin normal map and re-encodes textures ([scripts/people](scripts/people/)).

Previous reference appearance (kept for rollback, `?person=rocketbox`): Microsoft Rocketbox, Copyright (c) 2020 Microsoft. The models and their source textures are `Male_Adult_02` and `Female_Adult_02` from [Microsoft Rocketbox at 0943055](https://github.com/microsoft/Microsoft-Rocketbox/tree/0943055db6ec570bcef9f2c8b41c9e5467c808f9/Assets). The [MIT licence](public/models/people/LICENSE-Rocketbox.md) ships next to the converted GLBs. Aevos removes the FBX animation and lights, adjusts UVs, derives roughness from the source specular maps, flips the normal map green channel and encodes WebP textures at two quality levels. The viewer fits the static reference appearance to the existing anatomy and adjusts the upper-arm pose, lighting and hair material at runtime. Conversion is in [scripts/people](scripts/people/).

Bald reference scalp: Aevos fitted the exposed scalp geometry using the MakeHuman CC0 1.0 [base mesh and Asian young-adult targets](https://github.com/makehumancommunity/makehuman/tree/a8bc2d54ff0ac92e78ff71431b1023eda42bf482/makehuman/data). The output keeps the existing Rocketbox face and rig. Aevos separates the opaque ponytail triangles, reconstructs the opening and generates alternate head material maps from Rocketbox skin texels. The user's visual reference images are not distributed with the assets. [MakeHuman licensing](https://www.makehumancommunity.org/about/license.html).

| Component | Version | Licence |
|---|---|---|
| Mol* | 5.13.1 (two build-time edits, see scripts/vendor-molstar.mjs: dynamic code in the bundled MP4 encoder removed for CSP) | MIT, vendor/molstar/LICENSE |
| three.js | 0.187.0 | MIT |
| React, React DOM | 19.3.1 | MIT |
| PDF.js | 6.5.438 | Apache-2.0 |
| Zod | 4.6.7 | MIT |
| assistant-ui (@assistant-ui/react, conversation thread and list; brings radix-ui, zustand) | 0.15.35 | MIT |
| react-resizable-panels (three-column layout) | 4.21.0 | MIT |
| Sandpack (@codesandbox/sandpack-react, with @codesandbox/sandpack-client 2.19.8 and CodeMirror 6; demo coding sandbox, the bundler itself is loaded at run time from codesandbox.io) | 2.20.0 | Apache-2.0 (CodeMirror: MIT) |
| MakeHuman hair short02 and bob01, from emberlightstudios/Humentity@fd35176; each file header states CC0. Mesh SHA-256 48f979114adfa712… and d7fb73806f47ee37…; fitted by scripts/bake-hair.py | 2020 CC0 release | CC0 1.0 |
| RCSB PDB structures | see src/data/molecules.json | CC0 1.0 |
| UniProt | fetched 2026-11-24 | CC BY 4.0 |
| UBERON / Cell Ontology (EBI OLS) | fetched 2026-11-24 | CC BY 3.0 / CC BY 4.0 |
| NCBI RefSeq insulin CDS | fetched 2026-11-24 | public domain (US Gov.) |
| SMART sandbox sample data (Synthea) | live | Apache-2.0 |
| Lucide icons (lucide-react; Aevos demo UI icons). Copyright (c) 2026 Lucide Icons and Contributors; icons derived from Feather, Copyright (c) 2013-present Cole Bemis | 1.74.0 | ISC (Feather-derived icons: MIT); full text in node_modules/lucide-react/LICENSE |

## GenAevo picture library: anatomy pictures (from 2026-12-05, V7 P1-MD)
- `public/media/anatomy/*.webp` (shoulder, knee, lower back, neck, foot and ankle, hand and wrist, heart, stomach, kidneys,
  brain): rendered by GenAevo from `public/models/anatomy-male.glb` with `scripts/media/render-anatomy.cjs` (the structures
  shown, the one in green and the camera of each picture: `scripts/media/anatomy-shots.json`) and packed by
  `scripts/media/pack.py`. No AI image model was used.
- Source: BodyParts3D © The Database Center for Life Science (CC BY 4.0), as modified by open-anatomy-3d 0.1.0 (CC BY 4.0;
  see "Anatomy" above). Changes: structures selected, the one each picture is about recoloured green, rendered as a still
  on a transparent background.
- Each picture is shown with this credit, the licence and "illustration, not your body" (`src/demo/shell/Picture.tsx`).

## Lighter anatomy models for phones and weak GPUs (from 2026-12-05, V7 P1-PT)
- `public/models/anatomy-female-lite.glb`, `public/models/anatomy-male-lite.glb`: made by GenAevo from
  `anatomy-female.glb` and `anatomy-male.glb` with `scripts/anatomy/lod.mjs` (its defaults: `error 0.0015`, `ratio 0.05`).
- Source: BodyParts3D © The Database Center for Life Science (CC BY 4.0), with the female organs of the Human Reference
  Atlas, HuBMAP (CC BY 4.0), as modified by open-anatomy-3d 0.1.0 (CC BY 4.0; see "Anatomy" above). Changes: each part's
  triangles reduced to 35–40 % with meshoptimizer's simplifier (positions welded, normals recomputed smooth); every
  part keeps its name, place and material slot. The lighter files are shown with the same credit as the full ones.
- Tools: meshoptimizer 1.3.0 (MIT, © Arseny Kapoulkine) and glTF Transform 4.5.1 (MIT, © Don McCurdy), already used to
  pack the full models.

## Studio HDRI
- `public/hdri/studio_small_09_1k.hdr` — "Studio Small 09", Poly Haven, CC0 1.0 (https://polyhaven.com/a/studio_small_09, licence https://polyhaven.com/license). Used only as the image-based light for the 3D reference people.

## Digital Human Engine: photogrammetry scans of real adults

These are scans of real people, shown as an appearance reference only. They are never presented as the user, and no measurement or diagnosis is derived from them.

- `public/models/digital/lps-head-{hi,lo}.glb`: "Infinite, 3D Head Scan" by Lee Perry-Smith, www.triplegangers.com / www.ir-ltd.net, licensed under [Creative Commons Attribution 3.0 Unported](https://creativecommons.org/licenses/by/3.0/). Source: [three.js examples/models/gltf/LeePerrySmith](https://github.com/mrdoob/three.js/tree/dev/examples/models/gltf/LeePerrySmith) (licence text read from `LeePerrySmith_License.txt` there). Modified by Aevos ([scripts/digital/build-lps.mjs](scripts/digital/build-lps.mjs)): a detail normal map is derived from the scan's own 4096 displacement map and blended over the delivered tangent normal map, roughness is derived from the delivered specular map, maps are padded beyond the UV islands, flipped for glTF and encoded as WebP.
- `public/models/digital/hsrd-0040-{hi,lo}.glb`, `hsrd-0040-pro-{hi,lo}.glb`, `hsrd-0081-{hi,lo}.glb`: 3D scans HSR0040-Body-074 and HSR0081-Body-074 from "HSRD-100: 100 High-Quality 3D Human Scans Dataset" by Digital Reality Lab (2025), https://huggingface.co/datasets/digitalrealitylab/HSRD-100, licensed under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). The dataset card states: "Commercial use allowed", "Modification allowed", "Distribution allowed", "Attribution required", and "All participants provided informed consent for data collection". Modified by Aevos ([scripts/digital/build-hsrd.mjs](scripts/digital/build-hsrd.mjs), [bake-hsrd.py](scripts/digital/bake-hsrd.py), [build-hsrd-pro.mjs](scripts/digital/build-hsrd-pro.mjs)): cropped to head and shoulders, UV islands repacked texel-for-texel, smooth normals computed, mesh quantised and compressed, textures resized to WebP; the `-pro` files add a normal map baked in Blender from the LOD0 scan geometry and colour re-sampled from the LOD0 16K texture. Downloaded archives were checked against the SHA-256 values recorded in docs/ASSET_RESEARCH.md.
- `public/models/digital/hsrd-0028-body-{hi,lo}.glb`, `hsrd-0028-head-base.glb`, `hsrd-0028-headhd-{hi,lo}.glb` (scan HSR0028-Body-058) and `hsrd-0081-body-{hi,lo}.glb`, `hsrd-0081-head-base.glb`, `hsrd-0081-headhd-{hi,lo}.glb` (scan HSR0081-Body-054): full-body 3D scans from the same HSRD-100 dataset by Digital Reality Lab (2025), https://huggingface.co/datasets/digitalrealitylab/HSRD-100, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Archives (LOD1 and LOD0) checked against the SHA-256 published by the Hugging Face repository. Modified by Aevos ([build-hsrd.mjs](scripts/digital/build-hsrd.mjs), [bake-hsrd.py](scripts/digital/bake-hsrd.py), [merge-colour.mjs](scripts/digital/merge-colour.mjs), [build-hsrd-pro.mjs](scripts/digital/build-hsrd-pro.mjs)): split by one horizontal plane 0.28 m under the top of the head into a body part and a head part; smooth normals computed on the whole scan before splitting; the head part's UV islands repacked texel-for-texel; normal maps baked in Blender from the LOD0 (one million triangles) geometry; colour re-sampled from the LOD0 16K texture and, where that projection disagrees with the scan's own LOD1 texture (hair strands), taken from the LOD1 texture; textures resized to WebP; mesh quantised and compressed. The high-resolution head (`-headhd-`) is the same scan's head at 4096/2048 px.
  - The HSRD-100 manifest lists HSR0081 as an Asian man; the scan's own embedded metadata (AltID HSR0081-25-F-H, country ESP) and its preview show an adult woman, and Aevos labels her accordingly. HSR0028 (AltID HSR0028-21-F-A, country JPN) is an adult Asian woman.
  - The dataset card lists as out of scope: biometric identification, medical diagnosis, surveillance. Aevos uses the scans for none of these.
  - CC BY 4.0 does not license publicity or privacy rights (s.2(b)(1)); the dataset publishes a consent statement but no model release. This is recorded as an open item for legal review before any public commercial launch.
- Tooling: Blender 5.2.5 (GPL; used offline as a tool, not distributed), glTF-Transform (MIT), meshoptimizer (MIT), sharp (Apache-2.0).
- `public/basis/basis_transcoder.{js,wasm}`: Basis Universal transcoder (Binomial LLC, [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0)), copied unmodified from three.js `examples/jsm/libs/basis`, used to read KTX2 textures. "Basis Universal" is a trademark of Binomial LLC.

## Public MetaHuman people: Aera (default) and Kelvin (from 2026-12-03)

- Files: `public/models/portrait/aera/` (`look.json`, `look-m.spz`, `look.spz`, `poster-neutral.webp`) and
  `public/models/portrait/kelvin/` (when present). These are deployed publicly.
- `public/models/portrait/aera-kr/` (the default woman from 2026-12-03): the same MetaHuman preset "Aera" restyled in
  MetaHuman Creator (UE 5.8) with its own settings only: lighter skin tone and lower skin roughness, MetaHuman make-up
  (foundation, "Natural" glossy lips, "Angled" blush), the MetaHuman grooms Hair_L_StraightBangs and Eyebrows_M_FlatThick.
  Same render -> Brush -> SPZ route as Aera below.
- Source: Epic Games MetaHuman presets "Aera" and "Kelvin" from MetaHuman Creator in Unreal Engine 5.8. They are synthetic
  characters, not scans of real people. Only MetaHuman content is used: the MetaHuman grooms Hair_L_Straight,
  Hair_S_SideSweptFringe, Eyebrows_L_Shaded, Eyebrows_M_Wide, the eyelash coverage textures and DefaultGarment.
- Licence: from MetaHuman 5.6 (June 2025) MetaHumans may be used in any engine or software, commercial use included. Use is
  governed by the Unreal Engine EULA (free while the company's annual gross revenue is under US$1M; the Founder confirmed this on
  2026-12-03). Sources: https://www.metahuman.com/en-US/license , https://www.unrealengine.com/eula/mhc ,
  https://www.cgchannel.com/2025/06/you-can-now-sell-metahumans-or-use-them-in-unity-or-godot/ .
- Aera's look: Unreal 5.8 renders of the MetaHuman (multi-view), backgrounds removed with rembg/BiRefNet, trained into 3D
  Gaussian splats with Brush v0.3.0, cropped and written as SPZ by [scripts/splat/to-spz.mjs](scripts/splat/to-spz.mjs)
  (`look.spz`: spherical harmonics degree 3; `look-m.spz`, the light first-screen copy: degree 1, splats under 15 % opacity
  dropped). The poster is a frame of the same splat.
- Kelvin (WebGL portrait): converted for the web by scripts/portrait/build-metahuman.py, cards2strands.py and
  add-card-parts.py; the hair strands are generated from the MetaHuman groom cards (not from any third-party hair model).
- On screen the credit reads "Epic Games MetaHuman" with a link to metahuman.com and "虛擬人物，非真人掃描".

## Private, local-only items (NOT in this repository, NOT in any build)

These stay on the Founder's own PC (`AEVOS_PRIVATE_MODELS`, default the `aevos\private-models` folder on drive D), served only
by the local Vite dev/preview server at `/models/private/`. They are never committed, never copied to `public/` or `dist/`, and
never deployed (aevos-hk or anywhere else). A unit test (tests/splat-manifest.test.ts) fails if they appear in `public/`.

- Head (`?person=scan`): "Free 3D Head Model" by 3D Scan Store (Ten24), https://www.3dscanstore.com/blog/Free-3D-Head-Model.
  Licence: "Personal use only, please contact us for commercial use". Their terms
  (https://3dscanstore.com/terms-and-conditions-licensing) also forbid using a free product commercially or for profit,
  redistributing it, and producing "an online / offline anatomy / photography viewer". Showing it to anyone else needs a licence
  from 3D Scan Store first (open item, Founder decision).
- Hair for that head: strand models `wStraight` / `wWavy` from Cem Yuksel's Hair Model Files,
  http://www.cemyuksel.com/research/hairmodels/ (free for research and personal use, credit requested). Fitted to the scan head
  by [scripts/portrait/build-strands.py](scripts/portrait/build-strands.py). Not used by Aera or Kelvin.

## Spark (@sparkjsdev/spark 2.4.0) — MIT
Gaussian-splat renderer for three.js, used by the public "look" mode (2026-12-02). https://github.com/sparkjsdev/spark
Its dependency @scarf/scarf (install analytics) is not run: npm install scripts stay unapproved.

## Brush v0.3.0 — Apache-2.0 (build tool only, not shipped)
Trains the Gaussian splats from Unreal renders on the local PC. https://github.com/ArthurBrussee/brush
Release zip SHA-256 b68e3e9cf052d51bf3ee30776fa5a364de7f2ba13b58443128ff797bb7bcfcd6, kept at D:\aevos\tools\brush-v0.3.0.

## rembg 2.0.67 (MIT) + BiRefNet portrait weights (MIT) — build tool only, not shipped
Cuts the person out of each Unreal frame before splat training (transparent background), local CPU only.
https://github.com/danielgatis/rembg · https://github.com/ZhengPeng7/BiRefNet. Model file `birefnet-portrait.onnx` (973 MB) kept at
D:\aevos\tools\rembg-models, venv at D:\aevos\tools\rembg-venv.

## metahuman_threejs (public/mh/viewer.html, public/mh/js)
MIT License, Copyright (c) 2026 Epic Games, Inc. (OpenRigLogic) and contributors (Paritosh97/metahuman_threejs). Full text: public/mh/LICENSE-metahuman_threejs.txt

## three.js r133 (public/mh/vendor/three)
MIT License, Copyright 2010-2021 three.js authors. Full text: public/mh/vendor/three/LICENSE

## noVNC (@novnc/novnc 1.7.0) — MPL-2.0 (from 2026-12-07, V9.4)
The live desktop of the person's cloud computer in the Workspace (src/demo/computer/LiveDesktop.tsx), used unmodified as an
npm dependency and loaded only when the computer panel shows the screen. Mozilla Public License 2.0: the source of the
covered files is https://github.com/novnc/noVNC (tag v1.7.0); the full licence text ships in node_modules/@novnc/novnc/LICENSE.txt.
