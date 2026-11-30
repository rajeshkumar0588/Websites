import os
import re
from pathlib import Path

import pytest
import requests
from dotenv import dotenv_values

frontend_env = dotenv_values("/app/frontend/.env")
base_url = os.environ.get("REACT_APP_BACKEND_URL") or frontend_env.get("REACT_APP_BACKEND_URL")
if not base_url:
    raise RuntimeError("REACT_APP_BACKEND_URL missing")
BASE_URL = base_url.rstrip("/")

REQUIRED_FILM_KEYS = {"id", "slug", "title", "year", "role", "category", "poster", "youtube_id", "trailer_url", "description"}


@pytest.fixture(scope="session")
def api_client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


@pytest.fixture(scope="session")
def test_credentials():
    p = Path("/app/memory/test_credentials.md")
    if not p.exists():
        pytest.skip("missing test_credentials.md")
    c = p.read_text(encoding="utf-8")
    e = re.search(r'(?im)^\s*(?:[-*]\s*)?\**email\**\s*:\s*\**\s*`?([^`\s*]+)', c)
    pw = re.search(r'(?im)^\s*(?:[-*]\s*)?\**password\**\s*:\s*\**\s*`?([^`\s*]+)', c)
    if not e or not pw:
        pytest.skip("no creds found")
    return {"email": e.group(1), "password": pw.group(1)}


@pytest.fixture(scope="session")
def auth_token(api_client, test_credentials):
    r = api_client.post(f"{BASE_URL}/api/auth/login", json=test_credentials)
    if r.status_code != 200:
        pytest.fail(f"login failed {r.status_code}: {r.text[:300]}")
    body = r.json()
    token = body.get("access_token")
    assert token and isinstance(token, str)
    assert body["user"]["email"] == test_credentials["email"]
    assert body["user"]["role"] == "admin"
    return token


@pytest.fixture(scope="session")
def created_contact(api_client):
    payload = {
        "name": "TEST_QA Reviewer",
        "email": "qa@qa-streettales.com",
        "subject": "TEST_ new fields enquiry",
        "message": "TEST_ verifying company + project_stage round trip.",
        "project_type": "Post-Production",
        "project_stage": "Development",
        "company": "TEST_ Street QA Labs",
    }
    r = api_client.post(f"{BASE_URL}/api/contact", json=payload)
    assert r.status_code == 200, r.text[:300]
    return payload, r.json()


# ── Health ────────────────────────────────────────────────────────────────
class TestHealth:
    def test_health(self, api_client):
        r = api_client.get(f"{BASE_URL}/api/health")
        assert r.status_code == 200
        assert r.json()["status"] == "ok"


# ── Filmography (slug + description) ──────────────────────────────────────
class TestFilmography:
    def test_list_returns_12_with_all_fields(self, api_client):
        r = api_client.get(f"{BASE_URL}/api/filmography")
        assert r.status_code == 200
        films = r.json()
        assert len(films) == 12, f"expected 12 got {len(films)}"
        for f in films:
            missing = REQUIRED_FILM_KEYS - set(f.keys())
            assert not missing, f"{f.get('title')} missing {missing}"
            assert f["slug"] and isinstance(f["slug"], str)
            assert f["description"], f"{f['title']} has empty description"
            assert f["poster"].startswith("https://img.youtube.com/vi/")
            assert f["trailer_url"].endswith(f["youtube_id"])
            assert isinstance(f["year"], int)
        slugs = [f["slug"] for f in films]
        assert len(set(slugs)) == 12, "duplicate slugs"

    def test_get_boong_by_slug(self, api_client):
        r = api_client.get(f"{BASE_URL}/api/filmography/boong")
        assert r.status_code == 200
        d = r.json()
        assert d["title"] == "Boong"
        assert d["slug"] == "boong"
        assert d["description"]
        assert d["category"] == "Film"

    def test_get_unknown_slug_404(self, api_client):
        r = api_client.get(f"{BASE_URL}/api/filmography/does-not-exist")
        assert r.status_code == 404
        assert "detail" in r.json()

    def test_every_slug_resolves(self, api_client):
        films = api_client.get(f"{BASE_URL}/api/filmography").json()
        for f in films:
            r = api_client.get(f"{BASE_URL}/api/filmography/{f['slug']}")
            assert r.status_code == 200, f"slug {f['slug']} -> {r.status_code}"
            assert r.json()["id"] == f["id"]


# ── Blog ──────────────────────────────────────────────────────────────────
class TestBlog:
    def test_blog_list_and_detail(self, api_client):
        r = api_client.get(f"{BASE_URL}/api/blog")
        assert r.status_code == 200
        posts = r.json()
        assert len(posts) >= 3
        pid = posts[0]["id"]
        d = api_client.get(f"{BASE_URL}/api/blog/{pid}")
        assert d.status_code == 200
        assert d.json()["title"] == posts[0]["title"]

    def test_blog_404(self, api_client):
        assert api_client.get(f"{BASE_URL}/api/blog/nope-123").status_code == 404


