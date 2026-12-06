// Rubik's Cube solver for make.fun's rubiks-cube-solver-01: Herbert Kociemba's
// two-phase algorithm (cubejs-derived tables and search in twophase.mjs, MIT — see
// NOTICE.md), driven three ways the house baseline is not:
//
//   1. It keeps searching after its first solution, inside a fixed node budget
//      (the baseline stops at its first solution of at most 22 moves).
//   2. It searches on all three phase-1 axes: the cube is rotated as a whole
//      (sym.mjs) so the U/D, F/B and R/L pairs each take a turn as the phase-1
//      axis, and the shortest solution of the three, mapped back into the
//      original frame, wins.
//   3. Each improving pass is capped one move below the best length so far, so
//      the node budget is spent only on strictly shorter solutions.
//
// Deterministic: every budget is a node count, never the clock, so two runs of
// this program on the same set write the same bytes.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';
import { conjugateString, mapMoveFace } from './sym.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const NODES_PER_AXIS = 10000000;
const FACES = 'URFDLB';

/** A solution found in a rotated frame, renamed back into the original frame's moves. */
const unmap = (moves, ax) =>
  moves.map((m) => FACES.indexOf(mapMoveFace(FACES[(m / 3) | 0], ax)) * 3 + (m % 3));

initTables();
for (const id of readdirSync(I).sort()) {
  const text = readFileSync(join(I, id, 'cube.txt'), 'utf8').trim();
  const cube = Cube.fromFacelets(text);
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);

  // A first solution, cubejs-style (the baseline's own settings), as the floor.
  let best = null;
  for (const maxLength of [22, 25, 30]) {
    const r = solve(cube, { maxLength, first: true });
    if (r.moves) {
      best = r.moves;
      break;
    }
  }

  // Improving passes on the three axes, each capped below the best length so far.
  if (best !== null) {
    for (const ax of [0, 1, 2]) {
      if (best.length <= 1) break;
      const rotated = Cube.fromFacelets(conjugateString(text, ax));
      const r = solve(rotated, { maxLength: best.length - 1, nodes: NODES_PER_AXIS, first: false });
      if (r.moves && r.moves.length < best.length) best = unmap(r.moves, ax);
    }
  }

  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), (best ?? []).map(moveName).join(' ') + '\n');
}
