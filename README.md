# Tic-Tac-Toe

A clean matte-editorial Tic-Tac-Toe game built in vanilla HTML, CSS, and JavaScript for [The Odin Project](https://www.theodinproject.com/), featuring local 2-Player mode and a computer bot with three difficulty levels.

**[Live Demo](https://sagarpawar-dev.github.io/tic-tac-toe/)**

![Tic-Tac-Toe gameplay showing vs Bot Hard mode win highlight and scoreboard](assets/screenshot.png)

## Features

- **2 Players & vs Bot:** Switch between local pass-and-play and playing against the computer.
- **Three Bot Difficulties:**
  - **Easy:** Chooses randomly among open squares.
  - **Medium:** Takes immediate wins, blocks 1-move threats, prioritizes center (`4`), or picks randomly.
  - **Hard:** Uses the depth-scored Minimax algorithm to play optimally.
- **Clear Match Tracking:** Per-player `WINS` scoreboard, active-turn badge, winning-line highlights, round restarts, and full score resets.
- **Turn Guards:** Disables clicks during the bot's brief thinking delay and cancels pending bot moves if you reset or switch modes mid-turn.

## Architecture

- Built with zero frameworks or build tools using modular vanilla JavaScript:
  - `createPlayer` factory (`isBot` flag + encapsulated win counter)
  - `gameBoard` (board state & placement validation)
  - `gameController` (rules, turns, win/tie checks, mode & difficulty state)
  - `botAI` (pure move selection for Easy, Medium, and Minimax Hard)
  - `displayController` (DOM rendering, bot turn scheduling, and event handling)

## Run Locally

Clone the repository and open `index.html` in your browser (or serve the folder with any static HTTP server):

```bash
git clone https://github.com/SagarPawar-dev/tic-tac-toe.git
cd tic-tac-toe
```
