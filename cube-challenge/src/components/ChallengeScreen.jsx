import React, { useState, useCallback } from 'react'
import CubeNet from './CubeNet'
import styles from './ChallengeScreen.module.css'
import { MOVE_DESCS } from '../cubeLogic'

const CELEBRATIONS = [
  { emoji: '🎉', title: 'You crushed it!',  msg: "Your cube matches the pattern — that's seriously impressive!" },
  { emoji: '🔥', title: 'On fire!',         msg: 'Another one down! Your cubing skills are leveling up fast!' },
  { emoji: '⭐', title: 'Star move!',        msg: "You nailed the sequence perfectly. You're becoming a cube master!" },
  { emoji: '🏆', title: 'Champion!',        msg: "You're on a roll — can you keep the streak going?" },
  { emoji: '🧊', title: 'Ice cold!',        msg: "Cool, calm, and collected. That scramble didn't stand a chance!" },
]

const MODE_CONFIG = {
  easy:   { label: '🟢 Easy',   color: '#6BCB77' },
  medium: { label: '🟡 Medium', color: '#FFD93D' },
  hard:   { label: '🔴 Hard',   color: '#FF6B6B' },
}

const GUIDE = [
  ['R',  'Right face → clockwise'],
  ["R'", 'Right face → counter'],
  ['L',  'Left face → clockwise'],
  ["L'", 'Left face → counter'],
  ['U',  'Top face → clockwise'],
  ["U'", 'Top face → counter'],
  ['F',  'Front face → clockwise'],
  ["F'", 'Front face → counter'],
  ['D',  'Bottom face → clockwise'],
  ['B',  'Back face → clockwise'],
]

export default function ChallengeScreen({ mode, scramble, targetCube, streak, onDone, onSkip, onChangeMode }) {
  const [step, setStep] = useState(0)
  const [won, setWon] = useState(false)

  const cfg = MODE_CONFIG[mode]
  const currentMove = scramble[step]
  const [desc, tip] = MOVE_DESCS[currentMove] || [currentMove, '']
  const celeb = CELEBRATIONS[Math.min(streak, CELEBRATIONS.length - 1)]

  const handleNext = useCallback(() => {
    if (step < scramble.length - 1) setStep(s => s + 1)
  }, [step, scramble.length])

  const handleDone = useCallback(() => {
    setWon(true)
    onDone()
  }, [onDone])

  const handleNextChallenge = useCallback(() => {
    setStep(0)
    setWon(false)
  }, [])

  return (
    <div className={styles.wrapper}>
      {/* Top bar */}
      <div className={styles.topBar}>
        <span className={styles.modeBadge} style={{ color: cfg.color, background: `${cfg.color}22` }}>
          {cfg.label}
        </span>
        <div className={styles.streak}>
          <span>🔥</span>
          <span>{streak} streak</span>
        </div>
      </div>

      {/* Celebration */}
      {won && (
        <div className={styles.celebration}>
          <span className={styles.celebEmoji}>{celeb.emoji}</span>
          <div className={styles.celebTitle}>{celeb.title}</div>
          <div className={styles.celebMsg}>{celeb.msg}</div>
          <button
            className={styles.nextChallengeBtn}
            onClick={() => { handleNextChallenge(); onDone() }}
          >
            Next Challenge →
          </button>
        </div>
      )}

      {!won && (
        <>
          {/* Cube net */}
          <div className={styles.netCard}>
            <div className={styles.cardLabel}>Your target — make your cube look like this!</div>
            <CubeNet cube={targetCube} />
          </div>

          {/* Step tracker */}
          <div className={styles.stepTracker}>
            {scramble.map((_, i) => (
              <React.Fragment key={i}>
                {i > 0 && <div className={styles.stepLine} />}
                <div
                  className={`${styles.stepDot} ${i < step ? styles.dotDone : i === step ? styles.dotActive : ''}`}
                />
              </React.Fragment>
            ))}
          </div>

          {/* Current move */}
          <div className={styles.currentMoveCard}>
            <div className={styles.currentLabel}>Do this move now</div>
            <div className={styles.currentNotation}>{currentMove}</div>
            <div className={styles.currentDesc}>{desc}</div>
            <div className={styles.currentTip}>{tip}</div>
          </div>

          {/* Full sequence */}
          <div className={styles.seqCard}>
            <div className={styles.seqHeader}>
              <span className={styles.seqTitle}>Full sequence</span>
              <span className={styles.seqCount}>{scramble.length} moves</span>
            </div>
            <div className={styles.seqRow}>
              {scramble.map((m, i) => (
                <div
                  key={i}
                  className={`${styles.pill} ${i < step ? styles.pillDone : i === step ? styles.pillCurrent : ''}`}
                >
                  {m}
                </div>
              ))}
            </div>
            <div className={styles.guide}>
              <div className={styles.guideTitle}>Quick guide</div>
              <div className={styles.guideGrid}>
                {GUIDE.map(([n, d]) => (
                  <div key={n} className={styles.guideItem}>
                    <span className={styles.guideNotation}>{n}</span>
                    <span className={styles.guideMeaning}>{d}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className={styles.btnRow}>
            <button
              className={styles.btnNext}
              onClick={handleNext}
              disabled={step >= scramble.length - 1}
            >
              Next Step →
            </button>
            <button className={styles.btnDone} onClick={handleDone}>
              ✅ I'm Done!
            </button>
          </div>
          <button className={styles.btnSkip} onClick={onSkip}>Skip this challenge</button>
          <button className={styles.btnChangeMode} onClick={onChangeMode}>Change difficulty</button>
        </>
      )}
    </div>
  )
}
