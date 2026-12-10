# Betrieb und Deployment – Paulina-Website

Diese Dokumentation beschreibt Aufbau, Deployment, Betrieb und Troubleshooting der Anwendung (Frontend + Backend-Mailservice) auf dem Server.

## Überblick
- Frontend: Vite + React + TypeScript, statisch gebaut und per Prerendering (Puppeteer) als HTML-Dateien ausgeliefert.
- Backend: Node/Express-Mailservice (Nodemailer über Gmail SMTP mit App-Passwort), als `systemd`-Dienst betrieben.
- Webserver: Nginx dient statischen Dateien aus und proxt `/api` auf den Backend-Dienst.

## Projektstruktur (Auszug)
- `src/`, `public/`: Frontend-Quellcode (Vite/React)
- `backend/`: MailService (Express/Nodemailer)
- `scripts/deploy.sh`: Idempotentes Deploy-Skript (Server)
- `dist/`: Build-Output (wird auf den Webroot synchronisiert)

## Voraussetzungen (Server)
- Ubuntu/Debian-Server (Hetzner kompatibel)
- Node.js 20 (wird bei Bedarf vom Skript installiert)
- Nginx installiert und konfigurierbar
- Git-Zugriff auf das Repo via SSH

## Erstdeployment (Server)
1) Skript-Variablen (optional per ENV) – Defaults:
- `REPO_URL=git@github.com:TimothieMT/Paulina-Website.git`
- `BRANCH=main`
- `APP_DIR=/opt/paulina-website`
- `WEB_ROOT=/var/www/Paulina-Website`
- `BACKEND_PORT=5173`

2) Repository clonen/aktualisieren, Dependencies installieren, Build & Prerender, Sync nach WEB_ROOT, Backend-Service anlegen/restarten, Nginx reload:
```sh
sudo bash /opt/paulina-website/scripts/deploy.sh
```
Hinweis: Beim ersten Lauf wird das Repo ggf. nach `/opt/paulina-website` geklont.

## ENV/Secrets (Backend)
- Der Backend-Mailservice benötigt:
  - `GMAIL_USER` – Gmail-Adresse
  - `GMAIL_APP_PASSWORD` – Gmail App-Passwort (16 Zeichen, ohne Leerzeichen!)
  - `PORT` – Standard `5173`

Option A: Systemweite Env-Datei (empfohlen)
```sh
sudo tee /etc/paulina-backend.env >/dev/null <<'EOF'
GMAIL_USER="your@gmail.com"
GMAIL_APP_PASSWORD="xxxxxxxxxxxxxxxx"
PORT=5173
EOF
sudo chmod 600 /etc/paulina-backend.env
```

Option B: Projektlokale `.env` im Backend-Verzeichnis
```sh
scp backend/.env root@<server>:/opt/paulina-website/backend/.env
ssh root@<server> 'chmod 600 /opt/paulina-website/backend/.env'
```
Das Deploy-Skript berücksichtigt beide Varianten: `/etc/paulina-backend.env` und `/opt/paulina-website/backend/.env`.

## Systemd-Service (Backend)
- Dienstname: `paulina-backend`
- Wichtige Befehle:
```sh
sudo systemctl daemon-reload
sudo systemctl enable paulina-backend
sudo systemctl restart paulina-backend
sudo systemctl status --no-pager paulina-backend
sudo journalctl -u paulina-backend -n 100 --no-pager
```
- Erwartete Logs beim Start:
  - `Backend läuft auf Port 5173`
  - `[startup] SMTP Verbindung erfolgreich verifiziert`

## Nginx (Beispielkonfiguration)
- Non-www auf www redirect:
```
server {
  listen 80;
  listen 443 ssl http2;
  server_name therapie-tolk.de;
  return 301 https://www.therapie-tolk.de$request_uri;
}
```
- Hauptserver (statisch + API-Proxy):
```
server {
  listen 80;
  listen 443 ssl http2;
  server_name www.therapie-tolk.de;

  root /var/www/Paulina-Website;
  index index.html;

  location /api/ {
    proxy_pass http://127.0.0.1:5173;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }

  location / {
    try_files $uri $uri.html /index.html;
  }

  # Caching für optimierte Bilder und versionierte Assets
  # Ziel: Lange Cachezeit für statische, versionierte Dateien
  # Hinweis: Wenn Dateien ohne Hash ausgeliefert werden, nutze moderatere max-age Werte.
  location /optimized/ {
    add_header Cache-Control "public, max-age=2592000"; # 30 Tage
  }
  location /assets/ {
    add_header Cache-Control "public, max-age=31536000, immutable"; # 1 Jahr, für gehashte Assets
  }
  # HTML selbst nicht cachen, damit Releases sofort sichtbar sind
  location = /index.html {
    add_header Cache-Control "no-cache";
  }
}
```
- Reload nach Änderungen:
```sh
sudo nginx -t && sudo systemctl reload nginx
```

