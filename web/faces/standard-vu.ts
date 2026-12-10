/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (1@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * Standard VU movement (meterStyle 'standard_vu'): the classic ASA C16.5 face.
 * Engraving, span and pointers are the same as the Pimson movement; kept as its
 * own variant so it can diverge without touching the Pimson face.
 */
import type { VuFaceStyle } from '../../../src/views/xtm/faces/face-types';
import { PIMSON_STYLE } from './pimson';

export const STANDARD_VU_STYLE: VuFaceStyle = {
  isFisam: false,
  isSifam: false,
  legend: PIMSON_STYLE.legend,
  vuNeedle: PIMSON_STYLE.vuNeedle,
  ppmNeedle: PIMSON_STYLE.ppmNeedle
};
