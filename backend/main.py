import os
import asyncio
import json
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sse_starlette.sse import EventSourceResponse
from dotenv import load_dotenv

from models import ChatRequest
from services.llm_service import llm_service

load_dotenv()

app = FastAPI(
    title="Velocity Intranet API",
    description="A2UI-powered intranet platform with smart widget decisions",
    version="2.1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root():
    return {"status": "ok", "app": "Velocity API", "version": "2.1.0"}


@app.post("/api/chat")
async def chat(request: ChatRequest):
    """
    Smart chat endpoint - decides if widget is needed or just text response.
    """
    async def generate():
        try:
            async for response in llm_service.generate_response(request.message):
                if response["type"] == "text":
                    yield {"event": "text", "data": json.dumps({"message": response["content"]}, ensure_ascii=False)}
                elif response["type"] == "a2ui":
                    yield {"event": "a2ui", "data": response["content"]}
                elif response["type"] == "widget_start":
                    yield {"event": "widget_start", "data": "starting"}
                elif response["type"] == "widget_end":
                    yield {"event": "widget_end", "data": "complete"}
                
                await asyncio.sleep(0.03)
            
            yield {"event": "done", "data": "complete"}
            
        except Exception as e:
            yield {"event": "error", "data": str(e)}
    
    return EventSourceResponse(generate())


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)
