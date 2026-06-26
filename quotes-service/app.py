import logging
import random

from flask import Flask, jsonify

app = Flask(__name__)

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(message)s",
)
logger = logging.getLogger("quotes-service")

#In-memory data
QUOTES = [
    {"text": "Simplicity is the soul of efficiency.", "author": "Austin Freeman"},
    {"text": "Make it work, then make it right, then make it fast.", "author": "Kent Beck"},
    {"text": "The best error message is the one that never shows up.", "author": "Thomas Fuchs"},
    {"text": "Programs must be written for people to read.", "author": "Harold Abelson"},
    {"text": "Done is better than perfect.", "author": "Sheryl Sandberg"},
]


@app.route("/quotes/random", methods=["GET"])
def get_random_quote():
    quote = random.choice(QUOTES)
    logger.info("Served random quote by %s", quote["author"])
    return jsonify(quote), 200


@app.route("/health", methods=["GET"])
def health_check():
    return jsonify({"status": "ok", "service": "quotes-service"}), 200


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5001, debug=False)