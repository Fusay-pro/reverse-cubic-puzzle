# Cube Challenge 🧊

A web app for kids who love Rubik's cubes. The app generates a random scramble, shows you the target cube pattern, and guides you step-by-step through the moves — then you do it on your real cube!

## Features

- **3 difficulty modes** — Easy (3–5 moves), Medium (6–10), Hard (11–15)
- **Real cube simulator** — all scrambles are 100% physically valid
- **Visual cube net** — see all 6 faces unfolded so you know exactly what to aim for
- **Step-by-step guide** — follow one move at a time with plain English descriptions
- **Streak tracker** — keep track of how many challenges you complete in a row

## Getting Started

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Tech Stack

- React 18
- Vite
- CSS Modules
- No external dependencies beyond React

## How It Works

1. Pick a difficulty
2. The app generates a random scramble by simulating moves on a solved cube
3. The resulting state is shown as an unfolded cube net (your target)
4. Follow the move sequence step by step on your real cube
5. Hit "I'm Done!" when your cube matches the target
6. Get a new challenge!

Built for CN330 Computer Application Development — Thammasat School of Engineering.
