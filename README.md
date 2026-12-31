# InterviewLoop

**Live Deployment:** [https://interviewloop-production-d3c32418.up.railway.app/](https://interviewloop-production-d3c32418.up.railway.app/) *(hosted on Railway)*

**InterviewLoop** turns any job description into a role-specific practice interview — complete with a live **Voqalize** voice & talking-avatar interviewer (**Emily**), structured transcript coaching, checklists, example answers, and optional **NVIDIA NIM / OpenAI-compatible cloud AI** or local **Ollama** feedback.

Built with a tactile **Director's Desk** interface: deep matte crimson-burgundy and oxblood pebbled leather surfaces, an Espresso-Black Bridle Practice Room, antique-brass binder clips, embossed saddle-stitching, curled handwritten sticky notes for detected skills, and an animated brass audio waveform.

---

## Features

- **Role-specific interview plans** — Paste any job title and description to automatically extract skills and responsibilities into a structured interview agenda (`Introduction` → `Project discussion` → `Technical discussion`, progressing from Foundation to Applied to Advanced).
- **Live voice & avatar interview (Voqalize)** — Practice spoken answers over WebRTC/Pipecat with **Emily**, a real-time Voqalize voice and video avatar agent. Natural pauses are respected until you click **Finish answer** (or say *"finish answer"* / *"I'm done"*).
- **Zero-cost text practice mode** — Works completely offline without Voqalize credentials or API keys using deterministic local skill extraction, transcript concept checks, filler-word counts, checklists, and example answers.
- **Optional local AI coaching (Ollama)** — Connect `qwen3:4b-instruct` locally for an extra actionable coaching tip, verbatim evidence quote, and custom follow-up question.
- **Session review & export** — Compare initial answers against retries side by side and export attempts as JSON (`interviewloop-review.json`).
- **Director's Desk UI** — Full-grain matte crimson-burgundy, oxblood suede, and Espresso-Black Bridle leather textures, antique-brass binder clips, handwritten masking-taped sticky notes (`Kalam`), refined editorial serif typography (`Cormorant Garamond`), and clean UI typography (`Plus Jakarta Sans`).
- **Security-first server** — Voqalize secret keys stay strictly on the server. Enforces HTTPS `PUBLIC_ORIGIN`, `Host`/`Origin` validation, rate limiting, and explicit static file allowlisting.

---

## Architecture

```mermaid
flowchart LR
    Browser["Browser UI (public/)<br/>Director's Desk + Pipecat/WebRTC"] -->|HTTP JSON| Node["Node.js Server (server.mjs)<br/>Profiles · Plans · Coaching · Rate Limits"]
    Browser <-->|Live Audio & Avatar| Voqalize["Voqalize Cloud<br/>(Emily Voice & Avatar)"]
    Voqalize <-->|Outbound Cortex SDK| Brain["Python Voice Brain (voice_brain.py)"]
    Brain -->|Loopback API| Node
    Node -.->|Optional| Ollama["Local Ollama<br/>(qwen3:4b-instruct)"]
```

---

## Quick Start (Text Mode — ~2 minutes, no API keys)

Requires **Node.js 20+**. The browser voice bundle (`public/voice-bundle.js`) is already prebuilt.

```bash
git clone https://github.com/kumarshivesh465-hue/InterviewLoop.git
cd InterviewLoop
npm install
npm start
```

Open **http://127.0.0.1:8787** in your browser.

No `.env`, Python setup, or API keys are required for text practice. Enter a role and job description, save the profile, and start practicing immediately.

---

## Full Voice Setup (Voqalize / Emily)

Requires **Node.js 20+**, **Python 3.12+**, and a **Voqalize** account/agent.

### 1. Install dependencies

**Windows (PowerShell):**
```powershell
npm install
Copy-Item .env.example .env
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install voqalize-agent-sdk==0.18.0
```

**macOS / Linux:**
```bash
npm install
cp .env.example .env
python3.12 -m venv .venv
./.venv/bin/python -m pip install voqalize-agent-sdk==0.18.0
```

### 2. Configure `.env`

Fill in your Voqalize credentials in `.env` (keep this file private — it is gitignored):

```env
VOQALIZE_AGENT_ID=your_agent_id
VOQALIZE_SECRET_KEY=your_secret_key
VOQALIZE_CORTEX_URL=your_cortex_url
VOQALIZE_AVATAR=emily
VOQALIZE_VOICE=aurivox-1/emily
```

### 3. Run both services

- **Windows:** Double-click or run `start-interviewloop.cmd` and `start-voice-brain.cmd` in separate terminals.
- **macOS / Linux:**
  ```bash
  # Terminal 1
  npm start

  # Terminal 2
  ./.venv/bin/python -u voice_brain.py
  ```

Open **http://127.0.0.1:8787**, click **Start voice interview** (or **Voice session**), confirm microphone consent, speak your answer, and click **Finish answer** (or say *"finish answer"*) when ready to proceed.

> **Note:** Voice sessions consume Voqalize credits. Recording is disabled in the session request. Do not connect two voice brains to the same Voqalize agent simultaneously.

---

## Optional Local AI Coaching (Ollama)

To enable extra LLM-generated feedback tips and follow-up questions locally:

1. Install [Ollama](https://ollama.com/) and pull the model:
   ```bash
   ollama pull qwen3:4b-instruct
   ```
2. Ensure Ollama is running (`http://127.0.0.1:11434` by default).
3. In InterviewLoop, click **Practice mode** (top right) or **Local workspace** (bottom left) and toggle **Local language model** on.

Without Ollama, InterviewLoop runs entirely on fast, deterministic local rules (`job-profile.mjs`, `core.mjs`, `coaching-guides.mjs`) with zero external model calls.

---

## Run with Docker

The [Dockerfile](Dockerfile) runs **both** the Node.js server and the Python Voqalize brain together inside one container via `container-start.py`.

### Local Docker preview

```powershell
docker build -t interviewloop:local .
docker run -d --name interviewloop-local `
  -p 127.0.0.1:8790:8787 `
  --env-file .env `
  -e LOCAL_DOCKER_PREVIEW=1 `
  -e BIND_HOST=0.0.0.0 `
  -e PORT=8787 `
  -e JOB_PROFILE_FILE=/data/job-profiles.json `
  -v interviewloop-local-data:/data `
  interviewloop:local
```

Open **http://127.0.0.1:8790**.

### Public HTTPS Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for the full Docker Compose + Caddy HTTPS deployment guide (`compose.yaml`, `Caddyfile`, `.env.deploy.example`), domain/TLS requirements, rate limiting, and verification steps.

---

## Environment Variables

| Variable | Required | Default | Description |
| :--- | :--- | :--- | :--- |
| `PORT` | No | `8787` | HTTP server port |
| `BIND_HOST` | No | `127.0.0.1` | Bind address (`0.0.0.0` in Docker) |
| `PUBLIC_ORIGIN` | Public only | *(unset)* | Exact public HTTPS origin (no trailing slash), required for public hosting |
| `TRUST_PROXY` | Behind proxy | *(unset)* | Set to `1` behind Caddy/reverse proxy for accurate IP rate limiting |
| `LOCAL_DOCKER_PREVIEW` | Local Docker | *(unset)* | Set to `1` only for loopback-published local Docker previews |
| `JOB_PROFILE_FILE` | No | `./job-profiles.json` | Path for persisted job profiles (up to 50 recent entries) |
| `VOQALIZE_AGENT_ID` | Voice | *(empty)* | Voqalize agent ID |
| `VOQALIZE_SECRET_KEY` | Voice | *(empty)* | Voqalize secret key (kept server-side only) |
| `VOQALIZE_CORTEX_URL` | Voice | *(empty)* | Voqalize Cortex endpoint URL |
| `VOQALIZE_AVATAR` | No | `emily` | Voqalize avatar character name |
| `VOQALIZE_VOICE` | No | `aurivox-1/emily` | Voqalize voice identifier |
| `VOICE_HOURLY_PER_IP` | Public only | `3` | Voice session starts allowed per IP per hour |
| `VOICE_DAILY_LIMIT` | Public only | `20` | Global voice session starts allowed per 24 hours |
| `OLLAMA_URL` | No | `http://127.0.0.1:11434` | Local Ollama server URL |
| `OLLAMA_MODEL` | No | `qwen3:4b-instruct` | Local Ollama model name |
| `NVIDIA_API_KEY` *(or `LLM_API_KEY`)* | No | *(empty)* | Optional cloud OpenAI-compatible API key (auto-enables cloud AI coaching in deployed environments) |
| `LLM_BASE_URL` | No | `https://integrate.api.nvidia.com/v1` | OpenAI-compatible API base URL |
| `LLM_MODEL` | No | `nvidia/nemotron-3.5-lightning-30b-a3b` | Cloud model ID for coaching tips & follow-ups |

---

## Testing & Development

Run the automated test suite:

```bash
npm test
```

Rebuild the browser voice bundle after editing `voice-client.js`, `voice-params.mjs`, or `voice-failure.mjs`:

```bash
npm run build:voice
```

---

## Project Structure

| File / Folder | Purpose |
| :--- | :--- |
| `server.mjs` | Node.js HTTP server, API routes, origin/rate-limit checks, static allowlist |
| `job-profile.mjs` | Rule-based skill catalog (39 skill areas) & responsibility phrase extraction |
| `core.mjs` | Interview plan builder, curated question bank, answer & concept assessment |
| `coaching-guides.mjs` | Step-by-step checklists and illustrative example answers |
| `voice_brain.py` | Voqalize Cortex Python brain managing spoken turns and explicit answer finish |
| `voice-client.js` | Browser Pipecat + Voqalize WebRTC/avatar client (bundled to `public/voice-bundle.js`) |
| `container-start.py` | Container entrypoint launching Node API and Python voice brain together |
| `public/` | Director's Desk frontend (`index.html`, `styles.css`, `app.js`, leather/brass textures) |
| `test/` | Node.js (`node:test`) and Python unit/deployment tests |
| `Dockerfile`, `compose.yaml`, `Caddyfile` | Containerized deployment with automatic HTTPS via Caddy |
| `DEPLOYMENT.md` | Step-by-step public HTTPS deployment instructions |
| `DEMO-SCRIPT.md` | Short recording outline for demo videos |

---

## Limitations & Privacy

- Skill extraction relies on a built-in vocabulary and responsibility phrase heuristics; unusual descriptions may yield broader practice topics.
- Transcript concept checks and filler counts cannot reliably judge technical correctness, pronunciation, or fluency.
- This is voluntary interview practice software and must not be used to make hiring decisions.
- Practice responses stay in your browser session (and local Node server if you submit feedback) unless you start a Voqalize voice session. Avoid entering sensitive personal or confidential information.
- Export your session review before closing or reloading the tab if you want to keep your attempts.

---

## Author

**Shivesh Kumar** · [kumarshivesh465@gmail.com](mailto:kumarshivesh465@gmail.com)
