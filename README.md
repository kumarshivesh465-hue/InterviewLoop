# InterviewLoop

InterviewLoop turns a job description into a role-specific practice interview. A Voqalize voice agent conducts the conversation, and the workspace displays transcript-based coaching, a checklist and example answers.

## Run locally

Use Node.js 20+ and Python 3.12+ for voice.

```powershell
npm install
npm test
Copy-Item .env.example .env
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install voqalize-agent-sdk==0.18.0
```

Set the Voqalize agent ID, secret key and Cortex URL in `.env`. Keep this file private. Run `start-interviewloop.cmd` and `start-voice-brain.cmd` in separate terminals, then open http://127.0.0.1:8787. The text experience works without voice credentials. The voice bundle is included; rebuild it with `npm run build:voice` after editing the voice client.

Enter a role and job description, save the profile, and start practice. For voice, select **Connect voice**, grant microphone access and select **Finish answer** when ready. Voice uses Voqalize credits. The optional Ollama integration adds local model coaching if configured.

## Public demo

See [DEPLOYMENT.md](DEPLOYMENT.md) for Docker Compose, HTTPS, credentials and verification. See [DEMO-SCRIPT.md](DEMO-SCRIPT.md) for a recording outline and public post draft.

## How it works

- `job-profile.mjs` extracts skills and responsibilities from the description using local rules.
- `core.mjs` builds the interview plan and checks transcript terms.
- `coaching-guides.mjs` contains examples for the curated question bank.
- `voice_brain.py` manages the spoken interview flow through Voqalize Cortex.
- `server.mjs` serves the workspace, manages profiles and creates scoped voice sessions. The secret key stays on the server.

## Limitations

Skill extraction uses a vocabulary and responsibility phrases, so unusual descriptions may produce broad topics. Transcript checks cannot reliably assess correctness, pronunciation or fluency. This is voluntary practice software and does not make hiring decisions. Review attempts before leaving the tab if you want to export them.
