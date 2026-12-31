"""Checks of the new site's data builder (scripts/build_next_data.py). Run from the repository:

    python3 -m unittest live-it-mcq-website/tests/test_next_data.py
"""
import os, subprocess, sys, tempfile, unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(HERE / "scripts"))
import build_next_data as nd  # noqa: E402


def mcq(qid, *exams):
    return {"id": qid, "exams": list(exams)}


class Jobs(unittest.TestCase):
    def test_short_forms_are_the_spelled_out_exam(self):
        self.assertEqual(nd.job_key("SO IT 25-07-2026"), nd.job_key("Combined Bank Senior Officer (IT) 25.07.2026"))
        self.assertEqual(nd.job_key("BSCCPL AME 21-08-2026 (BUET)"),
                         nd.job_key("BSCCPL Assistant Maintenance Engineer 21-08-2026 (BUET)"))
        self.assertEqual(nd.job_key("CAAB Assistant Maintenance Engineer (AME) 2022"),
                         nd.job_key("CAAB Assistant Maintenance Engineer 2022"))
        self.assertNotEqual(nd.job_key("Bangladesh Bank Senior Officer (IT) 25.07.2026"), nd.job_key("SO IT 25-07-2026"))

    def test_a_row_is_named_by_its_spelled_out_name(self):
        rows = nd.build_jobs([mcq("m1", "Combined Bank Senior Officer (IT) 25.07.2026")],
                             [{"id": "w%d" % k, "exams": ["SO IT 25-07-2026"]} for k in range(5)]
                             + [{"id": "w9", "exams": ["BSCCPL Assistant Maintenance Engineer 21-08-2026 (BUET)"]}]
                             + [{"id": "w1%d" % k, "exams": ["BSCCPL AME 21-08-2026 (BUET)"]} for k in range(4)])
        self.assertEqual([(r["name"], r["ids"], len(r["w"]), r.get("aka")) for r in rows], [
            ("Combined Bank Senior Officer (IT) 25.07.2026", ["m1"], 5, ["SO IT 25-07-2026"]),
            ("BSCCPL Assistant Maintenance Engineer 21-08-2026 (BUET)", [], 5, ["BSCCPL AME 21-08-2026 (BUET)"])])


class Added(unittest.TestCase):
    def test_exam_taker(self):
        for name, noted, want in [
                ("Combined Bank Officer (IT) 27.07.2026", "BIBM", "BIBM"),
                ("Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024", "FBS, DU", "DU"),
                ("ICB Securities Trading Company Limited Assistant Programmer 27.06.2026", "DU CSE", "DU"),
                ("BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025", "", "BPSC"),
                ("49th Special BCS (Computer Science)", "", "BPSC"),
                ("16th NTRCA Lecturer (ICT) (CSE): 2019", "", "NTRCA"),
                ("DESCO Sub-Assistant Engineer 20.05.2023", "DESCO", "self"),
                ("DESCO Sub-Assistant Engineer 20.06.2025", "BUET", "BUET"),
                ("Jamuna Oil Company Ltd. Junior Officer (MIS & IT) 23.05.2024", "JOCL", "self"),
                ("BUET Assistant Programmer 21.06.2025", "BUET", "BUET"),
                ("BSCCPL Assistant Maintenance Engineer 21-08-2026 (BUET)", "", "BUET"),
                ("Bangladesh Bank Assistant Programmer 2011", "", "")]:
            self.assertEqual(nd.exam_taker(name, noted), want, name)

    def test_jobs_carry_the_taker(self):
        rows = nd.build_jobs([mcq("m1", "Titas Gas Assistant Engineer (CSE) 24.05.2024"), mcq("m2", "Bangladesh Bank Assistant Programmer 2011")], [],
                             None, {nd.job_key("Titas Gas Assistant Engineer (CSE) 24.05.2024"): "BUET"})
        self.assertEqual([r.get("et") for r in rows], ["BUET", None])

    def git(self, *args, when=None):
        env = dict(os.environ, GIT_AUTHOR_NAME="t", GIT_AUTHOR_EMAIL="t@t", GIT_COMMITTER_NAME="t", GIT_COMMITTER_EMAIL="t@t")
        if when:
            env.update(GIT_AUTHOR_DATE="@%d +0000" % when, GIT_COMMITTER_DATE="@%d +0000" % when)
        subprocess.run(["git", *args], cwd=self.repo, env=env, check=True, capture_output=True)

    def test_an_exam_keeps_the_day_it_was_added_across_a_folder_rename(self):
        with tempfile.TemporaryDirectory() as tmp:
            self.repo = Path(tmp)
            self.git("init", "-q")
            (self.repo / "mcq-answers").mkdir()
            (self.repo / "mcq-answers" / "gk.md").write_text("1. **Q?** *[Exam One 01.02.2026 CMPCT 1 (ET: N/A)]*\n", encoding="utf-8")
            self.git("add", "-A")
            self.git("commit", "-qm", "add", when=1000000000)
            (self.repo / "1. All-previous-year-answer").mkdir()
            self.git("mv", "mcq-answers", "1. All-previous-year-answer/mcq-answers")
            self.git("commit", "-qm", "rename", when=1100000000)
            (self.repo / "1. All-previous-year-answer" / "mcq-answers" / "gk.md").write_text(
                "1. **Q?** *[Exam One 01.02.2026 CMPCT 1 (ET: N/A)]*\n### 1. W? [SO IT 25-07-2026]\n", encoding="utf-8")
            self.git("commit", "-qam", "more", when=1200000000)
            saved = nd.HERE
            nd.HERE = self.repo / "site"
            try:
                added = nd.exams_added()
            finally:
                nd.HERE = saved
        self.assertEqual(added, {nd.job_key("Exam One 01.02.2026"): 1000000000,
                                 nd.job_key("Combined Bank Senior Officer (IT) 25.07.2026"): 1200000000})


class Search(unittest.TestCase):
    def test_search_text_reads_as_the_question_does(self):
        self.assertEqual(nd.search_text(r"SELECT COUNT(\*) FROM t; 16\*16 matrices; the \<body> tag"),
                         "SELECT COUNT(*) FROM t; 16*16 matrices; the <body> tag")
        self.assertEqual(nd.search_text(r"send 4000\text{ bytes} in 500\text{ bytes} packets"),
                         "send 4000 bytes in 500 bytes packets")
        self.assertEqual(nd.search_text("Find the output.\n![A pipeline diagram](/repo/1.%20x/images/a.png) a) 1"),
                         "Find the output.\nA pipeline diagram a) 1")
        self.assertEqual(nd.search_text("plain **bold** text"), "plain **bold** text")


if __name__ == "__main__":
    unittest.main()
