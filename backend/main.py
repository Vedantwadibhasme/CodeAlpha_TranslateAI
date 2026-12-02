
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
import httpx

# Create FastAPI application FIRST
app = FastAPI(
    title="TranslateAI",
    description="Free language translation application",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174"
    ],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"]
)


# Translation request model
class TranslateRequest(BaseModel):
    text: str = Field(min_length=1, max_length=450)
    source_language: str = "en"
    target_language: str = "hi"


# Home route
@app.get("/")
def home():
    return {
        "message": "Welcome to TranslateAI",
        "status": "Running",
        "provider": "MyMemory Free API"
    }


# Health check
@app.get("/api/health")
def health():
    return {
        "status": "healthy",
        "backend": "FastAPI"
    }


# Translation route
@app.post("/api/translate")
async def translate(data: TranslateRequest):

    if not data.text.strip():
        raise HTTPException(400, "Please enter text.")

    if data.source_language == data.target_language:
        raise HTTPException(400, "Choose two different languages.")

    url = "https://api.mymemory.translated.net/get"

    params = {
        "q": data.text,
        "langpair": f"{data.source_language}|{data.target_language}"
    }

    try:
        async with httpx.AsyncClient(timeout=20) as client:
            response = await client.get(url, params=params)
            response.raise_for_status()
            result = response.json()

        translated = result.get("responseData", {}).get(
            "translatedText", ""
        )

        if result.get("responseStatus") != 200 or not translated:
            raise HTTPException(
                status_code=502,
                detail=result.get(
                    "responseDetails",
                    "Translation service unavailable."
                )
            )

        return {
            "original_text": data.text,
            "translated_text": translated,
            "source_language": data.source_language,
            "target_language": data.target_language,
            "provider": "MyMemory"
        }

    except httpx.HTTPError:
        raise HTTPException(
            status_code=502,
            detail="Translation service connection failed."
        )
