# VU.WBSps.ca

The **VU** meter of the Ward-Beck XTM: ANSI C16.5 needle ballistics (300 ms to 99 %, a little overshoot) as a biquad model of the movement, both channels, from the rectified, calibrated input.

## Layout

| | |
|---|---|
| `web/` | the GUI: `faces/` (the VU faces: standard, Sifam, Pimson, McCurdy, M405 and the shared VU scale), the McCurdy VU badge and face gradient (`skins/mccurdy/`), the face and ballistics settings (`settings/meter-style.ts`); and `ballistics/vu.ts` (the JavaScript VU needle when the WASM is not loaded, and the coefficients for it) and `ballistics-library.ts` (the movements: ANSI, IEC 60268-17, …), imported by the XTM's audio engine |
| `assembly/` | AssemblyScript, compiled with the rest of the meter DSP into one WebAssembly module (`public/meter-dsp.wasm`) by [XTM.WBSps.ca](https://github.com/WardBeckSystems/XTM.WBSps.ca) (`npm run build:wasm`), where this repo is mounted as `VU.WBSps.ca/`. One function per file. |

The engine's shared parts (buffers, sample rate, calibration, `processBlock`) stay in the XTM's `assembly/core/`.

The meter housing, needle and chamber they sit in are the XTM's (`src/views/xtm/meter/`), shared by every face.

Test procedure and link check: [TEST.md](TEST.md).

Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca).
