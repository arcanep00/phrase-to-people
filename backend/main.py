import os
import logging
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from routes.search import router

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

load_dotenv()

groq_key = os.getenv("GROQ_API_KEY")
if not groq_key:
    logger.warning("GROQ_API_KEY is not set. AI analysis will return fallback results.")
else:
    logger.info("GROQ_API_KEY loaded (len=%d).", len(groq_key))

allowed_origins = os.getenv("ALLOWED_ORIGINS", "http://localhost:3000").split(",")

app = FastAPI(title="LinkedIn Influencer Discovery Tool")

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router, prefix="/api")


@app.get("/")
def root():
    return {"status": "ok", "message": "LinkedIn Influencer Discovery Tool is running"}
