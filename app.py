
from flask import Flask, render_template

app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/status")
def status():
    return {
        "project": "THE CRYPTO MUSEUM",
        "status": "online",
        "game_mode": "FIRST PERSON 3D",
        "rooms": 7
    }


if __name__ == "__main__":
    print("=" * 55)
    print(" THE CRYPTO MUSEUM: ESCAPE THROUGH TIME")
    print(" FIRST PERSON 3D ESCAPE GAME")
    print("=" * 55)

    app.run(host="127.0.0.1", port=5000, debug=True)
