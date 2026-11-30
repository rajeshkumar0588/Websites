"""Regression tests for /api/admin/stats $facet refactor + related admin flows."""
import os
import pytest
import requests
from pathlib import Path

def _load_frontend_env():
    env_path = Path("/app/frontend/.env")
    if env_path.exists():
        for line in env_path.read_text().splitlines():
            if "=" in line and not line.strip().startswith("#"):
                k, v = line.split("=", 1)
                os.environ.setdefault(k.strip(), v.strip())

_load_frontend_env()
BASE_URL = os.environ["REACT_APP_BACKEND_URL"].rstrip("/")
API = f"{BASE_URL}/api"

ADMIN_EMAIL = "admin@streettales.co"
ADMIN_PASSWORD = "StreetTales@2025"


@pytest.fixture(scope="module")
def token():
    r = requests.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD})
    assert r.status_code == 200, f"login failed: {r.status_code} {r.text}"
    data = r.json()
    tok = data.get("access_token") or data.get("token")
    assert tok, f"no token in response: {data}"
    return tok


@pytest.fixture(scope="module")
def auth_headers(token):
    return {"Authorization": f"Bearer {token}"}


def _get_stats(headers):
    r = requests.get(f"{API}/admin/stats", headers=headers)
    assert r.status_code == 200, r.text
    return r.json()


def test_health():
    r = requests.get(f"{API}/health")
    assert r.status_code == 200
    body = r.json()
    assert body.get("status") == "ok" or body.get("ok") is True or "ok" in str(body).lower()


def test_admin_stats_unauthorized():
    r = requests.get(f"{API}/admin/stats")
    assert r.status_code == 401, f"expected 401, got {r.status_code}: {r.text}"


def test_login_returns_jwt(token):
    # JWT has 3 dot-separated segments
    assert token.count(".") == 2, f"not a JWT: {token[:40]}..."


def test_admin_stats_keys_and_sum(auth_headers):
    stats = _get_stats(auth_headers)
    for k in ("total", "new", "read", "archived"):
        assert k in stats, f"missing key {k} in {stats}"
        assert isinstance(stats[k], int)
    assert stats["total"] == stats["new"] + stats["read"] + stats["archived"], stats


def test_contact_lifecycle_updates_stats(auth_headers):
    before = _get_stats(auth_headers)

    # Create a contact (public endpoint)
    payload = {
        "name": "TEST_Regression User",
        "email": "TEST_regression@example.com",
        "subject": "TEST_ regression",
        "message": "TEST_ regression check for stats refactor",
    }
    r = requests.post(f"{API}/contact", json=payload)
    assert r.status_code in (200, 201), f"create contact failed: {r.status_code} {r.text}"
    created = r.json()
    contact_id = created.get("id")
    assert contact_id, f"no id in created contact: {created}"

    try:
        after_create = _get_stats(auth_headers)
        assert after_create["total"] == before["total"] + 1
        assert after_create["new"] == before["new"] + 1
        assert after_create["read"] == before["read"]
        assert after_create["archived"] == before["archived"]

        # PATCH status -> read
        r = requests.patch(
            f"{API}/admin/contacts/{contact_id}",
            headers=auth_headers,
            json={"status": "read"},
        )
        assert r.status_code == 200, r.text
        after_patch = _get_stats(auth_headers)
        assert after_patch["total"] == after_create["total"]
        assert after_patch["new"] == after_create["new"] - 1
        assert after_patch["read"] == after_create["read"] + 1

        # DELETE
        r = requests.delete(f"{API}/admin/contacts/{contact_id}", headers=auth_headers)
        assert r.status_code in (200, 204), r.text
        contact_id = None  # so cleanup skips
        after_delete = _get_stats(auth_headers)
        assert after_delete["total"] == before["total"]
        assert after_delete["new"] == before["new"]
        assert after_delete["read"] == before["read"]
        assert after_delete["archived"] == before["archived"]
    finally:
        if contact_id:
            requests.delete(f"{API}/admin/contacts/{contact_id}", headers=auth_headers)


def test_filmography_seeded_12():
    r = requests.get(f"{API}/filmography")
    assert r.status_code == 200, r.text
    data = r.json()
    items = data if isinstance(data, list) else data.get("items") or data.get("films") or []
    assert len(items) == 12, f"expected 12 films, got {len(items)}: keys={list(data) if isinstance(data, dict) else 'list'}"
