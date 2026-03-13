// Face indices: U=0 R=1 F=2 D=3 L=4 B=5
// Colors: W=white Y=yellow R=red O=orange B=blue G=green

export const SOLVED_STATE = [
  Array(9).fill('W'), // U
  Array(9).fill('R'), // R
  Array(9).fill('G'), // F
  Array(9).fill('Y'), // D
  Array(9).fill('O'), // L
  Array(9).fill('B'), // B
]

export const COLOR_HEX = {
  W: '#F5F5F5',
  Y: '#FFD93D',
  R: '#FF4444',
  O: '#FF6B35',
  B: '#4488FF',
  G: '#44BB55',
}

export const MOVE_DESCS = {
  U:   ['Turn the TOP layer',    'clockwise (like a clock from above)'],
  "U'":['Turn the TOP layer',    'counter-clockwise (opposite of a clock)'],
  D:   ['Turn the BOTTOM layer', 'clockwise (looking from below)'],
  "D'":['Turn the BOTTOM layer', 'counter-clockwise'],
  R:   ['Turn the RIGHT side',   'clockwise (top goes away from you)'],
  "R'":['Turn the RIGHT side',   'counter-clockwise (top comes toward you)'],
  L:   ['Turn the LEFT side',    'clockwise (top comes toward you)'],
  "L'":['Turn the LEFT side',    'counter-clockwise (top goes away)'],
  F:   ['Turn the FRONT face',   'clockwise (right side goes down)'],
  "F'":['Turn the FRONT face',   'counter-clockwise (right side goes up)'],
  B:   ['Turn the BACK face',    'clockwise'],
  "B'":['Turn the BACK face',    'counter-clockwise'],
}

export const ALL_MOVES = ['U', "U'", 'D', "D'", 'R', "R'", 'L', "L'", 'F', "F'", 'B', "B'"]

function cloneCube(c) {
  return c.map(f => [...f])
}

function rotateFaceCW(cube, fi) {
  const f = cube[fi]
  return [f[6], f[3], f[0], f[7], f[4], f[1], f[8], f[5], f[2]]
}

function rotateFaceCCW(cube, fi) {
  const f = cube[fi]
  return [f[2], f[5], f[8], f[1], f[4], f[7], f[0], f[3], f[6]]
}

