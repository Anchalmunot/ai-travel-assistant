import { useState } from "react";
import axios from "axios";

function TravelForm() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");

  const generateItinerary = async () => {
    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/generate-itinerary",
        {
          prompt: prompt,
        }
      );

      setResponse(res.data.itinerary);
    } catch (error) {
      console.log(error);
      setResponse("Error connecting to backend");
    }
  };

  return (
    <div
      style={{
        backgroundColor: "#0b1020",
        minHeight: "100vh",
        color: "white",
        padding: "40px",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "60px" }}>AI Travel Assistant</h1>

      <textarea
        rows="6"
        cols="50"
        placeholder="Enter your travel request..."
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        style={{
          padding: "10px",
          fontSize: "18px",
          borderRadius: "10px",
        }}
      />

      <br />
      <br />

      <button
        onClick={generateItinerary}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          borderRadius: "10px",
          cursor: "pointer",
        }}
      >
        Generate Itinerary
      </button>

      <div style={{ marginTop: "40px" }}>
        <h2>Generated Response</h2>

        <pre
          style={{
            whiteSpace: "pre-wrap",
            textAlign: "left",
            maxWidth: "700px",
            margin: "auto",
            background: "#1a1f35",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          {response}
        </pre>
      </div>
    </div>
  );
}

export default TravelForm;