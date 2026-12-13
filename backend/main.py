 
from fastapi import FastAPI
from backend.app.api.countries import router as countries_router
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(
    title="AI Atlas",
    description="AI Industry Intelligence & Research Platform",
    version="0.1.0"
)

# Allow local frontend applications to access the backend
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(
    countries_router,
    prefix="/api",
    tags=["Countries"]
)

class MessageRequest(BaseModel):
    message: str


@app.get("/")
def home():
    return {
        "message": "Welcome to AI Atlas"
    }


@app.get("/api/health")
def health():
    return {
        "status": "ok",
        "app": "AI Atlas"
    }


@app.get("/api/info")
def get_info():
    return {
        "name": "AI Atlas",
        "version": "0.1.0",
        "description": "AI Industry Intelligence & Research Platform",
        "modules": [
            "Dashboard",
            "Companies",
            "Products",
            "Industry Map",
            "Market Intelligence",
            "Research Lab"
        ]
    }


@app.post("/api/message")
def receive_message(request: MessageRequest):
    user_message = request.message

    return {
        "received": True,
        "user_message": user_message,
        "reply": f"AI Atlas received your message: {user_message}"
    }
