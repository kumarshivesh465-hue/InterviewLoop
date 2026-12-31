<div align="center">

# 🎙️ InterviewLoop

**Turn any job description into a live, role-specific AI mock interview.**

<p>
  <a href="https://interviewloop-production-d3c32418.up.railway.app/">
    <img src="https://img.shields.io/badge/Live_Deployment-Railway-5B1A26?style=for-the-badge&logo=railway&logoColor=F6EFE2" alt="Live Deployment" />
  </a>
  <a href="#quick-start">
    <img src="https://img.shields.io/badge/Node.js-20%2B-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js 20+" />
  </a>
  <a href="#voice-setup">
    <img src="https://img.shields.io/badge/Python-3.12%2B-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python 3.12+" />
  </a>
  <a href="#docker">
    <img src="https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker Ready" />
  </a>
  <a href="#ai-coaching">
    <img src="https://img.shields.io/badge/NVIDIA_NIM-Nemotron_3.5-76B900?style=for-the-badge&logo=nvidia&logoColor=white" alt="NVIDIA Nemotron 3.5" />
  </a>
  <img src="https://img.shields.io/badge/Tests-24%2F24_Passing-6BC49C?style=for-the-badge" alt="24/24 Tests Passing" />
</p>

<p>
  <a href="https://interviewloop-production-d3c32418.up.railway.app/"><strong>🚀 Try Live App</strong></a>
  &nbsp;•&nbsp;
  <a href="#features">Features</a>
  &nbsp;•&nbsp;
  <a href="#design">Design</a>
  &nbsp;•&nbsp;
  <a href="#architecture">Architecture</a>
  &nbsp;•&nbsp;
  <a href="#quick-start">Quick Start</a>
  &nbsp;•&nbsp;
  <a href="#voice-setup">Voice Setup</a>
  &nbsp;•&nbsp;
  <a href="DEPLOYMENT.md">Deploy Guide</a>
</p>

<br />

<img src="docs/preview.png" alt="InterviewLoop — Director's Desk Practice Studio" width="100%" />

<br />

<sub>Built with a live <b>Voqalize</b> voice &amp; talking-avatar interviewer (<b>Emily</b>), real-time transcript coaching, optional <b>NVIDIA Nemotron 3.5 Lightning</b> cloud AI, and local <b>Ollama</b> support.</sub>

</div>

---

<a id="features"></a>

## ✨ Features

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🎯 Role-Specific Interview Plans</h3>
      Paste any job title and description to auto-extract skills &amp; responsibilities across <b>39 skill areas</b> — generating a structured agenda (<i>Introduction → Project → Technical</i>, progressing from Foundation to Applied to Advanced).
    </td>
    <td width="50%" valign="top">
      <h3>🗣️ Live Voice &amp; Avatar (Emily)</h3>
      Real-time spoken interviews powered by <b>Voqalize</b> &amp; <b>Pipecat WebRTC</b>. Take natural pauses — the floor stays with you until you click <b>Finish answer</b> or say <i>"finish answer"</i>.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>📝 Zero-Key Text Practice</h3>
      Works instantly out of the box with <b>no API keys</b>. Deterministic transcript checks highlight expected concepts, count filler words, show step-by-step checklists, and provide example answers.
    </td>
    <td width="50%" valign="top">
      <h3>🤖 Dual AI Coaching Engine</h3>
      Automatically uses <b>NVIDIA NIM (<code>nvidia/nemotron-3.5-lightning-30b-a3b</code>)</b> in cloud deployments or local <b>Ollama (<code>qwen3:4b-instruct</code>)</b> for custom coaching tips, exact transcript quotes &amp; follow-ups.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>🔁 Retry Comparison &amp; Export</h3>
      Practice any question again, compare initial vs. retry transcripts side by side, and export your complete session review as JSON.
    </td>
    <td width="50%" valign="top">
      <h3>🔒 Security-First Backend</h3>
      Secret keys stay strictly server-side. Includes HTTPS <code>PUBLIC_ORIGIN</code> enforcement, <code>Host</code>/<code>Origin</code> validation, rate limiting, and an explicit static-file allowlist.
    </td>
  </tr>
</table>

---

<a id="design"></a>

## 🎨 Director's Desk UI

