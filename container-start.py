"""Run the local API and outbound Voqalize brain together in one container."""
import os
import signal
import subprocess
import sys
import time
import urllib.request

children = []


def stop(*_):
    for child in children:
        if child.poll() is None:
            child.terminate()


signal.signal(signal.SIGTERM, stop)
signal.signal(signal.SIGINT, stop)
try:
    children.append(subprocess.Popen(["node", "server.mjs"]))
    port = os.getenv("PORT", "8787")
    for _ in range(60):
        if children[0].poll() is not None:
            raise RuntimeError("Node server exited during startup")
        try:
            with urllib.request.urlopen(f"http://127.0.0.1:{port}/healthz", timeout=1):
                break
        except OSError:
            time.sleep(0.5)
    else:
        raise RuntimeError("Node server did not become ready")
    if all(os.getenv(k) for k in ("VOQALIZE_AGENT_ID", "VOQALIZE_SECRET_KEY", "VOQALIZE_CORTEX_URL")):
        children.append(subprocess.Popen([sys.executable, "-u", "voice_brain.py"]))
    elif os.getenv("PUBLIC_ORIGIN"):
        raise RuntimeError("Public voice deployment requires all three Voqalize settings")
    while all(child.poll() is None for child in children):
        time.sleep(1)
finally:
    stop()
    for child in children:
        try:
            child.wait(timeout=10)
        except subprocess.TimeoutExpired:
            child.kill()
            child.wait()
