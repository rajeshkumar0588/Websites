from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

import os
import uuid
import logging
import httpx
import bcrypt
import jwt
from datetime import datetime, timezone, timedelta
from typing import List, Optional

from fastapi import FastAPI, APIRouter, Depends, HTTPException, Request, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, Field, EmailStr, ConfigDict


# ─── Config ────────────────────────────────────────────────────────────────
MONGO_URL = os.environ["MONGO_URL"]
DB_NAME = os.environ["DB_NAME"]
JWT_SECRET = os.environ["JWT_SECRET"]
JWT_ALGORITHM = "HS256"
JWT_EXP_HOURS = 24 * 7

EMAIL_BASE_URL = "https://integrations.emergentagent.com"
EMAIL_KEY = os.environ.get("EMERGENT_EMAIL_KEY", "")
EMAIL_FROM_NAME = os.environ.get("EMAIL_FROM_NAME", "Street Tales Productions")
OWNER_EMAIL = os.environ.get("OWNER_EMAIL", "delivered@resend.dev")

# Direct Resend (preferred if RESEND_API_KEY is set — uses the user's own account)
RESEND_API_KEY = os.environ.get("RESEND_API_KEY", "")
RESEND_FROM = os.environ.get("RESEND_FROM", "Street Tales Productions <onboarding@resend.dev>")
RESEND_URL = "https://api.resend.com/emails"

# ─── DB ────────────────────────────────────────────────────────────────────
client = AsyncIOMotorClient(MONGO_URL)
db = client[DB_NAME]

# ─── App ───────────────────────────────────────────────────────────────────
app = FastAPI(title="Street Tales Productions API")
api = APIRouter(prefix="/api")
bearer = HTTPBearer(auto_error=False)

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s: %(message)s")
log = logging.getLogger("streettales")


