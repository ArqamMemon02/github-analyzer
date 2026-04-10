# GitHub Analyzer

A full-stack web app that analyzes GitHub profiles and visualizes repository data. Enter any GitHub username and get an instant breakdown of their repos, languages, commit history, and activity stats.

Built with Flask, React, PostgreSQL, and Docker.

---

## Features

- Profile overview with avatar, bio, followers, and public repo count
- Language breakdown pie chart across all repositories
- Top repositories ranked by stars
- Per-repo commit history with author and message
- Recent search history stored in PostgreSQL
- Fully containerized with Docker

## Tech Stack

- **Backend** — Python, Flask, psycopg2
- **Frontend** — React, Recharts, Axios
- **Database** — PostgreSQL
- **Infrastructure** — Docker, Docker Compose

---

## Running Locally

**Prerequisites:** Docker and Docker Compose installed.

**1. Clone the repo:**

```bash
git clone https://github.com/YOUR_USERNAME/github-analyzer.git
cd github-analyzer
```

**2. (Optional) Add a GitHub token to avoid API rate limits:**

Edit `backend/.env` and add your token:
GITHUB_TOKEN=your_token_here

**3. Start everything:**

```bash
docker-compose up --build
```

**4. Open the app:**
http://localhost:3002

## Project Structure
github-analyzer/
├── backend/
│   ├── app.py            # Flask API
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   └── App.js        # React dashboard
│   └── Dockerfile
├── docker-compose.yml
└── README.md

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/analyze/:username` | Fetch and analyze a GitHub user |
| GET | `/api/history` | Return recent search history |
| GET | `/api/health` | Health check |

---

## Related Projects

- [PyNetScan](https://github.com/YOUR_USERNAME/network-scanner) — network scanner with CVE lookup
- [PyPassAudit](https://github.com/YOUR_USERNAME/Password-Auditing-Tool) — password auditing tool
- [PyWebScanner](https://github.com/YOUR_USERNAME/PyWebScanner) — web vulnerability scanner