Crafted as a warm, tactile studio workspace rather than a generic SaaS dashboard — pairing photorealistic leather textures, antique-brass hardware, curled handwritten sticky notes (`Kalam`), editorial serifs (`Cormorant Garamond`), and clean UI typography (`Plus Jakarta Sans`).

<p>
  <img src="https://img.shields.io/badge/Crimson_Burgundy-2D0C14?style=flat-square&labelColor=2D0C14&color=3D121C" alt="Crimson Burgundy" />
  <img src="https://img.shields.io/badge/Oxblood_Suede-1A060B?style=flat-square&labelColor=1A060B&color=280910" alt="Oxblood Suede" />
  <img src="https://img.shields.io/badge/Espresso--Black_Bridle-161211?style=flat-square&labelColor=161211&color=241E1C" alt="Espresso-Black Bridle" />
  <img src="https://img.shields.io/badge/Warm_Ivory-F6EFE2?style=flat-square&labelColor=F6EFE2&color=E6D7C3" alt="Warm Ivory" />
  <img src="https://img.shields.io/badge/Antique_Brass-D2AB72?style=flat-square&labelColor=D2AB72&color=8C6638" alt="Antique Brass" />
</p>

- 🧷 **Curled sticky notes** with masking tape, cotton paper grain & hover un-tilt for detected skills
- 📎 **Photorealistic antique-brass binder clips** gripping the *Interview agenda* card
- 🧵 **Embossed 3D saddle-stitching** across the sidebar and stitched leather writing blotter
- 🎚️ **Animated antique-brass waveform** that breathes while idle and pulses when Emily speaks

---

<a id="architecture"></a>

## 🧱 Architecture

```mermaid
flowchart LR
    Browser["🖥️ Browser UI<br/>Director's Desk · WebRTC · Pipecat"]
    Node["⚙️ Node.js Server<br/>server.mjs · Plans · Rules · Limits"]
    Voqalize["🎙️ Voqalize Cloud<br/>Emily Voice & Avatar"]
    Brain["🧠 Python Voice Brain<br/>voice_brain.py · Cortex SDK"]
    CloudAI["⚡ NVIDIA NIM<br/>Nemotron 3.5 Lightning"]
    Ollama["💻 Local Ollama<br/>qwen3:4b-instruct"]

    Browser -->|REST JSON| Node
    Browser <-->|Live Audio & Video| Voqalize
    Voqalize <-->|Outbound SDK| Brain
    Brain -->|Loopback API| Node
    Node -.->|Cloud LLM| CloudAI
    Node -.->|Local LLM| Ollama
```

---

<a id="quick-start"></a>

## ⚡ Quick Start (2 minutes)

> **Text practice mode needs zero API keys, zero Python, and zero `.env` setup.**  
> Requires **Node.js 20+** (20.12+ recommended for built-in `.env` loading). The browser voice bundle (`public/voice-bundle.js`) is already prebuilt.

```bash
git clone https://github.com/kumarshivesh465-hue/InterviewLoop.git
cd InterviewLoop
npm install
npm start
```

Open **`http://127.0.0.1:8787`** — paste any job description and start practicing immediately!

---

<a id="voice-setup"></a>

## 🎙️ Voice Setup (Voqalize / Emily)

<details>
<summary><b>Click to expand full voice &amp; avatar setup instructions</b></summary>

<br />

Requires **Node.js 20+**, **Python 3.12+**, and a **Voqalize** agent.

**1. Install dependencies**

*Windows (PowerShell):*
```powershell
npm install
Copy-Item .env.example .env
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install voqalize-agent-sdk==0.18.0
```

*macOS / Linux:*
```bash
npm install
cp .env.example .env
python3.12 -m venv .venv
./.venv/bin/python -m pip install voqalize-agent-sdk==0.18.0
```

**2. Add Voqalize credentials to `.env`** *(gitignored — never commit)*

```env
VOQALIZE_AGENT_ID=your_agent_id
VOQALIZE_SECRET_KEY=your_secret_key
VOQALIZE_CORTEX_URL=your_cortex_url
VOQALIZE_AVATAR=emily
VOQALIZE_VOICE=aurivox-1/emily
```

**3. Start the app**

- **Windows:** Run `start-interviewloop.cmd` — it automatically launches **both** `server.mjs` and (when `.venv` exists) `voice_brain.py` in the background, then opens `http://127.0.0.1:8787/`. *(Use `start-voice-brain.cmd` only if you want to run `voice_brain.py` separately in its own terminal.)*
- **macOS / Linux:**
  ```bash
  # Terminal 1
  npm start

  # Terminal 2
  ./.venv/bin/python -u voice_brain.py
  ```

