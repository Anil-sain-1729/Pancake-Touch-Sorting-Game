# Pancake Touch Sorting Game

A touch-friendly DSA game built with HTML, CSS, JavaScript and Python Flask.

## How the touch/click action works
Tap or click a pancake line. The selected pancake and every pancake above it reverse as one prefix flip. The top pancake itself is not a valid flip point.

Goal: sort from smallest at the top to largest at the bottom.

## Run on Windows
1. Extract the ZIP.
2. Open Command Prompt inside the extracted folder.
3. Run `pip install -r requirements.txt`
4. Run `python app.py`
5. Open http://127.0.0.1:5000 in your browser.

## Project files
- `app.py`: Python Flask server and leaderboard API
- `templates/index.html`: game page
- `static/style.css`: responsive design
- `static/game.js`: touch/click flip logic, score and game state
- `requirements.txt`: Flask dependency

Scores are stored locally in `scores.json` after saving a score.
