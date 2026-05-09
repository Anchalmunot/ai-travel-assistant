import { useState } from "react";
import axios from "axios";

function TravelForm() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [modification, setModification] = useState("");
  const [loading, setLoading] = useState(false);

  const generateItinerary = async () => {
    try {
      setLoading(true);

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
    } finally {
      setLoading(false);
    }
  };

  const updateItinerary = async () => {
    try {
      setLoading(true);

      const res = await axios.post(
        "http://127.0.0.1:8000/update-itinerary",
        {
          current_itinerary: response,
          modification: modification,
        }
      );

      setResponse(res.data.itinerary);
      setModification("");

    } catch (error) {
      console.log(error);
      setResponse("Error updating itinerary");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f172a, #020617)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "40px",
        color: "white",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "1000px",
          background: "rgba(255,255,255,0.05)",
          backdropFilter: "blur(12px)",
          borderRadius: "20px",
          padding: "40px",
          boxShadow: "0 0 25px rgba(0,0,0,0.4)",
        }}
      >
        <h1
          style={{
            fontSize: "60px",
            textAlign: "center",
            marginBottom: "10px",
          }}
        >
           AI Travel Assistant
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#cbd5e1",
            marginBottom: "40px",
            fontSize: "18px",
          }}
        >
          Plan smart trips powered by AI
        </p>

        <textarea
          rows="5"
          placeholder="Example: Plan a 4-day Goa trip under ₹15000..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          style={{
            width: "100%",
            padding: "18px",
            borderRadius: "15px",
            border: "1px solid #334155",
            background: "#1e293b",
            color: "white",
            fontSize: "17px",
            outline: "none",
            marginBottom: "25px",
          }}
        />

        <div style={{ textAlign: "center" }}>
          <button
            onClick={generateItinerary}
            style={{
              padding: "14px 30px",
              borderRadius: "12px",
              border: "none",
              background: "linear-gradient(to right, #2563eb, #3b82f6)",
              color: "white",
              fontSize: "17px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            {loading ? "Generating..." : "Generate Itinerary"}
          </button>
        </div>

        {response && (
          <>
            <div style={{ marginTop: "50px" }}>
              <h2
                style={{
                  marginBottom: "20px",
                  fontSize: "32px",
                }}
              >
                 Generated Itinerary
              </h2>

              <div
                style={{
                    background: "#111827",
                    padding: "30px",
                    borderRadius: "16px",
                    border: "1px solid #334155",
                    lineHeight: "1.9",
                    whiteSpace: "pre-wrap",
                    fontSize: "16px",
                    textAlign: "left",
                }}
                >
                {response
                    .split(/(?=Day\s\d+:)/)
                    .map((part, index) => {

                    if (index === 0 && !part.startsWith("Day")) {
                        return (
                        <div
                            key={index}
                            style={{
                            marginBottom: "25px",
                            lineHeight: "1.8",
                            }}
                        >
                            {part.replace(/\*\*/g, "")}
                        </div>
                        );
                    }
                    const firstLineEnd = part.indexOf("\n");
                    const dayTitle = part.substring(0, firstLineEnd);
                    const dayContent = part.substring(firstLineEnd + 1);
                    return (
                        <div key={index} style={{ marginTop: "35px" }}>
                        
                        <hr
                            style={{
                            border: "0.5px solid #334155",
                            marginBottom: "25px",
                            }}
                        />
                        <h2
                            style={{
                            textAlign: "center",
                            marginBottom: "25px",
                            color: "#60a5fa",
                            fontSize: "32px",
                            fontWeight: "bold",
                            }}
                        >
                            {dayTitle.replace(/\*\*/g, "")}
                        </h2>
                        <div
                            style={{
                            textAlign: "left",
                            lineHeight: "1.9",
                            }}
                        >
                            {dayContent.replace(/\*\*/g, "")}
                        </div>
                        </div>
                    );
                    })}
                </div>
            </div>

            <div style={{ marginTop: "40px" }}>
              <h2
                style={{
                  marginBottom: "15px",
                  fontSize: "28px",
                }}
              >
                 Refine Your Itinerary
              </h2>

              <textarea
                rows="3"
                placeholder="Example: Remove beaches and add nightlife"
                value={modification}
                onChange={(e) => setModification(e.target.value)}
                style={{
                  width: "100%",
                  padding: "18px",
                  borderRadius: "15px",
                  border: "1px solid #334155",
                  background: "#1e293b",
                  color: "white",
                  fontSize: "17px",
                  outline: "none",
                }}
              />

              <div style={{ textAlign: "center", marginTop: "20px" }}>
                <button
                  onClick={updateItinerary}
                  style={{
                    padding: "14px 30px",
                    borderRadius: "12px",
                    border: "none",
                    background:
                      "linear-gradient(to right, #7c3aed, #8b5cf6)",
                    color: "white",
                    fontSize: "17px",
                    cursor: "pointer",
                    fontWeight: "bold",
                  }}
                >
                  {loading ? "Updating..." : "Update Itinerary"}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default TravelForm;