Open **`http://127.0.0.1:8787`**, click **Start voice interview**, grant mic access, and click **Finish answer** (or say *"finish answer"*) when done speaking.

> ⚠️ Do not run `voice_brain.py` twice (or connect two voice brains to the same Voqalize agent at once). Voice sessions consume Voqalize credits; recording is disabled in the session request.

</details>

---

<a id="ai-coaching"></a>

## 🧠 AI Coaching Modes

InterviewLoop chooses the best available coaching engine automatically:

| Mode | When It Activates | Model / Engine | Setup Required |
| :--- | :--- | :--- | :--- |
| **Rule-Based (Default)** | Always active | `job-profile.mjs` + `core.mjs` + `coaching-guides.mjs` | ✅ None |
| **Cloud AI (Recommended)** | `NVIDIA_API_KEY` or `LLM_API_KEY` set | `nvidia/nemotron-3.5-lightning-30b-a3b` *(or any OpenAI-compat model)* | Add key to `.env` / Railway |
| **Local AI (Ollama)** | No cloud key & Ollama running | `qwen3:4b-instruct` (`http://127.0.0.1:11434`) | `ollama pull qwen3:4b-instruct` |

<details>
<summary><b>Click to expand NVIDIA NIM &amp; Ollama configuration</b></summary>

<br />

