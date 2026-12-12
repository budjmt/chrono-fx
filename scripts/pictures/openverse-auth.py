#!/usr/bin/env python3
"""Register with the Openverse API and get access tokens (https://api.openverse.org/v1/#tag/auth).

    python3 scripts/pictures/openverse-auth.py register EMAIL   # once (or OPENVERSE_EMAIL=EMAIL ... register)
    python3 scripts/pictures/openverse-auth.py token      # prints a bearer token, renewed when expired
    python3 scripts/pictures/openverse-auth.py status     # requests this minute and today, verified or not

Credentials (client_id, client_secret) and the current token are kept in the file named by
OPENVERSE_CREDENTIALS (default ~/.config/chrono-fx/openverse.json), readable only by its owner. Nothing here is
committed: the e-mail address is given when registering (an argument, OPENVERSE_EMAIL, or typed in
at a terminal) and is sent only to Openverse.

Openverse's rules (API description and https://docs.openverse.org/terms_of_service.html): the
client secret must stay confidential and can't be retrieved again; until the link Openverse
e-mails is followed, a registered application has an anonymous user's rate limits; scraping the
catalogue is not allowed, nor using several machines to get round the limits.
"""

import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

API = "https://api.openverse.org/v1"
AGENT = "chrono-fx (research)"
PATH = os.path.expanduser(os.environ.get("OPENVERSE_CREDENTIALS", "~/.config/chrono-fx/openverse.json"))

NAME = "ChronoFX currency pictures"
DESCRIPTION = (
    "ChronoFX is a web application that converts money across currencies and time, from today "
    "back to antiquity. Each currency is illustrated with a picture of one of its coins or "
    "banknotes. For retired currencies with no picture on Wikimedia Commons, we search Openverse "
    "by currency and country name for photographs of coins and banknotes under CC0, the Public "
    "Domain Mark or a Creative Commons licence, non-commercial ones included (the application is "
    "non-commercial), from museum collections and photographers. Each picture is chosen by hand "
    "and shown with its creator, licence and source. We expect a few hundred searches in all, "
    "spread over days, and no bulk downloading or scraping."
)


def request(method, url, data=None, headers=None, form=False):
    body = None
    headers = {"User-Agent": AGENT, "Accept": "application/json", **(headers or {})}
    if data is not None:
        if form:
            body = urllib.parse.urlencode(data).encode()
            headers["Content-Type"] = "application/x-www-form-urlencoded"
        else:
            body = json.dumps(data).encode()
            headers["Content-Type"] = "application/json"
    req = urllib.request.Request(url, data=body, method=method, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return r.status, json.load(r)
    except urllib.error.HTTPError as e:
        text = e.read().decode(errors="replace")
        try:
            return e.code, json.loads(text)
        except ValueError:
            return e.code, {"detail": text[:300]}


def load():
    if not os.path.exists(PATH):
        sys.exit(f"No credentials at {PATH}: run 'register' first.")
    with open(PATH) as f:
        return json.load(f)


def save(creds):
    os.makedirs(os.path.dirname(PATH), exist_ok=True)
    fd = os.open(PATH, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
    with os.fdopen(fd, "w") as f:
        json.dump(creds, f, indent=1)
    os.chmod(PATH, 0o600)


def register():
    if os.path.exists(PATH):
        sys.exit(f"{PATH} exists already: registered before. Delete it only to register anew.")
    print(f"Registering '{NAME}' with Openverse. Description sent:\n\n{DESCRIPTION}\n")
    email = (sys.argv[2] if len(sys.argv) > 2 else os.environ.get("OPENVERSE_EMAIL", "")).strip()
    if not email:
        if not sys.stdin.isatty():
            sys.exit("Give the e-mail address: register EMAIL (or OPENVERSE_EMAIL=EMAIL). Nothing sent.")
        email = input("E-mail address for Openverse to contact (and verify): ").strip()
    if "@" not in email:
        sys.exit("No e-mail address given; nothing sent.")
    status, r = request("POST", f"{API}/auth_tokens/register/", {"name": NAME, "description": DESCRIPTION, "email": email})
    if status != 201:
        sys.exit(f"Registration failed ({status}): {r}")
    save({"name": r["name"], "client_id": r["client_id"], "client_secret": r["client_secret"]})
    print(f"Registered. Credentials saved to {PATH} (mode 600).")
    print(r.get("msg", ""))
    print("Now follow the verification link Openverse e-mails you; until then the limits are anonymous ones.")


def token():
    creds = load()
    if creds.get("access_token") and creds.get("expires_at", 0) > time.time() + 300:
        return creds["access_token"]
    status, r = request(
        "POST",
        f"{API}/auth_tokens/token/",
        {"grant_type": "client_credentials", "client_id": creds["client_id"], "client_secret": creds["client_secret"]},
        form=True,
    )
    if status != 200:
        sys.exit(f"Token request failed ({status}): {r}")
    creds["access_token"] = r["access_token"]
    creds["expires_at"] = int(time.time()) + int(r["expires_in"])
    save(creds)
    return creds["access_token"]


def main():
    cmd = sys.argv[1] if len(sys.argv) > 1 else ""
    if cmd == "register":
        register()
    elif cmd == "token":
        print(token())
    elif cmd == "status":
        status, r = request("GET", f"{API}/rate_limit/", headers={"Authorization": f"Bearer {token()}"})
        print(status, json.dumps(r))
    else:
        sys.exit(__doc__)


if __name__ == "__main__":
    main()
