import React from 'react'
import { COLOR_HEX } from '../cubeLogic'
import styles from './CubeNet.module.css'

// Layout: 12 cols x 9 rows
// U: col3 row0 | L: col0 row3 | F: col3 row3 | R: col6 row3 | B: col9 row3 | D: col3 row6
const FACE_POSITIONS = [
  { fi: 0, row: 0, col: 3 }, // U
  { fi: 4, row: 3, col: 0 }, // L
  { fi: 2, row: 3, col: 3 }, // F
  { fi: 1, row: 3, col: 6 }, // R
  { fi: 5, row: 3, col: 9 }, // B
  { fi: 3, row: 6, col: 3 }, // D
]

const FACE_LABELS = { 0: 'U', 1: 'R', 2: 'F', 3: 'D', 4: 'L', 5: 'B' }

export default function CubeNet({ cube }) {
  const COLS = 12, ROWS = 9
  const grid = Array.from({ length: ROWS }, () => Array(COLS).fill(null))

  FACE_POSITIONS.forEach(({ fi, row, col }) => {
    for (let i = 0; i < 9; i++) {
      grid[row + Math.floor(i / 3)][col + (i % 3)] = { color: cube[fi][i], face: fi, idx: i }
    }
  })

  return (
    <div className={styles.wrapper}>
      <div className={styles.faceLabels}>
        {FACE_POSITIONS.map(({ fi, row, col }) => (
          <div
            key={fi}
            className={styles.faceLabel}
            style={{ gridColumn: col + 2, gridRow: row + 1 }}
          >
            {FACE_LABELS[fi]}
          </div>
        ))}
      </div>
      <div className={styles.net}>
        {grid.map((row, r) =>
          row.map((cell, c) => (
            <div
              key={`${r}-${c}`}
              className={cell ? styles.cell : styles.empty}
              style={cell ? { background: COLOR_HEX[cell.color] } : {}}
            />
          ))
        )}
      </div>
    </div>
  )
}
