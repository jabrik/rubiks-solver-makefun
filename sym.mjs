// Whole-cube rotations, used to run the two-phase search on all three phase-1 axes.
//
// Kociemba's two-phase algorithm is tied to one axis: phase 1 reaches the subgroup
// <U, D, R2, F2, L2, B2>, so its quality depends on which pair of faces is up/down.
// Rotating the whole cube cycles the axes (here the rotation (x, y, z) -> (z, x, y),
// which sends the U/D axis to the F/B axis, and applied twice to the R/L axis), and a
// solution found in the rotated frame maps back by renaming each move's face through
// the same rotation. This module builds the rotation as a permutation of the 54
// facelets from each facelet's 3D position and normal in Kociemba's net (the net is
// drawn in cube.mjs's header), relabels the colours so the centres sit on their own
// faces again, and exposes the two operations the driver needs. Original code, MIT
// (see LICENSE); the rotation group of the cube is a mathematical fact, and this is
// the same axis trick min2phase uses.

const FACES = 'URFDLB';

/** [position, normal] of facelet i: coordinates x (L=-1..R=1), y (D=-1..U=1), z (B=-1..F=1). */
function faceletPN(i) {
  const face = (i / 9) | 0;
  const n = i % 9;
  const row = (n / 3) | 0;
  const col = n % 3;
  switch (face) {
    case 0: return [[col - 1, 1, row - 1], [0, 1, 0]]; // U: rows run B->F, cols L->R
    case 1: return [[1, 1 - row, 1 - col], [1, 0, 0]]; // R: rows U->D, cols F->B
    case 2: return [[col - 1, 1 - row, 1], [0, 0, 1]]; // F: rows U->D, cols L->R
    case 3: return [[col - 1, -1, 1 - row], [0, -1, 0]]; // D: rows F->B, cols L->R
    case 4: return [[-1, 1 - row, col - 1], [-1, 0, 0]]; // L: rows U->D, cols B->F
    default: return [[1 - col, 1 - row, -1], [0, 0, -1]]; // B: rows U->D, cols R->L
  }
}

/** The facelet index holding the facelet with this position and normal. */
function indexOfPN(p, n) {
  const key = n.join(',');
  let face, row, col;
  if (key === '0,1,0') { face = 0; row = p[2] + 1; col = p[0] + 1; }
  else if (key === '1,0,0') { face = 1; row = 1 - p[1]; col = 1 - p[2]; }
  else if (key === '0,0,1') { face = 2; row = 1 - p[1]; col = p[0] + 1; }
  else if (key === '0,-1,0') { face = 3; row = 1 - p[2]; col = p[0] + 1; }
  else if (key === '-1,0,0') { face = 4; row = 1 - p[1]; col = p[2] + 1; }
  else { face = 5; row = 1 - p[1]; col = 1 - p[0]; }
  return face * 9 + row * 3 + col;
}

const rot = (v) => [v[2], v[0], v[1]];

/** PERM[i] is where facelet i sits after one rotation. */
const PERM = new Int8Array(54);
for (let i = 0; i < 54; i++) {
  const [p, n] = faceletPN(i);
  PERM[i] = indexOfPN(rot(p), rot(n));
}

function rotateString(s, times) {
  let out = s;
  for (let t = 0; t < times; t++) {
    const next = new Array(54);
    for (let i = 0; i < 54; i++) next[PERM[i]] = out[i];
    out = next.join('');
  }
  return out;
}

const SOLVED = 'UUUUUUUUURRRRRRRRRFFFFFFFFFDDDDDDDDDLLLLLLLLLBBBBBBBBB';

/** G1[X] is the original face sitting at frame position X after one rotation (read off the rotated centres). */
const G1 = {};
{
  const r = rotateString(SOLVED, 1);
  for (let f = 0; f < 6; f++) G1[FACES[f]] = r[9 * f + 4];
}
const G2 = {};
for (const f of FACES) G2[f] = G1[G1[f]];

const frameOf = (times) => (times === 1 ? G1 : G2);

/**
 * The facelet string of the same physical cube seen in the frame rotated `times`
 * times (0, 1 or 2): positions permuted by the rotation, colours relabelled so each
 * centre names its own face again.
 */
export function conjugateString(s, times) {
  if (times === 0) return s;
  const g = frameOf(times);
  const relabel = {};
  for (const [pos, orig] of Object.entries(g)) relabel[orig] = pos;
  return [...rotateString(s, times)].map((ch) => relabel[ch]).join('');
}

/** The original face a move names when the move was found in the frame rotated `times` times. */
export function mapMoveFace(faceLetter, times) {
  if (times === 0) return faceLetter;
  return frameOf(times)[faceLetter];
}
