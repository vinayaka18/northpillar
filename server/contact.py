#!/usr/bin/env python3
"""
Contact form mailer for thenorthpillar.com.

A small HTTP service that nginx forwards POST /api/contact to. It checks the
form, then emails it through Google Workspace SMTP to CONTACT_TO, with the
visitor's address as Reply-To so a reply in Gmail goes straight to them.

Standard library only, so it needs nothing installed. Settings come from the
environment (systemd loads them from /etc/thenorthpillar/mail.env):

    SMTP_USER   Google Workspace mailbox that sends, e.g. hello@thenorthpillar.com
    SMTP_PASS   an app password for that mailbox (never commit this)
    CONTACT_TO  where messages go (default: SMTP_USER)
    SMTP_HOST   default smtp.gmail.com
    SMTP_PORT   default 587 (STARTTLS)
    PORT        port to listen on, on 127.0.0.1 only (default 8787)
"""

import json
import os
import re
import smtplib
import ssl
import sys
import threading
import time
from email.message import EmailMessage
from email.utils import formataddr, formatdate, make_msgid
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs

SMTP_HOST = os.environ.get("SMTP_HOST", "smtp.gmail.com")
SMTP_PORT = int(os.environ.get("SMTP_PORT", "587"))
SMTP_USER = os.environ.get("SMTP_USER", "")
SMTP_PASS = os.environ.get("SMTP_PASS", "").replace(" ", "")
CONTACT_TO = os.environ.get("CONTACT_TO", SMTP_USER)
PORT = int(os.environ.get("PORT", "8787"))

MAX_BODY = 32 * 1024          # bytes accepted per request
LIMITS = {"name": 120, "email": 200, "company": 160, "services": 200, "message": 5000}
RATE_WINDOW = 10 * 60         # seconds
RATE_MAX = 5                  # messages per visitor per window
EMAIL_RE = re.compile(r"^[^@\s<>\"']+@[^@\s<>\"']+\.[^@\s<>\"']{2,}$")

_hits: dict[str, list[float]] = {}
_lock = threading.Lock()


def log(*parts: object) -> None:
    print(time.strftime("%Y-%m-%d %H:%M:%S"), *parts, file=sys.stderr, flush=True)


def rate_limited(ip: str) -> bool:
    now = time.time()
    with _lock:
        recent = [t for t in _hits.get(ip, []) if now - t < RATE_WINDOW]
        limited = len(recent) >= RATE_MAX
        if not limited:
            recent.append(now)
        _hits[ip] = recent
        # Forget visitors that have gone quiet, so memory stays small
        if len(_hits) > 5000:
            for k in [k for k, v in _hits.items() if not v or now - v[-1] > RATE_WINDOW]:
                _hits.pop(k, None)
    return limited


def clean(value: str, limit: int, multiline: bool = False) -> str:
    value = value.replace("\r\n", "\n").replace("\r", "\n").strip()
    if not multiline:
        value = " ".join(value.split())  # no line breaks in one-line fields (stops header tricks)
    return value[:limit]


def send_mail(form: dict[str, str], ip: str) -> None:
    msg = EmailMessage()
    msg["Subject"] = f"New enquiry from {form['name']}" + (f" ({form['company']})" if form["company"] else "")
    msg["From"] = formataddr(("The North Pillar website", SMTP_USER))
    msg["To"] = CONTACT_TO
    msg["Reply-To"] = formataddr((form["name"], form["email"]))
    msg["Date"] = formatdate(localtime=True)
    msg["Message-ID"] = make_msgid(domain=SMTP_USER.split("@")[-1] or None)
    msg.set_content(
        "New message from the contact form on thenorthpillar.com\n"
        "Reply to this email to answer them directly.\n\n"
        f"Name:     {form['name']}\n"
        f"Email:    {form['email']}\n"
        f"Company:  {form['company'] or '-'}\n"
        f"Needs:    {form['services'] or '-'}\n\n"
        f"Message:\n{form['message']}\n\n"
        f"--\nSent {time.strftime('%d %b %Y, %H:%M %Z')} from {ip}\n"
    )
    context = ssl.create_default_context()
    with smtplib.SMTP(SMTP_HOST, SMTP_PORT, timeout=20) as smtp:
        smtp.starttls(context=context)
        smtp.login(SMTP_USER, SMTP_PASS)
        smtp.send_message(msg)


class Handler(BaseHTTPRequestHandler):
    server_version = "contact"
    sys_version = ""

    def log_message(self, fmt: str, *args: object) -> None:  # quieter default log
        pass

    def reply(self, status: int, payload: dict) -> None:
        body = json.dumps(payload).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self) -> None:
        if self.path.rstrip("/") == "/api/contact/health":
            self.reply(200, {"ok": True, "configured": bool(SMTP_USER and SMTP_PASS)})
        else:
            self.reply(404, {"ok": False})

    def do_POST(self) -> None:
        if self.path.rstrip("/") != "/api/contact":
            return self.reply(404, {"ok": False})

        ip = (self.headers.get("CF-Connecting-IP") or self.headers.get("X-Real-IP") or self.client_address[0]).strip()

        length = int(self.headers.get("Content-Length") or 0)
        if length <= 0 or length > MAX_BODY:
            return self.reply(413, {"ok": False, "error": "Message too large."})
        raw = self.rfile.read(length).decode("utf-8", "replace")

        ctype = (self.headers.get("Content-Type") or "").split(";")[0].strip()
        try:
            if ctype == "application/json":
                data = {k: str(v) for k, v in json.loads(raw).items()}
            else:
                data = {k: ", ".join(v) for k, v in parse_qs(raw).items()}
        except (ValueError, AttributeError):
            return self.reply(400, {"ok": False, "error": "Could not read the form."})

        # Honeypot: people never see this field, bots fill it in. Pretend it worked.
        if data.get("bot-field", "").strip():
            log("honeypot", ip)
            return self.reply(200, {"ok": True})

        form = {
            "name": clean(data.get("name", ""), LIMITS["name"]),
            "email": clean(data.get("email", ""), LIMITS["email"]),
            "company": clean(data.get("company", ""), LIMITS["company"]),
            "services": clean(data.get("services", ""), LIMITS["services"]),
            "message": clean(data.get("message", ""), LIMITS["message"], multiline=True),
        }
        if not form["name"] or not form["message"]:
            return self.reply(400, {"ok": False, "error": "Please add your name and a message."})
        if not EMAIL_RE.match(form["email"]):
            return self.reply(400, {"ok": False, "error": "Please check your email address."})

        if rate_limited(ip):
            log("rate limited", ip)
            return self.reply(429, {"ok": False, "error": "Too many messages. Please try again later."})

        if not (SMTP_USER and SMTP_PASS):
            log("not configured: SMTP_USER/SMTP_PASS missing")
            return self.reply(503, {"ok": False, "error": "The form is not set up yet."})

        try:
            send_mail(form, ip)
        except Exception as exc:  # noqa: BLE001 - report any mail failure the same way
            log("send failed", type(exc).__name__, exc)
            return self.reply(502, {"ok": False, "error": "That did not send."})

        log("sent", ip, form["email"])
        self.reply(200, {"ok": True})


if __name__ == "__main__":
    log(f"contact form listening on 127.0.0.1:{PORT}, sending to {CONTACT_TO or '(not set)'}")
    ThreadingHTTPServer(("127.0.0.1", PORT), Handler).serve_forever()
