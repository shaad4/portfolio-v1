// Dimetric projection in whole pixels. The horizontal axes are (32, 6)
// and (-16, 12). Each voxel is 32 pixels tall, with a 48 × 18 diamond top.
export const unit = 32;
export const height = 16 * unit;
export const horizon = 340;

export const colors = {
  grass: '#96b875', earth: '#996f50', stone: '#8e989c', sand: '#e8cd9d',
  leaves: '#5b935c', tips: '#87ae64', palm: '#9f7146', timber: '#855336', door: '#986438',
  planks: '#b78252', plaster: '#fff1d6', roof: '#bf6142', ridge: '#dc8053',
  red: '#c85646', slate: '#545863', glass: '#709ba5', lantern: '#ffd480',
};
export type Material = keyof typeof colors;
export type Target = { id: string; x: number; y: number };
export type Block = Target & {
  depth: number;
  material: Material;
  shade: number;
  plant?: 'fern' | 'flower';
  neighbors: string[];
};

// Stable variation across redraws and theme changes.
export function noise(x: number, y: number) {
  const n = Math.sin(x * 27.1 + y * 163.7 + 31) * 43758.5453;
  return n - Math.floor(n);
}

function bank(width: number, west: boolean): Block[] {
  const fields = new Map<string, Material>();
  const span = width / unit;
  const narrow = span < 46;
  const offset = Math.round(Math.max(width * .145, 6 * unit));
  const origin = west ? offset : width - offset;
  const id = (x: number, z: number, y: number) => [west ? 'w' : 'e', x, z, y].join('/');
  function put(x: number, z: number, y: number, material: Material) {
    fields.set(id(x, z, y), material);
  }

  // Keep the channel open on small screens. The rear bank under the
  // buildings is flanked by two lower, irregular terraces of grass and sand.
  for (let x = -18; x <= 18; x++) {
    for (let z = -16; z <= 16; z++) {
      const across = (x - z / 2) * (west ? 1 : -1);
      const depth = (x * 6 + z * 12) / unit;
      const edge = Math.max(4.6, span * .121) - Math.abs(depth - .25) * .77 + noise(x, z) * 1.15;
      if (depth < -2.85 || across > edge || depth > 4.2 - across * .36 + noise(x, z)) continue;
      const shore = across > edge - 1.35 || depth > 3.1 - across * .36 + noise(z, x);
      const terrace = across < -3.5 && depth < .65 + noise(z, x) * 1.6;
      const level = shore ? -1 : terrace ? 1 : 0;
      for (let k = -2; k <= level; k++) {
        put(x, z, k, k < level ? 'earth' : shore ? 'sand' : 'grass');
      }
    }
  }

  function coconut(x: number, z: number, h: number, lean: number) {
    for (let y = 1; y < h; y++) put(x + (y > h / 2 ? lean : 0), z, y, 'palm');
    put(x + lean, z, Math.floor(h / 2), 'palm');
    x += lean;
    put(x, z, h, 'leaves');
    put(x, z, h + 1, 'tips');
    for (const [dx, dz] of [[1,0], [-1,0], [0,1], [0,-1]]) {
      put(x + dx, z + dz, h, 'leaves');
      put(x + dx * 2, z + dz * 2, h, 'tips');
      put(x + dx * 2, z + dz * 2, h - 1, 'leaves');
      if (!narrow) put(x + dx * 3, z + dz * 3, h - 1, 'leaves');
      put(x + dx, z + dz, h + 1, 'tips');
      put(x + dx - dz, z + dz + dx, h, 'leaves');
      put(x + dx - dz, z + dz + dx, h - 1, 'leaves');
      if (!narrow) put(x + dx - 2 * dz, z + dz + 2 * dx, h - 1, 'leaves');
    }
  }

  if (west) {
    // Limewashed walls and a projecting, stepped terracotta roof.
    for (let x = -3; x <= 1; x++) {
      for (let z = -3; z <= -1; z++) {
        put(x, z, 0, 'grass');
        for (const y of [1, 2, 3]) {
          const frame = x === -3 || x === 1;
          const door = x === -1 && z === -1 && y < 3;
          const window = y === 2 && (!frame || z === -2);
          const post = frame && z !== -2;
          const wall = post ? 'timber' : window ? 'glass' : 'plaster';
          put(x, z, y, door ? (y === 2 ? 'door' : 'timber') : wall);
        }
      }
    }
    for (let k = 0; k < 3; k++) {
      for (let x = -4 + k; x <= 2 - k; x++) {
        for (let z = -4 + k; z <= -k; z++) put(x, z, k + 4, k === 2 ? 'ridge' : 'roof');
      }
    }
    coconut(-5, -1, 8, narrow ? 0 : -1);
    if (span > 66) coconut(-9, 1, 6, 1);
    put(-1, 0, 0, 'planks');
    for (let x = -1; x <= 3; x++) put(x, 1, 0, 'planks');
    for (let z = 1; z <= 6; z++) put(3, z, 0, 'planks');
  } else {
    // A striped coastal beacon with a stone footing and an overhanging cap.
    for (let k = 0; k <= 9; k++) {
      const material = k === 0 ? 'stone' : k === 9 ? 'red'
        : k === 8 ? 'lantern' : k === 7 ? 'slate' : k % 4 < 2 ? 'plaster' : 'red';
      for (let x = -1; x <= 1; x++) {
        for (let z = -1; z <= 1; z++) put(x, z, k, material);
      }
    }
    put(0, 1, 1, 'timber');
    put(0, 1, 2, 'door');
    put(0, 1, 4, 'glass');
    put(0, 0, 10, 'red');
    coconut(narrow ? 4 : 5, 0, 7, narrow ? 0 : 1);
    if (span > 66) coconut(8, -2, 5, -1);
  }

  // Painter's order also lets us pick the frontmost block by searching backwards.
  const blocks: Block[] = [];
  for (const [key, material] of fields) {
    const [, x, z, k] = key.split('/').map(Number);
    const screenX = origin + unit * x - 16 * z;
    const screenY = 414 + 6 * x + 12 * z - unit * (k + 1);
    if (screenX < -24 || screenX > width + 24 || screenY > height + 9) continue;
    const neighbors = [id(x, z, k + 1), id(x + 1, z, k), id(x, z + 1, k)].filter(s => fields.has(s));
    const covered = fields.has(id(x, z, k + 1));
    // Trace towards the sun to cast stepped shadows from the eaves and palms.
    let shadow = false;
    if (!covered) {
      for (let step = 1; step <= 11 - k; step++) {
        if (fields.has(id(x - Math.round(step * .45), z - step, k + step))) {
          shadow = true;
          break;
        }
      }
    }
    const plant = material === 'grass' && !covered && noise(z + 3, x) > .84
      ? noise(z, x) > .67 ? 'flower' : 'fern' : undefined;
    blocks.push({ id: key, depth: x + z + k, x: screenX, y: screenY, material, plant, neighbors,
      shade: covered && k <= 0 ? .32 : shadow ? .18 : 0 });
  }
  return blocks.sort((a, b) => a.depth - b.depth);
}

export function landscape(width: number) {
  return [...bank(width, true), ...bank(width, false)];
}

export function backdrop(x: number, y: number): Target {
  const col = Math.floor(x / unit), row = Math.floor(y / unit);
  return { id: 'sky/' + col + '/' + row, x: (col + .5) * unit, y: (row + .5) * unit };
}

// The painter only needs the three faces towards the camera. A blast can
// also travel through the three opposite faces, but never between banks.
export function adjacent(block: Block) {
  const [bank, ...coordinates] = block.id.split('/');
  const [x, z, y] = coordinates.map(Number);
  return [...block.neighbors, [bank, x - 1, z, y].join('/'),
    [bank, x, z - 1, y].join('/'), [bank, x, z, y - 1].join('/')];
}

// Relative to the centre of a projected block, including its two visible sides.
export const silhouette = 'M-8 -25 L24 -19 L24 13 L8 25 L-24 19 L-24 -13 Z';