**NVIDIA NIM (Cloud — default for live deployments):**
1. Get an API key from [build.nvidia.com](https://build.nvidia.com).
2. Add to `.env` (or your host's environment variables):
   ```env
   NVIDIA_API_KEY=your_nvidia_key
   LLM_BASE_URL=https://integrate.api.nvidia.com/v1
   LLM_MODEL=nvidia/nemotron-3.5-lightning-30b-a3b
   ```
   *(Switch providers anytime — Groq, OpenRouter, or Gemini OpenAI-compat endpoints all work via `LLM_BASE_URL` and `LLM_MODEL`.)*

**Ollama (Local):**
```bash
ollama pull qwen3:4b-instruct
```
Then toggle **Local language model** inside **Practice mode** (top-right) or **Local workspace** (bottom-left).

</details>

---

<a id="docker"></a>

## 🐳 Docker Deployment

The included [`Dockerfile`](Dockerfile) runs **both** the Node.js server and the Python Voqalize brain in one container via `container-start.py`.

<details>
<summary><b>Click to expand local Docker &amp; production HTTPS instructions</b></summary>

<br />

Make sure `.env` exists first (`Copy-Item .env.example .env` on Windows or `cp .env.example .env` on macOS/Linux) and fill in your credentials if using voice or cloud AI.

**Local Docker preview — Windows (PowerShell):**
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

**Local Docker preview — macOS / Linux (bash):**
```bash
docker build -t interviewloop:local .
docker run -d --name interviewloop-local \
  -p 127.0.0.1:8790:8787 \
  --env-file .env \
  -e LOCAL_DOCKER_PREVIEW=1 \
  -e BIND_HOST=0.0.0.0 \
  -e PORT=8787 \
  -e JOB_PROFILE_FILE=/data/job-profiles.json \
  -v interviewloop-local-data:/data \
  interviewloop:local
```

Open **`http://127.0.0.1:8790`**.

**Public HTTPS hosting:**
- **PaaS (Railway, etc.):** Deploy the repo directly with its `Dockerfile`, set `PUBLIC_ORIGIN` to the exact `https://` URL, `TRUST_PROXY=1`, plus your `VOQALIZE_*` and optional `NVIDIA_API_KEY` variables.
- **VPS + Caddy (auto-HTTPS):** See [`DEPLOYMENT.md`](DEPLOYMENT.md) for `compose.yaml`, `Caddyfile`, and `.env.deploy.example`.

</details>

---

## ⚙️ Reference

<details>
<summary><b>Environment variables</b></summary>

<br />

| Variable | Required | Default | Description |
| :--- | :--- | :--- | :--- |
| `PORT` | No | `8787` | HTTP server port |
| `BIND_HOST` | No | `127.0.0.1` | Bind address (`0.0.0.0` in Docker) |
| `PUBLIC_ORIGIN` | Public | *(unset)* | Exact HTTPS origin (no trailing slash) |
| `TRUST_PROXY` | Proxy | *(unset)* | Set `1` behind Caddy / reverse proxy |
| `LOCAL_DOCKER_PREVIEW` | Local Docker | *(unset)* | Set `1` only for loopback-published Docker previews |
| `JOB_PROFILE_FILE` | No | `./job-profiles.json` | Persisted job profiles (max 50) |
| `VOQALIZE_AGENT_ID` | Voice | *(empty)* | Voqalize agent ID |
| `VOQALIZE_SECRET_KEY` | Voice | *(empty)* | Voqalize secret key (server-side only) |
| `VOQALIZE_CORTEX_URL` | Voice | *(empty)* | Voqalize Cortex URL |
| `VOQALIZE_AVATAR` | No | `emily` | Avatar character name |
| `VOQALIZE_VOICE` | No | `aurivox-1/emily` | Voice identifier |
| `VOICE_HOURLY_PER_IP` | Public | `3` | Voice starts per IP per hour |
| `VOICE_DAILY_LIMIT` | Public | `20` | Global voice starts per 24 hours |
| `NVIDIA_API_KEY` / `LLM_API_KEY` | Cloud AI | *(empty)* | OpenAI-compatible API key |
| `LLM_BASE_URL` | No | `https://integrate.api.nvidia.com/v1` | OpenAI-compatible API base URL |
| `LLM_MODEL` | No | `nvidia/nemotron-3.5-lightning-30b-a3b` | Cloud model ID |
| `OLLAMA_URL` | No | `http://127.0.0.1:11434` | Local Ollama endpoint |
| `OLLAMA_MODEL` | No | `qwen3:4b-instruct` | Local Ollama model name |

</details>

<details>
<summary><b>Project structure</b></summary>

<br />

| Path | Purpose |
| :--- | :--- |
| `server.mjs` | Node.js HTTP server, API routes, cloud/local LLM coaching, rate limits |
| `job-profile.mjs` | Skill catalog (39 areas) & responsibility phrase extractor |
| `core.mjs` | Interview plan builder, question bank, concept & filler checks |
| `coaching-guides.mjs` | Structured checklists & illustrative example answers |
| `voice_brain.py` | Voqalize Cortex Python brain for live spoken turns |
| `voice-client.js` | Browser Pipecat + Voqalize WebRTC/avatar client |
| `container-start.py` | Container entrypoint running Node API + Python brain |
| `public/` | Director's Desk UI (`index.html`, `styles.css`, `app.js`, textures & clips) |
| `test/` | `node:test` & Python test suites |
| `Dockerfile`, `compose.yaml`, `Caddyfile` | Containerized deployment & HTTPS proxy |
| `DEPLOYMENT.md` · `DEMO-SCRIPT.md` | Deployment guide & demo recording script |

</details>

<details>
<summary><b>Testing &amp; rebuilding the voice bundle</b></summary>

<br />

```bash
# Node.js tests (21 tests)
npm test

# Python voice brain tests (3 tests, requires .venv)
# Windows:
.\.venv\Scripts\python.exe -m unittest test/test_voice_brain.py
# macOS / Linux:
./.venv/bin/python -m unittest test/test_voice_brain.py

# Rebuild public/voice-bundle.js after editing voice-client.js, voice-params.mjs, or voice-failure.mjs
npm run build:voice
```

</details>

<details>
<summary><b>Limitations &amp; privacy</b></summary>

<br />

- Skill extraction uses a built-in vocabulary and phrase heuristics; unusual descriptions may yield broader topics.
- Transcript checks and filler counts cannot reliably judge technical correctness, pronunciation, or fluency.
- Voluntary practice software only — do not use for hiring decisions.
- Avoid entering sensitive personal or confidential information. Export your session review before leaving the tab if you want to save your attempts.

</details>

---

<div align="center">

### 👨‍💻 Author

**Shivesh Kumar**  
📧 [kumarshivesh465@gmail.com](mailto:kumarshivesh465@gmail.com) &nbsp;•&nbsp; 🐙 [@kumarshivesh465-hue](https://github.com/kumarshivesh465-hue/InterviewLoop)

<br />

<sub>⭐ If you find InterviewLoop helpful, consider giving the repo a star!</sub>

</div>
