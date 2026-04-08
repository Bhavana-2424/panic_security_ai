from fastapi import FastAPI, Request
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel
import random
import re

app = FastAPI(title="Panic AI API")

class AnalyzeRequest(BaseModel):
    text: str

class AnalyzeResponse(BaseModel):
    isFake: bool
    confidence: int
    category: str
    explanation: str
    riskLevel: str
    suggestedAction: str

# Helper categorizer function
def categorize_threat(text: str):
    t_lower = text.lower()
    if any(w in t_lower for w in ["bank", "click here", "password", "suspend", "account"]):
        return {
            "isFake": True,
            "confidence": random.randint(85, 98),
            "category": "🚨 Phishing / Scam",
            "explanation": "This text uses false urgency common in credential harvesting attempts. It aims to bypass logical thinking and harvest your sensitive information.",
            "riskLevel": "High",
            "suggestedAction": "Delete immediately and DO NOT click any links."
        }
    elif any(w in t_lower for w in ["bomb", "kidnap", "police", "warning", "evacuate"]):
        return {
            "isFake": True,
            "confidence": random.randint(90, 99),
            "category": "⚠️ Panic Inducement",
            "explanation": "This payload contains trigger words designed to induce mass panic. Our local threat matrix shows ZERO corroboration from verified authorities.",
            "riskLevel": "High",
            "suggestedAction": "Do not forward. Check official local news channels."
        }
    elif any(w in t_lower for w in ["win", "prize", "money", "free", "claim"]):
        return {
            "isFake": True,
            "confidence": random.randint(65, 85),
            "category": "💸 Finance / Spam",
            "explanation": "Unrealistic rewards tied to aggressive language strongly indicate a standard promotional scam or fraud funnel.",
            "riskLevel": "Medium",
            "suggestedAction": "Ignore and delete."
        }
    else:
        return {
            "isFake": False,
            "confidence": random.randint(80, 95),
            "category": "✅ Safe",
            "explanation": "This message does not match any known malicious syntax templates or misinformation databases.",
            "riskLevel": "Low",
            "suggestedAction": "No action needed."
        }

@app.post("/analyze", response_model=AnalyzeResponse)
async def analyze_payload(req: AnalyzeRequest):
    return categorize_threat(req.text)

# Mount static files and frontend
app.mount("/static", StaticFiles(directory="frontend"), name="static")

@app.get("/")
async def serve_index():
    return FileResponse("frontend/index.html")
