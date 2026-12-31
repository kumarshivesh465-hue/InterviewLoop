"""Optional Voqalize Cortex brain. Run alongside the local Node server."""
import asyncio
import json
import logging
import os
import re
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import Request, urlopen

from voqalize.sdk import Action, Brain, SpeechStart, SpeechChunk, SpeechEnd, serve
from voqalize.sdk.wire import Config, SttConfig

env_file = Path(__file__).with_name(".env")
if env_file.exists():
    for line in env_file.read_text(encoding="utf-8").splitlines():
        if line.strip() and not line.lstrip().startswith("#") and "=" in line:
            key, value = line.split("=", 1)
            os.environ.setdefault(key.strip(), value.strip().strip('"').strip("'"))

BASE = "http://127.0.0.1:" + os.getenv("PORT", "8787")


def request_json(path, payload=None):
    data = json.dumps(payload).encode() if payload is not None else None
    req = Request(BASE + path, data=data, headers={"Content-Type": "application/json"})
    with urlopen(req, timeout=65) as response:
        return json.load(response)


class ShowCoachFeedback(Action):
    feedback_json: str


class ShowAnswerDraft(Action):
    text: str


FINISH_MARKER = "[InterviewLoop: finish answer]"
FINISH_PHRASE = re.compile(r"(?:^|[.!?,;\s])(?:finish answer|i(?:['’]m| am) done)[.!?]*\s*$", re.I)


def split_answer_part(text):
    """Return the spoken content and whether the candidate requested advancement."""
    text = text.strip()
    if text == FINISH_MARKER:
        return "", True
    match = FINISH_PHRASE.search(text)
    if match:
        return text[:match.start()].strip(), True
    return text, False


class InterviewCoach(Brain):
    async def on_session_start(self, session):
        try:
            await session.configure(Config(stt=SttConfig(patience=10)))
        except Exception:
            # Explicit Finish answer remains in force if this deployment
            # does not support adjusting recognizer patience.
            logging.warning("Could not adjust recognition patience; using the service default.")

    async def greet(self, session):
        self.question_id = str(session.init.get("question_id", "rag-0"))
        self.use_model = session.init.get("use_model") is True
        self.plan_ids = session.init.get("plan_ids", [self.question_id])
        self.position = int(session.init.get("position", 0))
        self.is_followup = False
        self.finished = False
        self.processing = False
        self.answer_parts = []
        try:
            question = await asyncio.to_thread(
                request_json, "/api/question?" + urlencode({"id": self.question_id})
            )
            self.current_text = str(session.init.get("question_text") or question["question"])[:500]
            return self.current_text + " Take your time. Select Finish answer, or say finish answer, when you are ready to continue."
        except Exception:
            return "The practice server is unavailable. Please restart the session when it is ready."

    async def on_user_message(self, session, msg):
        if self.processing:
            return
        if self.finished:
            yield SpeechStart()
            yield SpeechChunk("The practice interview has concluded.")
            yield SpeechEnd()
            return
        part, finish = split_answer_part(msg.text)
        if part and sum(map(len, self.answer_parts)) < 12000 and (not self.answer_parts or self.answer_parts[-1] != part):
            self.answer_parts.append(part[:12000])
        answer = " ".join(self.answer_parts)[:12000]
        if not finish:
            if answer:
                session.dispatch(ShowAnswerDraft(text=answer))
            # A speech segment can end during a natural pause. Keep the floor
            # with the candidate until they explicitly finish the answer.
            return
        if not answer:
            yield SpeechStart()
            yield SpeechChunk("I haven't heard your answer yet. Please answer first, then select Finish answer.")
            yield SpeechEnd()
            return
        self.processing = True
        try:
            result = await asyncio.to_thread(request_json, "/api/voice/turn", {
                "questionId": self.question_id,
                "answer": answer,
                "useModel": self.use_model,
                "planIds": self.plan_ids,
                "position": self.position,
                "isFollowup": self.is_followup,
            })
            result.update({
                "questionId": self.question_id,
                "questionText": self.current_text,
                "answer": answer,
                "kind": "followup" if self.is_followup else "answer",
            })
            session.dispatch(ShowCoachFeedback(feedback_json=json.dumps(result)))
            self.answer_parts = []
            next_question = result.get("next")
            if next_question:
                self.question_id = next_question["id"]
                self.position = next_question["position"]
                self.is_followup = next_question["isFollowup"]
                self.current_text = next_question["text"]
                response = "Thank you. " + self.current_text
            else:
                self.finished = True
                response = "Thank you for your time. That concludes our practice interview. Your feedback is available on screen."
        except Exception:
            response = "I couldn't reach the practice server. Please check the local workspace and try again."
        finally:
            self.processing = False
        yield SpeechStart()
        yield SpeechChunk(response)
        yield SpeechEnd()


async def main():
    secret = os.getenv("VOQALIZE_SECRET_KEY")
    cortex = os.getenv("VOQALIZE_CORTEX_URL")
    if not secret or not cortex:
        raise SystemExit("Set VOQALIZE_SECRET_KEY and VOQALIZE_CORTEX_URL in .env first.")
    await serve(InterviewCoach, version="0.1.0", cortex_url=cortex, api_key=secret)


if __name__ == "__main__":
    asyncio.run(main())
