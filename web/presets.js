// Curated 3-tier hierarchical design language presets.
// Add a new preset by adding one module under ./presets/ and listing it here.

import { swissArchitectural } from './presets/swiss-architectural.js';
import { linearPrecision } from './presets/linear-precision.js';
import { braunSk4 } from './presets/braun-sk4.js';
import { bauhaus1923 } from './presets/bauhaus-1923.js';
import { atmosphericGlass } from './presets/atmospheric-glass.js';
import { macintosh1984 } from './presets/macintosh-1984.js';
import { kyotoSumi } from './presets/kyoto-sumi.js';

export const PRESETS = [
  swissArchitectural,
  linearPrecision,
  braunSk4,
  bauhaus1923,
  atmosphericGlass,
  macintosh1984,
  kyotoSumi
];