## Build & Prerender (lokal)
```sh
npm install
npm run build  # führt: vite build && node scripts/prerender.js
```
Ergebnis: Statische HTML-Dateien (eine pro Route) in `dist/`.

## Deploy-Skript: Verhalten & Variablen
- Installiert Systemtools/Node (falls nötig), installiert npm-Dependencies mit lokaler Cache-Nutzung, baut, prerendert, synchronisiert `dist/` → `WEB_ROOT`, erstellt/aktualisiert den `systemd`-Dienst.
- Nutzt einen lokalen npm-Cache unter `APP_DIR/.npm-cache` (Konflikte mit Git werden vermieden; in `.gitignore` ignoriert).
- Git-Update ist robust gegen lokale Artefakte: `reset --hard origin/BRANCH` + `clean` (schont `backend/.env`).
- Relevante ENV-Variablen:
  - `REPO_URL`, `BRANCH`
  - `APP_DIR`, `WEB_ROOT`
  - `BACKEND_PORT`, `BACKEND_SERVICE_NAME`
  - `RELOAD_NGINX=true|false`
  - `FORCE_DEPLOY=true|false`

## Health-Checks & Tests
- Health (Server lokal und via Domain):
```sh
curl -s http://127.0.0.1:5173/api/health
curl -s https://www.therapie-tolk.de/api/health
```
- Test-Mail via API:
```sh
curl -sS -X POST https://www.therapie-tolk.de/api/contact \
  -H 'Content-Type: application/json' \
  -d '{"name":"API Test","email":"me@example.com","message":"Hallo vom Test"}'
```

## Troubleshooting
- Fehlende SMTP-Credentials:
  - Log: `[startup] Fehlende ENV Variablen: GMAIL_USER, GMAIL_APP_PASSWORD` oder `Missing credentials for "PLAIN"`
  - Fix: ENV-Datei setzen, App-Passwort ohne Leerzeichen eintragen, Dienst neu starten.
- Gmail App-Passwort falsch formatiert:
  - App-Passwort muss 16 Zeichen ohne Leerzeichen sein.
- Nginx leitet um (301):
  - `therapie-tolk.de` → `www.therapie-tolk.de` ist erwartet. Health am besten direkt über `www` prüfen.
- Puppeteer/Prerender-Probleme als root:
  - Flags `--no-sandbox --disable-setuid-sandbox` sind gesetzt. Fehlende Bibliotheken unter Ubuntu 24.04 werden inkl. `t64`-Paketen installiert.
- `npm ci` Lockfile-Mismatch:
  - Fallback auf `npm install --no-audit --no-fund --no-package-lock` ist implementiert.
- Git Pull bricht wegen Cache/Lockfiles ab:
  - Deploy-Skript führt `reset --hard origin/BRANCH` und `clean` (mit Ausnahme `backend/.env`) aus.
- Logs ansehen:
```sh
sudo journalctl -u paulina-backend -n 200 --no-pager
```

## Sicherheit & Best Practices
- Secrets nie ins Repo committen – nutze `/etc/paulina-backend.env` oder serverseitige `.env` (600 Rechte).
- Backend nur lokal binden (Nginx proxt): Standard ist `127.0.0.1:5173` via Proxy.
- Optionales Mail-Debug nur temporär aktivieren: `DEBUG_EMAIL=true` in `.env` → nach Analyse wieder entfernen.

## Update-Workflow (Deployment)
1) Änderungen committen und pushen (`main`).
2) Auf dem Server deployen:
```sh
sudo bash /opt/paulina-website/scripts/deploy.sh
```
3) Health prüfen und optional Test-Mail senden.

## Weiterleitungen alter Adressen
Die App leitet `/startseite` und `/pricing` im Browser um. Zusätzlich gibt es seit dem 10.12.2026 echte 301-Weiterleitungen im Nginx, im `server`-Block für `www.therapie-tolk.de` in `/etc/nginx/sites-available/therapie-tolk`:
```
location = /startseite { return 301 https://www.therapie-tolk.de/; }
location = /pricing    { return 301 https://www.therapie-tolk.de/preise; }
```
Die Fassung davor liegt als `/etc/nginx/sites-available/therapie-tolk.bak-2026-12-10` auf dem Server. Nach Änderungen immer `sudo nginx -t && sudo systemctl reload nginx`.

Hinweis: Die Konfiguration auf dem Server weicht von der Beispielkonfiguration oben ab. Unbekannte Adressen beantwortet Nginx dort selbst mit 404 (`try_files $uri $uri.html $uri/ =404`), die 404-Seite der App erscheint also nur bei Navigation innerhalb der Seite.

## Kontaktformular: Feld „Anliegen"
Das Formular sendet seit Dezember 2026 zusätzlich das optionale Feld `topic`. Damit es in der E-Mail erscheint, muss nach dem Deploy der Backend-Dienst neu gestartet werden (`sudo systemctl restart paulina-backend`). Ohne Neustart funktioniert das Formular weiter, das Anliegen fehlt dann nur in der Mail.
