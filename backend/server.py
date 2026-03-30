from fastapi import FastAPI, APIRouter, UploadFile, File, HTTPException, Response, Query
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Mail
import os
import logging
import uuid
import requests
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Object Storage
STORAGE_URL = "https://integrations.emergentagent.com/objstore/api/v1/storage"
EMERGENT_KEY = os.environ.get("EMERGENT_LLM_KEY")
APP_NAME = "spandana-dashboard"
storage_key = None

def init_storage():
    global storage_key
    if storage_key:
        return storage_key
    resp = requests.post(f"{STORAGE_URL}/init", json={"emergent_key": EMERGENT_KEY}, timeout=30)
    resp.raise_for_status()
    storage_key = resp.json()["storage_key"]
    return storage_key

def put_object(path: str, data: bytes, content_type: str) -> dict:
    key = init_storage()
    resp = requests.put(
        f"{STORAGE_URL}/objects/{path}",
        headers={"X-Storage-Key": key, "Content-Type": content_type},
        data=data, timeout=120
    )
    resp.raise_for_status()
    return resp.json()

def get_object(path: str):
    key = init_storage()
    resp = requests.get(
        f"{STORAGE_URL}/objects/{path}",
        headers={"X-Storage-Key": key}, timeout=60
    )
    resp.raise_for_status()
    return resp.content, resp.headers.get("Content-Type", "application/octet-stream")

app = FastAPI()
api_router = APIRouter(prefix="/api")

# Models
class ContactMessage(BaseModel):
    name: str
    email: str
    message: str

class ContactResponse(BaseModel):
    status: str
    message: str

class GalleryItem(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    storage_path: str
    original_filename: str
    content_type: str
    size: int
    category: str = "memories"
    caption: str = ""
    is_deleted: bool = False
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class GalleryItemResponse(BaseModel):
    id: str
    original_filename: str
    content_type: str
    size: int
    category: str
    caption: str
    created_at: str

# Routes
@api_router.get("/")
async def root():
    return {"message": "Spandana Dashboard API"}

@api_router.post("/contact", response_model=ContactResponse)
async def send_contact(data: ContactMessage):
    # Store in DB
    doc = {
        "id": str(uuid.uuid4()),
        "name": data.name,
        "email": data.email,
        "message": data.message,
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    await db.contact_messages.insert_one(doc)

    # Send email via SendGrid
    try:
        html_content = f"""
        <html><body>
        <h2>New Contact Message from Spandana Dashboard</h2>
        <p><strong>Name:</strong> {data.name}</p>
        <p><strong>Email:</strong> {data.email}</p>
        <div style="border:1px solid #ccc;padding:15px;margin:10px 0;border-radius:8px;">
        <h3>Message:</h3>
        <p>{data.message}</p>
        </div>
        </body></html>
        """
        message = Mail(
            from_email=os.environ.get('SENDER_EMAIL'),
            to_emails=os.environ.get('SENDER_EMAIL'),
            subject=f"Contact from {data.name} - Spandana Dashboard",
            html_content=html_content
        )
        sg = SendGridAPIClient(os.environ.get('SENDGRID_API_KEY'))
        sg.send(message)
        return ContactResponse(status="success", message="Message sent successfully!")
    except Exception as e:
        logger.error(f"SendGrid error: {e}")
        return ContactResponse(status="partial", message="Message saved but email delivery failed.")

@api_router.post("/upload")
async def upload_file(file: UploadFile = File(...), category: str = "memories", caption: str = ""):
    ext = file.filename.split(".")[-1] if "." in file.filename else "bin"
    path = f"{APP_NAME}/uploads/{uuid.uuid4()}.{ext}"
    data = await file.read()
    result = put_object(path, data, file.content_type or "application/octet-stream")

    doc = {
        "id": str(uuid.uuid4()),
        "storage_path": result["path"],
        "original_filename": file.filename,
        "content_type": file.content_type,
        "size": result["size"],
        "category": category,
        "caption": caption,
        "is_deleted": False,
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    await db.gallery_items.insert_one(doc)
    return {
        "id": doc["id"],
        "original_filename": doc["original_filename"],
        "content_type": doc["content_type"],
        "size": doc["size"],
        "category": doc["category"],
        "caption": doc["caption"],
        "created_at": doc["created_at"],
        "storage_path": doc["storage_path"]
    }

@api_router.get("/gallery", response_model=List[GalleryItemResponse])
async def get_gallery(category: Optional[str] = None):
    query = {"is_deleted": False}
    if category:
        query["category"] = category
    items = await db.gallery_items.find(query, {"_id": 0}).sort("created_at", -1).to_list(100)
    return items

@api_router.delete("/gallery/{item_id}")
async def delete_gallery_item(item_id: str):
    result = await db.gallery_items.update_one(
        {"id": item_id},
        {"$set": {"is_deleted": True}}
    )
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Item not found")
    return {"status": "deleted"}

@api_router.get("/files/{path:path}")
async def download_file(path: str):
    record = await db.gallery_items.find_one({"storage_path": path, "is_deleted": False}, {"_id": 0})
    if not record:
        raise HTTPException(status_code=404, detail="File not found")
    data, content_type = get_object(path)
    return Response(content=data, media_type=record.get("content_type", content_type))

@api_router.get("/resume-url")
async def get_resume_url():
    return {"url": "https://customer-assets.emergentagent.com/job_spandana-portfolio-1/artifacts/amw6riwr_Sachin_Rao%20K_ETL_resume.pdf"}

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def startup():
    try:
        init_storage()
        logger.info("Object storage initialized")
    except Exception as e:
        logger.error(f"Storage init failed: {e}")

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
