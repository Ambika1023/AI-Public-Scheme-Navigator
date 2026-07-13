from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import requests

app = FastAPI()

# CORS setup
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str

# Load scheme knowledge
def load_schemes():
    with open("schemes.txt", "r", encoding="utf-8") as f:
        content = f.read()
    return content.split("\n\n")

schemes_data = load_schemes()

# Simple keyword-based retrieval
def retrieve_relevant_docs(query):
    query_words = query.lower().split()
    scored_docs = []

    for doc in schemes_data:
        score = sum(word in doc.lower() for word in query_words)
        scored_docs.append((score, doc))

    scored_docs.sort(reverse=True, key=lambda x: x[0])

    # Return top 2 relevant docs
    top_docs = [doc for score, doc in scored_docs[:2] if score > 0]

    return "\n".join(top_docs)

@app.post("/chat")
async def chat(data: ChatRequest):

    user_query = data.message

    # Retrieve relevant schemes
    context = retrieve_relevant_docs(user_query)

    if not context:
        context = "No specific scheme found in knowledge base."

    # Prompt to AI
    prompt = f"""
Answer the user's question using ONLY the provided context.

Context:
{context}

Question:
{user_query}
"""

    try:
        response = requests.post(
            "http://localhost:11434/api/generate",
            json={
                "model": "phi",
                "prompt": prompt,
                "stream": False
            },
            timeout=60
        )

        result = response.json()

        return {"reply": result.get("response", "No response generated.")}

    except Exception as e:
        return {
            "reply": "⚠️ AI service is not running.",
            "error": str(e)
        }

@app.get("/")
def home():
    return {"message": "Lightweight RAG Backend Running 🚀"}