# ─── Helpers ───────────────────────────────────────────────────────────────
def hash_password(pw: str) -> str:
    return bcrypt.hashpw(pw.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


def verify_password(pw: str, hashed: str) -> bool:
    try:
        return bcrypt.checkpw(pw.encode("utf-8"), hashed.encode("utf-8"))
    except Exception:
        return False


def create_access_token(user_id: str, email: str) -> str:
    payload = {
        "sub": user_id,
        "email": email,
        "exp": datetime.now(timezone.utc) + timedelta(hours=JWT_EXP_HOURS),
        "type": "access",
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)


async def get_current_admin(creds: Optional[HTTPAuthorizationCredentials] = Depends(bearer)) -> dict:
    if not creds or not creds.credentials:
        raise HTTPException(status_code=401, detail="Not authenticated")
    try:
        payload = jwt.decode(creds.credentials, JWT_SECRET, algorithms=[JWT_ALGORITHM])
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")
    user = await db.users.find_one({"id": payload.get("sub")}, {"_id": 0, "password_hash": 0})
    if not user or user.get("role") != "admin":
        raise HTTPException(status_code=401, detail="Admin not found")
    return user


async def send_email(recipients, subject: str, html: str, reply_to: Optional[str] = None) -> Optional[str]:
    if isinstance(recipients, str):
        to_list = [r.strip() for r in recipients.split(",") if r.strip()]
    else:
        to_list = [r for r in recipients if r]
    if not to_list:
        log.warning("send_email called with no recipients")
        return None

    # Preferred path: direct Resend using the user's own API key (authenticates from a verified domain).
    if RESEND_API_KEY:
        payload = {
            "from": RESEND_FROM,
            "to": to_list,
            "subject": subject,
            "html": html,
        }
        if reply_to:
            payload["reply_to"] = reply_to
        try:
            async with httpx.AsyncClient(timeout=30) as c:
                r = await c.post(
                    RESEND_URL,
                    headers={
                        "Authorization": f"Bearer {RESEND_API_KEY}",
                        "Content-Type": "application/json",
                    },
                    json=payload,
                )
            if r.status_code >= 400:
                log.error(f"Resend direct send failed {r.status_code}: {r.text}")
            else:
                mid = r.json().get("id")
                log.info(f"Resend direct sent to {to_list} — id={mid} subject={subject!r}")
                return mid
        except Exception as e:
            log.error(f"Resend direct send exception to {to_list}: {e}")
        # Fall through to Emergent proxy if direct send failed.

    # Fallback path: Emergent-managed Resend proxy.
    if not EMAIL_KEY:
        log.warning("EMERGENT_EMAIL_KEY missing — no email sent")
        return None
    payload = {"to": to_list, "subject": subject, "html": html, "from_name": EMAIL_FROM_NAME}
    if reply_to:
        payload["contact_email"] = reply_to
    try:
        async with httpx.AsyncClient(timeout=30) as c:
            r = await c.post(
                f"{EMAIL_BASE_URL}/api/v1/email/send",
                headers={"X-Email-Key": EMAIL_KEY},
                json=payload,
            )
        r.raise_for_status()
        log.info(f"Emergent proxy sent to {to_list} — subject: {subject}")
        return r.json().get("id")
    except Exception as e:
        log.error(f"Emergent proxy send failed to {to_list}: {e}")
        return None


# ─── Models ────────────────────────────────────────────────────────────────
class LoginReq(BaseModel):
    email: EmailStr
    password: str


class ContactCreate(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: EmailStr
    subject: str = Field(min_length=1, max_length=180)
    message: str = Field(min_length=1, max_length=4000)
    project_type: Optional[str] = None
    company: Optional[str] = None
    project_stage: Optional[str] = None


class ContactOut(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    name: str
    email: EmailStr
    subject: str
    message: str
    project_type: Optional[str] = None
    company: Optional[str] = None
    project_stage: Optional[str] = None
    status: str = "new"
    created_at: str


class ContactPatch(BaseModel):
    status: str


class FilmOut(BaseModel):
    id: str
    slug: str
    title: str
    year: int
    role: str
    category: str
    platform: Optional[str] = None
    poster: Optional[str] = None
    youtube_id: Optional[str] = None
    trailer_url: Optional[str] = None
    description: Optional[str] = None
    highlight: bool = False


class BlogPost(BaseModel):
    id: str
    title: str
    excerpt: str
    body: str
    author: str
    published_at: str
    cover: str
    tag: str


# ─── Seed ──────────────────────────────────────────────────────────────────
PROJECTS_SEED = [
    {"title": "Delhi Crime — Season 03", "year": 2025, "role": "Post-Production", "category": "Series", "platform": "Netflix", "youtube_id": "9I4FKW0tlFU", "highlight": True},
    {"title": "Delhi Crime — Season 02", "year": 2022, "role": "Post-Production", "category": "Series", "platform": "Netflix", "youtube_id": "uLX_gQVsCK4", "highlight": True},
    {"title": "Boong", "year": 2024, "role": "Post-Production", "category": "Film", "platform": "BAFTA-honoured", "youtube_id": "2tYC_fBLDUE", "highlight": True},
    {"title": "Kaala Paani", "year": 2023, "role": "Script Supervisor · Showrunner's Creative Associate", "category": "Series", "platform": "Netflix", "youtube_id": "6ph4WPZIrbM", "highlight": True},
    {"title": "Gulmohar", "year": 2023, "role": "Post-Production", "category": "Film", "platform": "Disney+ Hotstar", "youtube_id": "dF-DUTR7rxY"},
    {"title": "Jaadugar", "year": 2022, "role": "Script Supervisor · Director's Assistant", "category": "Film", "platform": "Netflix", "youtube_id": "i7yFiUio0u0"},
    {"title": "House of Secrets: The Burari Deaths", "year": 2021, "role": "Post-Production", "category": "Series", "platform": "Netflix", "youtube_id": "Gp3OmiJMGjc"},
    {"title": "Cartel", "year": 2021, "role": "Creative Head", "category": "Series", "platform": "MX Player / ALT Balaji", "youtube_id": "EQ9zXtlMRpM"},
    {"title": "Serious Men", "year": 2020, "role": "Post-Production", "category": "Film", "platform": "Netflix", "youtube_id": "naXf8R1aOik"},
    {"title": "Dupahiya", "year": 2025, "role": "Post-Production", "category": "Series", "platform": "Prime Video", "youtube_id": "YZ1S3Jvegz4"},
    {"title": "Coldd Lassi Aur Chicken Masala", "year": 2019, "role": "Creative Head", "category": "Series", "platform": "ZEE5 / ALT Balaji", "youtube_id": "fA5foLCnFBE"},
    {"title": "Laal Ishq", "year": 2018, "role": "Creative Head", "category": "Series", "platform": "& TV", "youtube_id": "fRAnB5V8oB8"},
]

BLOG_SEED = [
    {
        "title": "From Concept to Final Frame — Our Philosophy",
        "excerpt": "The Street Tales pipeline treats every project as a single continuous idea, from the first blank page to the last colour pass.",
        "body": "We built Street Tales Productions to close the widening gap between story-craft and post-craft in Indian cinema. Concept, development, production and finishing are not five departments — they are one continuous act of translation. Every project we take on is designed backwards from the final master and forwards from the first idea, so no frame ever loses its intent.",
        "author": "Rajesh Kumar Yadav",
        "tag": "Manifesto",
        "cover": "https://images.unsplash.com/photo-1632187989763-c9c620420b4d?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=1400",
    },
    {
        "title": "Notes from the Set of Kaala Paani",
        "excerpt": "What a survival drama on a fictional Andaman archipelago taught us about continuity, restraint, and the invisible hand of a script supervisor.",
        "body": "The most invisible department on a great show is often the one that keeps it standing. Continuity is grammar. On Kaala Paani we learned to make the grammar disappear so the audience could stay inside the story.",
        "author": "Krishna Pandey",
        "tag": "Field Notes",
        "cover": "https://images.unsplash.com/photo-1518929458119-e5bf444c30f4?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=1400",
    },
    {
        "title": "Boong, BAFTA and the Long Road Home",
        "excerpt": "Being part of the first Indian film honoured by BAFTA taught us to build workflows that are as global as our storytelling ambitions.",
        "body": "Boong is a Manipuri-language debut feature that quietly re-drew the map of what an Indian independent film can achieve. Working on its post-production journey re-taught us that finishing is not a decoration — it is where a film finally becomes itself.",
        "author": "Rajesh Kumar Yadav",
        "tag": "Journal",
        "cover": "https://images.unsplash.com/photo-1574717025058-2f8737d2e2b7?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=1400",
    },
]


async def seed_admin():
    email = os.environ["ADMIN_EMAIL"]
    password = os.environ["ADMIN_PASSWORD"]
    existing = await db.users.find_one({"email": email})
    if not existing:
        await db.users.insert_one({
            "id": str(uuid.uuid4()),
            "email": email,
            "password_hash": hash_password(password),
            "name": "Street Tales Admin",
            "role": "admin",
            "created_at": datetime.now(timezone.utc).isoformat(),
        })
        log.info(f"Seeded admin: {email}")
    elif not verify_password(password, existing["password_hash"]):
        await db.users.update_one({"email": email}, {"$set": {"password_hash": hash_password(password)}})
        log.info("Admin password rotated from .env")


async def seed_content():
    # Force reseed of films to switch from unsplash posters to YouTube-based projects.
    version = await db.meta.find_one({"key": "films_version"})
    if not version or version.get("value") != "v3-slug":
        await db.films.delete_many({})

        def _slugify(t: str) -> str:
            import re
            s = re.sub(r"[^a-z0-9]+", "-", t.lower()).strip("-")
            return re.sub(r"-+", "-", s)

        descriptions = {
            "Delhi Crime — Season 03": "A gritty, procedural drama tracking DCP Vartika Chaturvedi and her Special Cell team through Delhi's most confounding cases. Street Tales handled post-production for the third season of India's International Emmy-winning series.",
            "Delhi Crime — Season 02": "The Karan Kashyap-directed second season pursued the Kachcha Baniyan copycats across Delhi and beyond. Street Tales led post-production, shepherding the season through offline, VFX and final mastering.",
            "Boong": "Lakshmipriya Devi's Manipuri-language debut feature — the first Indian film to receive a BAFTA honour. Street Tales was part of the post-production journey that took the film from the North-East to global festivals.",
            "Kaala Paani": "A survival drama set in a fictional Andaman archipelago. Krishna Pandey served as Script Supervisor and Showrunner's Creative Associate, holding continuity across an 8-episode ensemble narrative.",
            "Gulmohar": "Rahul V. Chittella's Disney+ Hotstar family drama with Manoj Bajpayee and Sharmila Tagore, mapping four generations across a single last supper at a Delhi bungalow.",
            "Jaadugar": "A Netflix football comedy directed by Sameer Saxena. Krishna Pandey served as Script Supervisor and Director's Assistant across the film's Neemuch schedule.",
            "House of Secrets: The Burari Deaths": "The Netflix documentary series that reopened one of India's most haunting family cases. Street Tales handled post-production.",
            "Cartel": "The MX Player / ALT Balaji Mumbai-underworld saga where Krishna Pandey served as Creative Head across the 9-episode arc.",
            "Serious Men": "Sudhir Mishra's caste satire starring Nawazuddin Siddiqui, adapted from Manu Joseph's novel. Post-production by Street Tales.",
            "Dupahiya": "A Prime Video comedy following a village on the eve of its own festival — post-production by Street Tales.",
            "Coldd Lassi Aur Chicken Masala": "The ZEE5 / ALT Balaji chef romance with Divyanka Tripathi and Rajeev Khandelwal, with Krishna Pandey as Creative Head.",
            "Laal Ishq": "The & TV supernatural anthology series with Krishna Pandey as Creative Head.",
        }

        docs = []
        for i, f in enumerate(PROJECTS_SEED):
            yt = f["youtube_id"]
            docs.append({
                "id": str(uuid.uuid4()),
                "slug": _slugify(f["title"]),
                "title": f["title"],
                "year": f["year"],
                "role": f["role"],
                "category": f["category"],
                "platform": f.get("platform"),
                "poster": f"https://img.youtube.com/vi/{yt}/maxresdefault.jpg",
                "youtube_id": yt,
                "trailer_url": f"https://www.youtube.com/watch?v={yt}",
                "description": descriptions.get(f["title"]),
                "highlight": f.get("highlight", False),
                "order": i,
            })
        await db.films.insert_many(docs)
        await db.meta.update_one({"key": "films_version"}, {"$set": {"value": "v3-slug"}}, upsert=True)
        log.info(f"Seeded {len(docs)} projects with slugs and descriptions")

    if await db.blog_posts.count_documents({}) == 0:
        now = datetime.now(timezone.utc)
        docs = []
        for i, p in enumerate(BLOG_SEED):
            docs.append({
                "id": str(uuid.uuid4()),
                "title": p["title"],
                "excerpt": p["excerpt"],
                "body": p["body"],
                "author": p["author"],
                "tag": p["tag"],
                "cover": p["cover"],
                "published_at": (now - timedelta(days=i * 14)).isoformat(),
            })
        await db.blog_posts.insert_many(docs)
        log.info(f"Seeded {len(docs)} blog posts")


# ─── Routes ────────────────────────────────────────────────────────────────
@api.get("/")
async def root():
    return {"service": "Street Tales Productions API", "status": "ok"}


@api.get("/health")
async def health():
    try:
        await db.command("ping")
        return {"status": "ok", "time": datetime.now(timezone.utc).isoformat()}
    except Exception as e:
        raise HTTPException(status_code=503, detail=str(e))


# Auth
@api.post("/auth/login")
async def login(req: LoginReq):
    user = await db.users.find_one({"email": req.email.lower()})
    if not user or not verify_password(req.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    token = create_access_token(user["id"], user["email"])
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {"id": user["id"], "email": user["email"], "name": user.get("name"), "role": user.get("role")},
    }


@api.get("/auth/me")
async def me(admin: dict = Depends(get_current_admin)):
    return admin


@api.post("/auth/logout")
async def logout(admin: dict = Depends(get_current_admin)):
    return {"status": "ok"}


# Public content
@api.get("/filmography", response_model=List[FilmOut])
async def get_filmography():
    docs = await db.films.find({}, {"_id": 0}).sort("order", 1).to_list(200)
    return docs


@api.get("/filmography/{slug}", response_model=FilmOut)
async def get_project(slug: str):
    doc = await db.films.find_one({"slug": slug}, {"_id": 0})
    if not doc:
        raise HTTPException(status_code=404, detail="Project not found")
    return doc


@api.get("/blog", response_model=List[BlogPost])
async def get_blog():
    docs = await db.blog_posts.find({}, {"_id": 0}).sort("published_at", -1).to_list(50)
    return docs


@api.get("/blog/{post_id}", response_model=BlogPost)
async def get_blog_post(post_id: str):
    doc = await db.blog_posts.find_one({"id": post_id}, {"_id": 0})
    if not doc:
        raise HTTPException(status_code=404, detail="Post not found")
    return doc


# Contact submissions
@api.post("/contact", response_model=ContactOut)
async def create_contact(payload: ContactCreate):
    doc = {
        "id": str(uuid.uuid4()),
        "name": payload.name.strip(),
        "email": payload.email.lower(),
        "subject": payload.subject.strip(),
        "message": payload.message.strip(),
        "project_type": payload.project_type,
        "company": payload.company,
        "project_stage": payload.project_stage,
        "status": "new",
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    await db.contacts.insert_one(doc)

    # Fire email notification — non-blocking (awaited but logged errors don't fail request)
    html = f"""
    <table style="width:100%;font-family:Helvetica,Arial,sans-serif;background:#050505;color:#F7F5F0;padding:24px;">
      <tr><td>
        <h2 style="font-family:Georgia,serif;font-weight:400;letter-spacing:-0.02em;">New enquiry · Street Tales Productions</h2>
        <p style="color:#A19D94;font-size:13px;text-transform:uppercase;letter-spacing:0.2em;">{doc['project_type'] or 'General'}</p>
        <p><strong>From:</strong> {doc['name']} &lt;{doc['email']}&gt;</p>
        <p><strong>Subject:</strong> {doc['subject']}</p>
        <hr style="border:none;border-top:1px solid rgba(247,245,240,0.1);margin:16px 0;"/>
        <p style="line-height:1.6;white-space:pre-wrap;">{doc['message']}</p>
        <hr style="border:none;border-top:1px solid rgba(247,245,240,0.1);margin:16px 0;"/>
        <p style="color:#A19D94;font-size:12px;">Received {doc['created_at']}</p>
      </td></tr>
    </table>
    """
    await send_email(OWNER_EMAIL, f"New enquiry — {doc['subject']}", html, reply_to=doc["email"])
    doc.pop("_id", None)
    return doc


@api.get("/admin/contacts", response_model=List[ContactOut])
async def list_contacts(admin: dict = Depends(get_current_admin)):
    docs = await db.contacts.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    return docs


@api.patch("/admin/contacts/{contact_id}", response_model=ContactOut)
async def update_contact(contact_id: str, patch: ContactPatch, admin: dict = Depends(get_current_admin)):
    if patch.status not in {"new", "read", "archived"}:
        raise HTTPException(status_code=400, detail="Invalid status")
    res = await db.contacts.find_one_and_update(
        {"id": contact_id},
        {"$set": {"status": patch.status}},
        return_document=True,
        projection={"_id": 0},
    )
    if not res:
        raise HTTPException(status_code=404, detail="Not found")
    return res


@api.delete("/admin/contacts/{contact_id}")
async def delete_contact(contact_id: str, admin: dict = Depends(get_current_admin)):
    res = await db.contacts.delete_one({"id": contact_id})
    if res.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Not found")
    return {"status": "ok"}


@api.get("/admin/stats")
async def admin_stats(admin: dict = Depends(get_current_admin)):
    pipeline = [
        {
            "$facet": {
                "total": [{"$count": "n"}],
                "new": [{"$match": {"status": "new"}}, {"$count": "n"}],
                "read": [{"$match": {"status": "read"}}, {"$count": "n"}],
                "archived": [{"$match": {"status": "archived"}}, {"$count": "n"}],
            }
        }
    ]
    result = await db.contacts.aggregate(pipeline).to_list(1)
    bucket = result[0] if result else {}

    def _n(key: str) -> int:
        arr = bucket.get(key) or []
        return arr[0].get("n", 0) if arr else 0

    return {
        "total": _n("total"),
        "new": _n("new"),
        "read": _n("read"),
        "archived": _n("archived"),
    }


# ─── Startup / Shutdown ────────────────────────────────────────────────────
@app.on_event("startup")
async def on_startup():
    await db.users.create_index("email", unique=True)
    await db.contacts.create_index("created_at")
    await db.films.create_index("order")
    await seed_admin()
    await seed_content()
    log.info("Startup complete")


@app.on_event("shutdown")
async def on_shutdown():
    client.close()


app.include_router(api)
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get("CORS_ORIGINS", "*").split(","),
    allow_methods=["*"],
    allow_headers=["*"],
)
