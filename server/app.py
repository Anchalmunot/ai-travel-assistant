from flask import Flask, request, jsonify
from flask_cors import CORS
from google import genai
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))


@app.route("/")
def home():
    return "TravelFlow AI Backend Running"


@app.route("/generate-itinerary", methods=["POST"])
def generate_itinerary():

    data = request.json
    user_prompt = data.get("prompt")

    final_prompt = f"""
    Create a detailed travel itinerary for:
    {user_prompt}

    Include:
    - Day wise plan
    - Places to visit
    - Food suggestions
    - Budget tips
    """

    response = client.models.generate_content(
        model="gemini-2.5-flash-lite",
        contents=final_prompt
    )

    return jsonify({
        "itinerary": response.text
    })


@app.route("/update-itinerary", methods=["POST"])
def update_itinerary():

    data = request.json

    current_itinerary = data.get("current_itinerary")
    modification = data.get("modification")

    update_prompt = f"""
    This is the current itinerary:

    {current_itinerary}

    Modify the itinerary according to this request:

    {modification}

    Return the updated complete itinerary.
    """

    response = client.models.generate_content(
        model="gemini-2.5-flash-lite",
        contents=update_prompt
    )

    return jsonify({
        "itinerary": response.text
    })


if __name__ == "__main__":
    app.run(port=8000, debug=True)