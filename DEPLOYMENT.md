# Public demo deployment

The included Docker Compose setup runs the Node API and Python Voqalize brain together. Caddy provides HTTPS. The browser needs a secure context for microphone access. The brain connects outbound to Voqalize Cortex and calls Node over loopback.

## Before deploying

You need a server with Docker and Docker Compose, a domain or subdomain pointing to its public IP, and inbound TCP ports 80 and 443 open. Hosting and Voqalize usage may incur charges. Check your provider's pricing and limits first.

Use a dedicated Voqalize agent for the public demo if possible. Two brains connected to the same agent can make testing unpredictable. Stop the local voice brain if you reuse the same agent.

## Deploy

1. Copy the project to the server using your preferred private transfer or Git repository. Exclude `.env`, `.env.deploy`, `.venv`, `node_modules`, logs and `job-profiles.json`. The Docker build includes only the application files.
2. Copy `.env.deploy.example` to `.env.deploy`. Set `DOMAIN` to your domain and `PUBLIC_ORIGIN` to its matching HTTPS origin, with no path. Add the agent ID, secret key and Cortex URL from your Voqalize configuration. Keep the file private.
3. From the project directory run:

   ```sh
   docker compose --env-file .env.deploy up -d --build
   docker compose --env-file .env.deploy ps
   docker compose --env-file .env.deploy logs --tail=80 app
   ```

4. Open the HTTPS domain in a browser on another device. Save a job profile, start a voice interview, allow microphone access, answer, select **Finish answer**, and check the feedback. Verify the brain is connected in Voqalize. Test again after a restart.
5. If TLS fails, check DNS and ports 80/443. If voice fails, check the browser's microphone permission, Voqalize credentials, Cortex connection and available credits. View proxy logs with `docker compose --env-file .env.deploy logs --tail=80 proxy`.

## Demo limits and privacy

The public endpoint has in-memory request limits and configurable voice-session start limits per IP and globally. Defaults are 3 per IP per hour and 20 globally per 24-hour window. Limits reset on restart and do not cap the duration of an active call. Configure service-side credit limits where available and monitor usage. For a longer public launch, add durable rate limiting, authentication and abuse monitoring.

Job profiles are stored in the `profiles` volume, up to 50 recent entries. Transcript processing occurs locally and through Voqalize during voice sessions. Avoid entering personal or confidential information in a public demo. The session request disables recording. Do not publish credentials or the profile volume.

To stop the deployment, run `docker compose --env-file .env.deploy down`. This retains the named volumes.

## Submission

See `DEMO-SCRIPT.md` for a recording outline and post draft. Submit the public HTTPS link and public video-post link on CommunityX. Verify the current deadline and requirements on the [Voqalize events page](https://voqalize.com/events/).
