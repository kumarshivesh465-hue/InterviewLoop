FROM node:22-bookworm-slim AS node
FROM python:3.12-slim-bookworm
RUN apt-get update && apt-get install -y --no-install-recommends libstdc++6 ca-certificates && rm -rf /var/lib/apt/lists/*
COPY --from=node /usr/local/bin/node /usr/local/bin/node
RUN pip install --no-cache-dir voqalize-agent-sdk==0.18.0
WORKDIR /app
COPY server.mjs core.mjs job-profile.mjs coaching-guides.mjs voice-config.mjs voice_brain.py container-start.py ./
COPY public/ ./public/
RUN mkdir /data && chown 10001:10001 /data
ENV PORT=8787 BIND_HOST=0.0.0.0 JOB_PROFILE_FILE=/data/job-profiles.json
USER 10001:10001
EXPOSE 8787
CMD ["python","-u","container-start.py"]
