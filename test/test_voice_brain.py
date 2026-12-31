import asyncio
import unittest
from types import SimpleNamespace
from unittest.mock import patch

from voice_brain import InterviewCoach, ShowAnswerDraft, ShowCoachFeedback, FINISH_MARKER


class VoiceTurnTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.actions = []
        self.session = SimpleNamespace(
            init={"question_id": "intro", "plan_ids": ["intro", "project"], "position": 0},
            dispatch=self.actions.append,
        )
        self.brain = InterviewCoach()
        with patch("voice_brain.request_json", return_value={"question": "Introduce yourself."}):
            await self.brain.greet(self.session)

    async def turn(self, text):
        return [event async for event in self.brain.on_user_message(
            self.session, SimpleNamespace(text=text)
        )]

    async def test_pauses_do_not_advance_and_finish_combines_segments(self):
        with patch("voice_brain.request_json") as request:
            self.assertEqual(await self.turn("I am Shivesh Kumar"), [])
            self.assertEqual(await self.turn("I study computer science"), [])
            self.assertEqual(self.brain.question_id, "intro")
            self.assertTrue(all(isinstance(a, ShowAnswerDraft) for a in self.actions))
            request.assert_not_called()
            request.return_value = {"next": {
                "id": "project", "position": 1, "isFollowup": False,
                "text": "Tell me about a project."
            }}
            self.assertTrue(await self.turn(FINISH_MARKER))
            self.assertEqual(request.call_args.args[1]["answer"],
                             "I am Shivesh Kumar I study computer science")
            self.assertEqual(self.brain.question_id, "project")
            self.assertIsInstance(self.actions[-1], ShowCoachFeedback)

    async def test_empty_finish_does_not_advance(self):
        with patch("voice_brain.request_json") as request:
            await self.turn(FINISH_MARKER)
            request.assert_not_called()
            self.assertEqual(self.brain.question_id, "intro")

    async def test_spoken_finish(self):
        with patch("voice_brain.request_json", return_value={"next": None}) as request:
            await self.turn("I built a search engine. Finish answer.")
            self.assertEqual(request.call_args.args[1]["answer"], "I built a search engine.")
            self.assertTrue(self.brain.finished)


if __name__ == "__main__":
    unittest.main()
