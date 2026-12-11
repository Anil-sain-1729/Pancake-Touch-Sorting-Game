from flask import Flask, render_template, request, jsonify
from pathlib import Path
import json

app = Flask(__name__)
SCORES_FILE = Path("scores.json")

def read_scores():
    if not SCORES_FILE.exists():
        return []
    try:
        return json.loads(SCORES_FILE.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        return []

@app.get("/")
def home():
    return render_template("index.html")

@app.get("/api/scores")
def scores():
    return jsonify(read_scores())

@app.post("/api/scores")
def save_score():
    data = request.get_json(silent=True) or {}
    name = str(data.get("name", "Player")).strip()[:20] or "Player"
    score, moves = data.get("score"), data.get("moves")
    if not all(isinstance(x, int) and x >= 0 for x in (score, moves)):
        return jsonify({"error": "Invalid score"}), 400
    records = read_scores()
    records.append({"name": name, "score": score, "moves": moves})
    records.sort(key=lambda x: (-x["score"], x["moves"]))
    records = records[:10]
    SCORES_FILE.write_text(json.dumps(records, indent=2), encoding="utf-8")
    return jsonify({"saved": True, "scores": records})

if __name__ == "__main__":
    app.run(debug=True)
