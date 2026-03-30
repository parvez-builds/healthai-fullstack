from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from openai import OpenAI
import os
from dotenv import load_dotenv
import json

# 1. Load environment variables (API Key from .env)
load_dotenv()

# 2. Initialize FastAPI Server
app = FastAPI(title="HealthAI OpenAI Core Engine")

# 3. CORS Setup (Ye bahut zaroori hai taaki frontend backend se baat kar sake)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"], # Sirf tumhare frontend ko allow karega
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 4. Initialize OpenAI Client securely
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

# 5. Define Data Structure
class SymptomData(BaseModel):
    symptoms: str

# Health Check Route
@app.get("/")
def health_check():
    return {"status": "AI Core Online", "system": "Active"}

# Main Prediction Route
@app.post("/api/scan")
async def scan_symptoms(data: SymptomData):
    try:
        # Strict Prompt Engineering for Medical JSON Output
        prompt = f"""
        Act as an advanced Medical AI diagnostician. 
        Analyze these symptoms: "{data.symptoms}"
        
        Return ONLY a JSON object with exactly these keys. Do not add markdown or extra text.
        - "condition": A short name of the most likely medical condition.
        - "confidence": A number between 60 and 99 representing your confidence.
        - "riskLevel": Exactly one of ["Low", "Medium", "High", "Critical"].
        - "action": 1-2 short sentences of recommended next steps (e.g., rest, drink water, visit ER).
        """
        
        # Call OpenAI API (Using gpt-4o-mini for speed and accuracy)
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": "You are a medical AI that outputs strict JSON."},
                {"role": "user", "content": prompt}
            ],
            response_format={ "type": "json_object" }, # Ensures JSON response
            temperature=0.2 # Low temp for accurate, less random results
        )
        
        # Parse the JSON and send to frontend
        ai_result = json.loads(response.choices[0].message.content)
        return ai_result

    except Exception as e:
        print(f"Server Error: {e}")
        return {
            "condition": "System Error / Invalid API Key",
            "confidence": 0,
            "riskLevel": "Unknown",
            "action": "Ensure your OPENAI_API_KEY is correct in the .env file and you have available quota."
        }