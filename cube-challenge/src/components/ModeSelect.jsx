import React, { useState } from 'react'
import styles from './ModeSelect.module.css'

const MODES = [
  { id: 'easy',   icon: '🟢', label: 'Easy',   desc: '3–5 moves\nGreat for beginners!',    color: '#6BCB77' },
  { id: 'medium', icon: '🟡', label: 'Medium', desc: '6–10 moves\nFor cube explorers',     color: '#FFD93D' },
  { id: 'hard',   icon: '🔴', label: 'Hard',   desc: '11–15 moves\nAre you ready?! 🔥',    color: '#FF6B6B' },
]

export default function ModeSelect({ onStart }) {
  const [selected, setSelected] = useState('easy')

  return (
    <div className={styles.wrapper}>
      <div className={styles.label}>Choose your difficulty</div>
      <div className={styles.grid}>
        {MODES.map(m => (
          <div
            key={m.id}
            className={`${styles.card} ${selected === m.id ? styles.selected : ''}`}
            style={{ '--accent': m.color }}
            onClick={() => setSelected(m.id)}
          >
            <span className={styles.icon}>{m.icon}</span>
            <span className={styles.name} style={{ color: m.color }}>{m.label}</span>
            <span className={styles.desc}>{m.desc}</span>
          </div>
        ))}
      </div>
      <button className={styles.startBtn} onClick={() => onStart(selected)}>
        🎯 Start Challenge!
      </button>
    </div>
  )
}
