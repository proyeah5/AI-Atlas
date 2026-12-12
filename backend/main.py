
from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(
    title="AI Atlas",
    description="Personal AI Workbench",
    version="0.1.0"
)

# 定义用户发送的数据结构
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
        "description": "Personal AI Workbench",
        "modules": [
            "Knowledge Management",
            "AI Assistant",
            "Data Analysis",
            "Automation"
        ]
    }


# 接收用户消息
@app.post("/api/message")
def receive_message(request: MessageRequest):
    user_message = request.message

    return {
        "received": True,
        "user_message": user_message,
        "reply": f"AI Atlas 已收到你的消息：{user_message}"
    }
