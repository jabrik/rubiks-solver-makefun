# Notices

`cube.mjs` and `twophase.mjs` are make.fun's two-phase 1.0.0, the house baseline
of rubiks-cube-solver-01, shipped in that competition's kit and derived from
cubejs 1.3.2. Both are MIT-licensed; their own headers carry the derivation and
copyright lines, and the upstream licence reads:

cubejs 1.3.2 (https://github.com/ldez/cubejs)
  licence    MIT
  copyright  Copyright (c) 2013-2017 Petri Lehtinen <petri@digip.org>
             Copyright (c) 2018 Ludovic Fernandez

  Permission is hereby granted, free of charge, to any person obtaining a copy
  of this software and associated documentation files (the "Software"), to deal
  in the Software without restriction, including without limitation the rights
  to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
  copies of the Software, and to permit persons to whom the Software is
  furnished to do so, subject to the following conditions:

  The above copyright notice and this permission notice shall be included in
  all copies or substantial portions of the Software.

  THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
  IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
  FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
  AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
  LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
  OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
  SOFTWARE.

`main.ts` (the driver) and `sym.mjs` (whole-cube rotations for the three-axis
search) are original work written for this entry, under this repository's
LICENSE. The two-phase algorithm itself is Herbert Kociemba's; the idea of
searching it on all three axes is the one min2phase (Chen Shuang) popularised.