export function applyMove(cube, move) {
  let c = cloneCube(cube)
  switch (move) {
    case 'U': {
      c[0] = rotateFaceCW(c, 0)
      const tmp = [c[2][0], c[2][1], c[2][2]]
      ;[c[2][0], c[2][1], c[2][2]] = [c[1][0], c[1][1], c[1][2]]
      ;[c[1][0], c[1][1], c[1][2]] = [c[5][8], c[5][7], c[5][6]]
      ;[c[5][8], c[5][7], c[5][6]] = [c[4][0], c[4][1], c[4][2]]
      ;[c[4][0], c[4][1], c[4][2]] = tmp
      break
    }
    case "U'": {
      c[0] = rotateFaceCCW(c, 0)
      const tmp = [c[2][0], c[2][1], c[2][2]]
      ;[c[2][0], c[2][1], c[2][2]] = [c[4][0], c[4][1], c[4][2]]
      ;[c[4][0], c[4][1], c[4][2]] = [c[5][8], c[5][7], c[5][6]]
      ;[c[5][8], c[5][7], c[5][6]] = [c[1][0], c[1][1], c[1][2]]
      ;[c[1][0], c[1][1], c[1][2]] = tmp
      break
    }
    case 'D': {
      c[3] = rotateFaceCW(c, 3)
      const tmp = [c[2][6], c[2][7], c[2][8]]
      ;[c[2][6], c[2][7], c[2][8]] = [c[4][6], c[4][7], c[4][8]]
      ;[c[4][6], c[4][7], c[4][8]] = [c[5][2], c[5][1], c[5][0]]
      ;[c[5][2], c[5][1], c[5][0]] = [c[1][6], c[1][7], c[1][8]]
      ;[c[1][6], c[1][7], c[1][8]] = tmp
      break
    }
    case "D'": {
      c[3] = rotateFaceCCW(c, 3)
      const tmp = [c[2][6], c[2][7], c[2][8]]
      ;[c[2][6], c[2][7], c[2][8]] = [c[1][6], c[1][7], c[1][8]]
      ;[c[1][6], c[1][7], c[1][8]] = [c[5][2], c[5][1], c[5][0]]
      ;[c[5][2], c[5][1], c[5][0]] = [c[4][6], c[4][7], c[4][8]]
      ;[c[4][6], c[4][7], c[4][8]] = tmp
      break
    }
    case 'R': {
      c[1] = rotateFaceCW(c, 1)
      const tmp = [c[0][2], c[0][5], c[0][8]]
      ;[c[0][2], c[0][5], c[0][8]] = [c[2][2], c[2][5], c[2][8]]
      ;[c[2][2], c[2][5], c[2][8]] = [c[3][2], c[3][5], c[3][8]]
      ;[c[3][2], c[3][5], c[3][8]] = [c[5][6], c[5][3], c[5][0]]
      ;[c[5][6], c[5][3], c[5][0]] = tmp
      break
    }
    case "R'": {
      c[1] = rotateFaceCCW(c, 1)
      const tmp = [c[0][2], c[0][5], c[0][8]]
      ;[c[0][2], c[0][5], c[0][8]] = [c[5][6], c[5][3], c[5][0]]
      ;[c[5][6], c[5][3], c[5][0]] = [c[3][2], c[3][5], c[3][8]]
      ;[c[3][2], c[3][5], c[3][8]] = [c[2][2], c[2][5], c[2][8]]
      ;[c[2][2], c[2][5], c[2][8]] = tmp
      break
    }
    case 'L': {
      c[4] = rotateFaceCW(c, 4)
      const tmp = [c[0][0], c[0][3], c[0][6]]
      ;[c[0][0], c[0][3], c[0][6]] = [c[5][8], c[5][5], c[5][2]]
      ;[c[5][8], c[5][5], c[5][2]] = [c[3][0], c[3][3], c[3][6]]
      ;[c[3][0], c[3][3], c[3][6]] = [c[2][0], c[2][3], c[2][6]]
      ;[c[2][0], c[2][3], c[2][6]] = tmp
      break
    }
    case "L'": {
      c[4] = rotateFaceCCW(c, 4)
      const tmp = [c[0][0], c[0][3], c[0][6]]
      ;[c[0][0], c[0][3], c[0][6]] = [c[2][0], c[2][3], c[2][6]]
      ;[c[2][0], c[2][3], c[2][6]] = [c[3][0], c[3][3], c[3][6]]
      ;[c[3][0], c[3][3], c[3][6]] = [c[5][8], c[5][5], c[5][2]]
      ;[c[5][8], c[5][5], c[5][2]] = tmp
      break
    }
    case 'F': {
      c[2] = rotateFaceCW(c, 2)
      const tmp = [c[0][6], c[0][7], c[0][8]]
      ;[c[0][6], c[0][7], c[0][8]] = [c[4][8], c[4][5], c[4][2]]
      ;[c[4][8], c[4][5], c[4][2]] = [c[3][2], c[3][1], c[3][0]]
      ;[c[3][2], c[3][1], c[3][0]] = [c[1][0], c[1][3], c[1][6]]
      ;[c[1][0], c[1][3], c[1][6]] = tmp
      break
    }
    case "F'": {
      c[2] = rotateFaceCCW(c, 2)
      const tmp = [c[0][6], c[0][7], c[0][8]]
      ;[c[0][6], c[0][7], c[0][8]] = [c[1][0], c[1][3], c[1][6]]
      ;[c[1][0], c[1][3], c[1][6]] = [c[3][2], c[3][1], c[3][0]]
      ;[c[3][2], c[3][1], c[3][0]] = [c[4][8], c[4][5], c[4][2]]
      ;[c[4][8], c[4][5], c[4][2]] = tmp
      break
    }
    case 'B': {
      c[5] = rotateFaceCW(c, 5)
      const tmp = [c[0][0], c[0][1], c[0][2]]
      ;[c[0][0], c[0][1], c[0][2]] = [c[1][2], c[1][5], c[1][8]]
      ;[c[1][2], c[1][5], c[1][8]] = [c[3][8], c[3][7], c[3][6]]
      ;[c[3][8], c[3][7], c[3][6]] = [c[4][0], c[4][3], c[4][6]]
      ;[c[4][0], c[4][3], c[4][6]] = tmp
      break
    }
    case "B'": {
      c[5] = rotateFaceCCW(c, 5)
      const tmp = [c[0][0], c[0][1], c[0][2]]
      ;[c[0][0], c[0][1], c[0][2]] = [c[4][0], c[4][3], c[4][6]]
      ;[c[4][0], c[4][3], c[4][6]] = [c[3][8], c[3][7], c[3][6]]
      ;[c[3][8], c[3][7], c[3][6]] = [c[1][2], c[1][5], c[1][8]]
      ;[c[1][2], c[1][5], c[1][8]] = tmp
      break
    }
    default:
      break
  }
  return c
}

export function generateScramble(n) {
  const seq = []
  let last = ''
  for (let i = 0; i < n; i++) {
    let m
    do {
      m = ALL_MOVES[Math.floor(Math.random() * ALL_MOVES.length)]
    } while (m[0] === last[0])
    seq.push(m)
    last = m
  }
  return seq
}

export function applySequence(cube, seq) {
  return seq.reduce((c, m) => applyMove(c, m), cube)
}
