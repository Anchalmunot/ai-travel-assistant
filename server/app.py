from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/")
def home():
    return "TravelFlow AI Backend Running"

@app.route("/generate-itinerary", methods=["POST"])
def generate_itinerary():

    data = request.json

    user_prompt = data.get("prompt")

    fake_response = f"""
    AI Generated Trip Plan

    Destination Request:
    {user_prompt}

    Day 1:
    Explore famous attractions

    Day 2:
    Local food and shopping

    Day 3:
    Adventure activities

    Day 4:
    Relax and return
    """

    return jsonify({
        "itinerary": fake_response
    })

if __name__ == "__main__":
    app.run(port=8000, debug=True)