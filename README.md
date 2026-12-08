# VU.WBSps.ca

The **VU** meter of the Ward-Beck XTM: ANSI C16.5 needle ballistics (300 ms to 99 %, a little overshoot) as a biquad model of the movement, both channels, from the rectified, calibrated input.

## Layout

| | |
|---|---|
| `web/` | the XTM side: `ballistics/vu.ts` (the JavaScript VU needle when the WASM is not loaded, and the coefficients for it) and `ballistics-library.ts` (the movements: ANSI, IEC 60268-17, …), imported by the XTM's audio engine |
| `assembly/` | AssemblyScript, compiled with the rest of the meter DSP into one WebAssembly module (`public/meter-dsp.wasm`) by [XTM.WBSps.ca](https://github.com/WardBeckSystems/XTM.WBSps.ca) (`npm run build:wasm`), where this repo is mounted as `VU.WBSps.ca/`. One function per file. |

The engine's shared parts (buffers, sample rate, calibration, `processBlock`) stay in the XTM's `assembly/core/`.

Copyright (c) 2026 Ward-Beck Systems (Ward-Beck.com - Ward-Beck.ca). All rights reserved.
Copyright (c) 2016 Tony Kuzub. All rights reserved.