# ── Contact ───────────────────────────────────────────────────────────────
class TestContact:
    def test_create_with_new_fields(self, created_contact):
        payload, data = created_contact
        assert data["id"]
        assert data["company"] == payload["company"]
        assert data["project_stage"] == payload["project_stage"]
        assert data["project_type"] == payload["project_type"]
        assert data["status"] == "new"
        assert data["email"] == payload["email"]
        assert "_id" not in data

    def test_create_without_optional_fields(self, api_client):
        r = api_client.post(f"{BASE_URL}/api/contact", json={
            "name": "TEST_Minimal", "email": "qa2@qa-streettales.com",
            "subject": "TEST_min", "message": "TEST_ minimal body",
        })
        assert r.status_code == 200, r.text[:300]
        d = r.json()
        assert d["company"] is None and d["project_stage"] is None
        assert d["id"]

    def test_validation_errors(self, api_client):
        bad = api_client.post(f"{BASE_URL}/api/contact", json={
            "name": "", "email": "not-an-email", "subject": "", "message": ""})
        assert bad.status_code == 422


# ── Admin ─────────────────────────────────────────────────────────────────
class TestAdmin:
    def test_login_invalid(self, api_client):
        r = api_client.post(f"{BASE_URL}/api/auth/login",
                            json={"email": "admin@streettales.co", "password": "wrong"})
        assert r.status_code == 401

    def test_unauthenticated_admin_blocked(self, api_client):
        assert api_client.get(f"{BASE_URL}/api/admin/contacts").status_code == 401
        assert api_client.get(f"{BASE_URL}/api/admin/stats").status_code == 401

    def test_me(self, api_client, auth_token):
        r = api_client.get(f"{BASE_URL}/api/auth/me", headers={"Authorization": f"Bearer {auth_token}"})
        assert r.status_code == 200
        assert r.json()["role"] == "admin"
        assert "password_hash" not in r.json()

    def test_contacts_include_created(self, api_client, auth_token, created_contact):
        payload, created = created_contact
        r = api_client.get(f"{BASE_URL}/api/admin/contacts", headers={"Authorization": f"Bearer {auth_token}"})
        assert r.status_code == 200
        rows = r.json()
        match = [c for c in rows if c["id"] == created["id"]]
        assert match, "created contact not persisted in admin list"
        assert match[0]["company"] == payload["company"]
        assert match[0]["project_stage"] == payload["project_stage"]

    def test_stats_consistency(self, api_client, auth_token):
        r = api_client.get(f"{BASE_URL}/api/admin/stats", headers={"Authorization": f"Bearer {auth_token}"})
        assert r.status_code == 200
        s = r.json()
        for k in ("total", "new", "read", "archived"):
            assert k in s and isinstance(s[k], int)
        assert s["total"] == s["new"] + s["read"] + s["archived"]

    def test_patch_and_delete_contact(self, api_client, auth_token):
        h = {"Authorization": f"Bearer {auth_token}"}
        c = api_client.post(f"{BASE_URL}/api/contact", json={
            "name": "TEST_Patch", "email": "qa3@qa-streettales.com",
            "subject": "TEST_patch", "message": "TEST_ patch body"}).json()
        p = api_client.patch(f"{BASE_URL}/api/admin/contacts/{c['id']}", json={"status": "read"}, headers=h)
        assert p.status_code == 200 and p.json()["status"] == "read"
        bad = api_client.patch(f"{BASE_URL}/api/admin/contacts/{c['id']}", json={"status": "bogus"}, headers=h)
        assert bad.status_code == 400
        d = api_client.delete(f"{BASE_URL}/api/admin/contacts/{c['id']}", headers=h)
        assert d.status_code == 200
        assert api_client.delete(f"{BASE_URL}/api/admin/contacts/{c['id']}", headers=h).status_code == 404


# ── Cleanup ───────────────────────────────────────────────────────────────
@pytest.fixture(scope="session", autouse=True)
def cleanup(api_client, test_credentials):
    yield
    r = api_client.post(f"{BASE_URL}/api/auth/login", json=test_credentials)
    if r.status_code != 200:
        return
    h = {"Authorization": f"Bearer {r.json()['access_token']}"}
    rows = api_client.get(f"{BASE_URL}/api/admin/contacts", headers=h).json()
    for c in rows:
        if str(c.get("name", "")).startswith("TEST_") or str(c.get("subject", "")).startswith("TEST_"):
            api_client.delete(f"{BASE_URL}/api/admin/contacts/{c['id']}", headers=h)
