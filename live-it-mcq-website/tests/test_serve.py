"""Checks of the local server's POST guard (serve.py). Run from the repository:

    python3 -m unittest live-it-mcq-website/tests/test_serve.py
"""
import http.client, json, sys, tempfile, threading, unittest
from http.server import ThreadingHTTPServer
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import serve  # noqa: E402


class ServeTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tmp = tempfile.TemporaryDirectory()
        track = Path(cls.tmp.name)
        serve.TRACK = track
        serve.RESULTS, serve.PRACTICE = track / "results", track / "practice"
        serve.WRITTEN, serve.WRITTEN_RESULTS = track / "written", track / "written-results"
        cls.server = ThreadingHTTPServer(("127.0.0.1", 0), serve.Handler)
        cls.port = cls.server.server_address[1]
        threading.Thread(target=cls.server.serve_forever, daemon=True).start()

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()
        cls.tmp.cleanup()

    def post(self, path, body, headers=None):
        c = http.client.HTTPConnection("127.0.0.1", self.port, timeout=10)
        raw = body if isinstance(body, bytes) else json.dumps(body).encode()
        h = {"Host": "localhost:%d" % self.port, "Content-Type": "application/json", "Content-Length": str(len(raw))}
        h.update(headers or {})
        h = {k: v for k, v in h.items() if v is not None}
        c.putrequest("POST", path, skip_host=True, skip_accept_encoding=True)
        for k, v in h.items():
            c.putheader(k, v)
        c.endheaders()
        if h.get("Content-Length") == str(len(raw)):
            c.send(raw)
        r = c.getresponse()
        out = r.status, r.read().decode("utf-8", "replace")
        c.close()
        return out

    def get(self, path, headers=None):
        c = http.client.HTTPConnection("127.0.0.1", self.port, timeout=10)
        c.putrequest("GET", path, skip_host=True, skip_accept_encoding=True)
        h = {"Host": "localhost:%d" % self.port}
        h.update(headers or {})
        for k, v in h.items():
            c.putheader(k, v)
        c.endheaders()
        r = c.getresponse()
        out = r.status, r.read().decode("utf-8", "replace")
        c.close()
        return out

    def test_flashcards_round_trip_through_the_state(self):
        deck = {"0123456789ab": [0, 20000, 29000000], "abcdef012345": [6, 0, 0], "ffffffffffff": [-1, 9999999, 9999999999]}
        self.assertEqual(self.post("/api/cards", deck)[0], 200)
        status, body = self.get("/api/state")
        self.assertEqual(status, 200)
        self.assertEqual(json.loads(body)["cards"], deck)
        self.assertEqual(self.post("/api/cards", {})[0], 200)
        self.assertEqual(json.loads(self.get("/api/state")[1])["cards"], {})

    def test_refuses_flashcards_of_the_wrong_shape(self):
        good = [1, 20000, 29000000]
        too_many = {"%012x" % i: good for i in range(serve.MAX_CARDS + 1)}
        for body in [[], "x", None, {"0123456789aB": good}, {"0123456789a": good}, {"0123456789abc": good},
                     {"../etc/passw": good}, {"0123456789ab": [1, 2]}, {"0123456789ab": [1, 2, 3, 4]},
                     {"0123456789ab": "1,2,3"}, {"0123456789ab": [True, 2, 3]}, {"0123456789ab": [1, False, 3]},
                     {"0123456789ab": [1, 2, 3.0]}, {"0123456789ab": [1, "2", 3]}, {"0123456789ab": [7, 2, 3]},
                     {"0123456789ab": [-2, 2, 3]}, {"0123456789ab": [1, -1, 3]}, {"0123456789ab": [1, 10 ** 7, 3]},
                     {"0123456789ab": [1, 2, -1]}, {"0123456789ab": [1, 2, 10 ** 10]}, too_many]:
            with self.subTest(body=str(body)[:60]):
                self.assertEqual(self.post("/api/cards", body)[0], 400)
        self.assertEqual(self.post("/api/cards", {"%012x" % i: good for i in range(serve.MAX_CARDS)})[0], 200)

    def test_saves_well_formed_bodies(self):
        self.assertEqual(self.post("/api/bookmarks", ["a", "b"])[0], 200)
        self.assertEqual(json.loads((serve.TRACK / "bookmarks.json").read_text()), ["a", "b"])
        self.assertEqual(self.post("/api/settings", {"correct": 1, "x": None, "y": "s", "z": True})[0], 200)
        self.assertEqual(self.post("/api/practice", [{"id": "q", "status": "wrong", "at": "2026-12-29T00:00:00Z"}])[0], 200)
        status, body = self.post("/api/results", {"exam_id": "exam-1", "answers": []})
        self.assertEqual(status, 200)
        self.assertTrue(json.loads(body)["saved"].startswith("exam-1_"))

    def test_refuses_bodies_of_the_wrong_shape(self):
        for path, body in [("/api/bookmarks", {"a": 1}), ("/api/bookmarks", [1]), ("/api/drafts", {"q": 5}),
                           ("/api/settings", {"a": {"b": 1}}), ("/api/settings", []), ("/api/course", {"1": 3}),
                           ("/api/practice", ["x"]), ("/api/written-grade", {}), ("/api/results", []),
                           ("/api/delete-results", {"files": "a.json"}), ("/api/delete-results", ["a.json"])]:
            with self.subTest(path=path, body=body):
                self.assertEqual(self.post(path, body)[0], 400)
        self.assertEqual(self.post("/api/bookmarks", b"{not json")[0], 400)
        self.assertEqual(self.post("/api/nothing", [])[0], 404)

    def test_error_text_is_generic(self):
        status, body = self.post("/api/results", {"answers": []})
        self.assertEqual(status, 400)
        self.assertIn("Bad request", body)
        self.assertNotIn("exam_id", body)
        self.assertNotIn("Traceback", body)

    def test_refuses_a_body_that_is_too_large_or_has_no_length(self):
        self.assertEqual(self.post("/api/bookmarks", b"[]", {"Content-Length": str(serve.MAX_BODY + 1)})[0], 413)
        self.assertEqual(self.post("/api/bookmarks", b"[]", {"Content-Length": "-1"})[0], 411)
        self.assertEqual(self.post("/api/bookmarks", b"[]", {"Content-Length": None})[0], 411)

    def test_refuses_another_site(self):
        self.assertEqual(self.post("/api/bookmarks", ["a"], {"Host": "evil.example"})[0], 403)
        self.assertEqual(self.post("/api/bookmarks", ["a"], {"Origin": "https://evil.example"})[0], 403)
        self.assertEqual(self.post("/api/bookmarks", ["a"], {"Content-Type": "text/plain"})[0], 403)
        deck = {"0123456789ab": [0, 1, 2]}
        self.assertEqual(self.post("/api/cards", deck, {"Origin": "https://evil.example"})[0], 403)
        self.assertEqual(self.post("/api/cards", deck, {"Host": "evil.example"})[0], 403)
        self.assertEqual(self.get("/api/state", {"Origin": "https://evil.example"})[0], 403)


if __name__ == "__main__":
    unittest.main()
