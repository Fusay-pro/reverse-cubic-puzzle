import React, { useState, useCallback } from 'react'
import ModeSelect from './components/ModeSelect'
import ChallengeScreen from './components/ChallengeScreen'
import { SOLVED_STATE, generateScramble, applySequence } from './cubeLogic'
import styles from './App.module.css'

const MODE_RANGE = {
  easy:   { min: 3, max: 5 },
  medium: { min: 6, max: 10 },
  hard:   { min: 11, max: 15 },
}

function newChallenge(mode) {
  const { min, max } = MODE_RANGE[mode]
  const n = min + Math.floor(Math.random() * (max - min + 1))
  const scramble = generateScramble(n)
  const targetCube = applySequence(SOLVED_STATE.map(f => [...f]), scramble)
  return { scramble, targetCube }
}

export default function App() {
  const [screen, setScreen] = useState('mode') // 'mode' | 'challenge'
  const [mode, setMode] = useState('easy')
  const [challenge, setChallenge] = useState(null)
  const [streak, setStreak] = useState(0)

  const handleStart = useCallback((selectedMode) => {
    setMode(selectedMode)
    setChallenge(newChallenge(selectedMode))
    setStreak(0)
    setScreen('challenge')
  }, [])

  const handleDone = useCallback(() => {
    setStreak(s => s + 1)
    setChallenge(newChallenge(mode))
  }, [mode])

  const handleSkip = useCallback(() => {
    setStreak(0)
    setChallenge(newChallenge(mode))
  }, [mode])

  const handleChangeMode = useCallback(() => {
    setScreen('mode')
    setStreak(0)
  }, [])

  return (
    <div className={styles.container}>
      <div className={styles.logo}>Cube Challenge</div>
      <div className={styles.tagline}>Scramble your real cube to match! 🧊</div>

      {screen === 'mode' && (
        <ModeSelect onStart={handleStart} />
      )}

      {screen === 'challenge' && challenge && (
        <ChallengeScreen
          mode={mode}
          scramble={challenge.scramble}
          targetCube={challenge.targetCube}
          streak={streak}
          onDone={handleDone}
          onSkip={handleSkip}
          onChangeMode={handleChangeMode}
        />
      )}
    </div>
  )
}
