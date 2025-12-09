import os
import openai
from fastapi import APIRouter
from pydantic import BaseModel
from dotenv import load_dotenv

load_dotenv()
router = APIRouter()

openai.api_key = os.getenv("OPENAI_API_KEY")

class Query(BaseModel):
    user_id: str
    message: str

user_db = {
    "user123": {
        "name": "Nandini",
        "semester": 4,
        "attendance": {
            "OS": 85,
            "OOP": 92,
            "Automata": 88
        }
    }
}

@router.post("/chat")
async def chat(req: Query):
    user = user_db.get(req.user_id, {})
    
    # Basic rule
    if "attendance" in req.message.lower():
        for subject, val in user.get("attendance", {}).items():
            if subject.lower() in req.message.lower():
                return {"reply": f"Your {subject} attendance is {val}%."}
    
    # AI fallback
    prompt = f"You are UEI AI Assistant. User Data: {user}. Question: {req.message}"
    
    if openai.api_key:
        response = openai.ChatCompletion.create(
            model="gpt-4o-mini",
            messages=[
                {"role":"system","content":prompt},
                {"role":"user","content":req.message}
            ]
        )
        return {"reply": response.choices[0].message.content}
    
    return {"reply": "AI key missing, rule-based response only."}
