import subprocess
from pathlib import Path
from flask import Flask, jsonify, request, send_from_directory

BASE_DIR = Path(__file__).resolve().parent
ENGINE_PATH = BASE_DIR / "engine" / "stockfish.exe"

app = Flask(__name__, static_folder=str(BASE_DIR), static_url_path="")


def query_stockfish(moves: list[str], depth: int = 15) -> dict:
    if not ENGINE_PATH.exists():
        raise FileNotFoundError(f"Engine not found at: {ENGINE_PATH}")

    proc = subprocess.Popen(
        [str(ENGINE_PATH)],
        stdin=subprocess.PIPE,
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        text=True,
        bufsize=1,
    )

    best_move = None
    last_info = ""
    score_cp = None
    score_mate = None

    def send(cmd: str) -> None:
        assert proc.stdin is not None
        proc.stdin.write(cmd + "\n")
        proc.stdin.flush()

    try:
        send("uci")
        while True:
            line = proc.stdout.readline().strip()
            if line == "uciok":
                break

        send("isready")
        while True:
            line = proc.stdout.readline().strip()
            if line == "readyok":
                break

        pos_cmd = "position startpos" + (f" moves {' '.join(moves)}" if moves else "")
        send(pos_cmd)
        send(f"go depth {max(1, min(depth, 30))}")

        while True:
            line = proc.stdout.readline().strip()
            if not line:
                break
            if line.startswith("info "):
                last_info = line
                parts = line.split()
                if "cp" in parts:
                    idx = parts.index("cp")
                    if idx + 1 < len(parts):
                        try:
                            score_cp = int(parts[idx + 1])
                            score_mate = None
                        except ValueError:
                            pass
                if "mate" in parts:
                    idx = parts.index("mate")
                    if idx + 1 < len(parts):
                        try:
                            score_mate = int(parts[idx + 1])
                            score_cp = None
                        except ValueError:
                            pass
            elif line.startswith("bestmove "):
                parts = line.split()
                best_move = parts[1] if len(parts) > 1 else None
                break

        send("quit")
    finally:
        proc.terminate()

    return {
        "bestmove": best_move,
        "cp": score_cp,
        "mate": score_mate,
        "info": last_info,
    }


@app.route("/")
def index():
    return send_from_directory(BASE_DIR, "index.html")


@app.post("/api/move")
def api_move():
    data = request.get_json(silent=True) or {}
    moves = data.get("moves") or []
    depth = int(data.get("depth") or 15)
    try:
        result = query_stockfish(moves=moves, depth=depth)
        return jsonify(result)
    except Exception as exc:
        return jsonify({"error": str(exc)}), 500


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=8080, debug=False)
