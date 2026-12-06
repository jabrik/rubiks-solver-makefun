# Rubik's Cube solver — make.fun rubiks-cube-solver-01

One program, `main.ts` (Node 22, no dependencies), answers a set of 10 scrambled
3x3x3 cubes: for each `/input/<id>/cube.txt` (a 54-letter facelet string in
Kociemba's order) it writes `/output/<id>/solution.txt`, a move string in the
half-turn metric, as short as it can find.

## How it works

The core is Herbert Kociemba's two-phase algorithm: phase 1 brings the cube into
the subgroup `<U, D, R2, F2, L2, B2>`, phase 2 solves it inside that subgroup,
both by IDA* over coordinate pruning tables. The coordinate/table/search code
(`cube.mjs`, `twophase.mjs`) is make.fun's own two-phase 1.0.0 — the house
baseline of this competition — itself a port of cubejs 1.3.2 (MIT; see
NOTICE.md). The driver (`main.ts`) and the rotation layer (`sym.mjs`) are
original, and they are where this entry parts from the baseline:

1. **It does not stop at its first solution.** The baseline answers with the
   first solution of at most 22 moves its search meets. Here the first solution
   is only a floor: improving passes keep searching inside a fixed node budget
   for strictly shorter ones.
2. **It searches on all three axes.** Two-phase quality depends on which pair of
   faces is up/down. `sym.mjs` rotates the whole cube (positions and normals of
   the 54 facelets in 3D, colours relabelled so the centres sit on their own
   faces), so the U/D, F/B and R/L pairs each take a turn as the phase-1 axis;
   the shortest solution found, with its moves renamed back into the original
   frame, is the answer.
3. **Every budget is a node count, never the clock** — 10,000,000 search nodes
   per axis per cube — so two runs on the same set write byte-identical output,
   and the whole set finishes well inside the 60-second wall.

On the competition's practice set this scores about 15% above the house
baseline's own score.

## Layout

- `main.ts` — the driver: read the set, solve each cube, write the answers.
- `twophase.mjs` — coordinates, move and pruning tables, the two-phase search.
- `cube.mjs` — the cubie model and the facelet-string format.
- `sym.mjs` — whole-cube rotations and the move renaming between frames.
- `NOTICE.md` — upstream licences and derivation notes.

## Licence

MIT (see LICENSE); upstream notices in NOTICE.md.
