"""Checks of the question parser (bank.py). Run from the repository:

    python3 -m unittest live-it-mcq-website/tests/test_bank.py
"""
import hashlib, sys, tempfile, textwrap, unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import bank  # noqa: E402


def md(text):
    return textwrap.dedent(text).lstrip("\n")


DETAILS = """
   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   {}

   </blockquote>
   </details>
"""


class Files(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.dir = Path(self.tmp.name)

    def tearDown(self):
        self.tmp.cleanup()

    def write(self, name, text, folder="mcq"):
        path = self.dir / folder / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(text, encoding="utf-8")
        return path

    def mcq(self, text, name="topic.md", source="previous"):
        return bank.parse_file(self.write(name, text), source)


class StrayQuestions(Files):
    def test_unnumbered_question_after_a_closed_one_is_its_own_question(self):
        qs = self.mcq(md("""
            ## Sub (1)

            1. **First question?** *[Exam A 2020]*
               a. one
               b. two
               c. three
               d. four

               answer: b — two
            """) + DETAILS.format("first explanation") + md("""
            **Second question?** *[Exam B 2025]*
               ক. পাঁচ
               খ. ছয়
               গ. সাত
               ঘ. আট

               answer: গ — সাত
            """) + DETAILS.format("second explanation"))
        self.assertEqual([q["q"] for q in qs], ["First question?", "Second question?"])
        self.assertEqual(qs[0]["options"], ["one", "two", "three", "four"])
        self.assertEqual((qs[0]["answer"], qs[0]["explanation"]), (1, "first explanation"))
        self.assertEqual(qs[1]["options"], ["পাঁচ", "ছয়", "সাত", "আট"])
        self.assertEqual((qs[1]["answer"], qs[1]["explanation"], qs[1]["exams"]), (2, "second explanation", ["Exam B 2025"]))
        self.assertEqual(qs[1]["sub"], "Sub")

    def test_dotted_number_starts_a_question(self):
        qs = self.mcq(md("""
            1. **One?** *[Exam A 2020]*
               a) x
               b) y

               answer: a — x

            1.1. **One point one?** *[Exam A 2020]*
               a) p
               b) q

               answer: b — q
               explanation: because
            """))
        self.assertEqual([(q["q"], q["options"], q["answer"]) for q in qs],
                         [("One?", ["x", "y"], 0), ("One point one?", ["p", "q"], 1)])

    def test_host_answer_after_the_pasted_questions_goes_back_to_the_host(self):
        qs = self.mcq(md("""
            1. **Host question?** *[Exam A 2020]*
               (a) Arabic
               (b) Chinese
               (c) Portuguese
               (d) Spanish

            **Pasted one?** *[Exam B 2025]*
               ক. ৫
               খ. ২১
               গ. ২৫
               ঘ. ২০

               answer: ঘ — ২০
            """) + DETAILS.format("pasted explanation") + md("""
               answer: c — Portuguese
            """) + DETAILS.format("host explanation"))
        host, pasted = qs
        self.assertEqual((host["q"], host["options"], host["answer"], host["explanation"]),
                         ("Host question?", ["Arabic", "Chinese", "Portuguese", "Spanish"], 2, "host explanation"))
        self.assertEqual((pasted["q"], pasted["answer"], pasted["explanation"]), ("Pasted one?", 3, "pasted explanation"))

    def test_pasted_question_without_an_answer_is_left_out(self):
        bank.UNANSWERED.clear()
        qs = self.mcq(md("""
            1. **Which does not need a computer?** *[Exam A 2011]*
               a. E-mail
               b. Fax
               c. Webinar
               d. Video conferencing
               Page fault occurs when *[Exam A 2011]*
               (a) in memory
               (b) not in memory
               (c) corrupted
               (d) exception

               answer: b — Fax
            """) + DETAILS.format("fax explanation"))
        self.assertEqual(len(qs), 1)
        self.assertEqual((qs[0]["q"], qs[0]["options"], qs[0]["answer"]),
                         ("Which does not need a computer?", ["E-mail", "Fax", "Webinar", "Video conferencing"], 1))
        self.assertEqual(len(bank.UNANSWERED), 1)

    def test_plain_question_is_read_as_before(self):
        text = md("""
            1. **Plain?** *[Exam A 2020]*
               a) x
               b) y
               c) z
               d) w

               answer: c — z
            """) + DETAILS.format("why")
        q, = self.mcq(text)
        self.assertEqual(q["id"], bank.question_id("topic", "Plain?", ["x", "y", "z", "w"]))
        self.assertEqual((q["answer"], q["explanation"], q["tag"]), (2, "why", "Exam A 2020"))


class Options(Files):
    def one(self, options, answer="answer: c — 128"):
        q, = self.mcq("1. **How many bits?** *[Exam 2020]*\n" + options + "\n\n   " + answer + "\n")
        return q

    def test_misprinted_labels_are_read(self):
        for options in ["   a) 32\n   b) 64\n   c)128\n   d) 156",
                        "   a) 32\n   b) 64\n   b) 128\n   d) 156",
                        "   (a) 32\n   (b)-64\n   (c) 128\n   (d) 156",
                        "   a) 32\n   b) 64\n   c) 128\n   c) 156"]:
            q = self.one(options)
            self.assertEqual((q["options"], q["answer"]), (["32", "64", "128", "156"], 2), options)
        q = self.one("   ক. ১\n   খ. ৪.৪৬\n   গ ৬.৪৫\n   ঘ ৫.৪৫", "answer: গ — ৬.৪৫")
        self.assertEqual((q["options"], q["answer"]), (["১", "৪.৪৬", "৬.৪৫", "৫.৪৫"], 2))

    def test_labels_without_a_bracket_are_shown_as_options_and_the_id_is_kept(self):
        for options, answer, shown in [("   a HTTP\n   b) FTP\n   c) SSH\n   d) SMTP", "answer: c — SSH", ["HTTP", "FTP", "SSH", "SMTP"]),
                                       ("   (ক) 100\n   ((খ) 92\n   (গ) 88\n   (ঘ) 8", "answer: গ — 88", ["100", "92", "88", "8"])]:
            q = self.one(options, answer)
            self.assertEqual((q["q"], q["options"], q["answer"]), ("How many bits?", shown, 2), options)
            self.assertEqual(q["id"], bank.question_id("topic", "How many bits?\n" + "\n".join(
                l.strip() for l in options.split("\n")), []))

    def test_a_missing_option_is_not_guessed(self):
        q = self.one("   (a) Top-down\n   (c) Predictive\n   (d) Recursive", "answer: c — Predictive")
        self.assertEqual(q["options"], [])

    def test_printed_answer_under_the_options_is_hidden_but_the_id_keeps_it(self):
        q = self.one("   a) 32\n   b) 64\n   c) 128\n   d) 156\n   **Ans: c**")
        self.assertEqual(q["options"], ["32", "64", "128", "156"])
        self.assertEqual(q["id"], bank.question_id("topic", "How many bits?", ["32", "64", "128", "156\n**Ans: c**"]))
        self.assertEqual(q["answer"], 2)

    def test_more_than_one_right_letter_is_not_graded(self):
        q = self.one("   a) 32\n   b) 64\n   c) 128\n   d) 156", "answer: c, d — 128; 156")
        self.assertIsNone(q["answer"])
        self.assertEqual(q["id"], bank.question_id("topic", "How many bits?", ["32", "64", "128", "156"]))

    def test_match_the_lists_shows_the_lists_and_keeps_its_id(self):
        q, = self.mcq(md("""
            4. **Match the following:** *[NPU PreliAna 143]*
               List-I

               A. Merge sort

               B. Huffman coding

               List-II

               1. Dynamic programming

               | | A | B |
               |---|---|---|
               | a) | 1 | 2 |

               answer: B — Huffman coding
            """))
        self.assertEqual((q["options"], q["answer"]), ([], None))
        self.assertIn("List-II", q["q"])
        self.assertIn("| a) | 1 | 2 |", q["q"])
        lists = ["Merge sort", "Huffman coding\n\nList-II\n\n1. Dynamic programming\n\n| | A | B |\n|---|---|---|\n| a) | 1 | 2 |"]
        self.assertEqual(q["id"], bank.question_id("topic", "Match the following:\nList-I", lists))


class Load(Files):
    def load(self, files):
        for name, text in files.items():
            self.write(name, text, "prev")
        saved = bank.SOURCES
        bank.SOURCES = [("previous", self.dir / "prev")]
        try:
            return bank.load()
        finally:
            bank.SOURCES = saved

    def test_questions_differing_only_in_an_operator_keep_apart(self):
        q = "{}. **The following program fragment** *[NPU PreliAna {}]*\n   ```c\n   printf(\"%d\", a {} b);\n   ```\n" \
            "   (a) Error\n   (b) Prints 0\n   (c) Prints 1\n\n   answer: {}\n"
        qs = self.load({"c.md": q.format(1, 44, "==", "b — Prints 0") + "\n" + q.format(2, 45, "!=", "c — Prints 1")})
        self.assertEqual(len(qs), 2)
        self.assertEqual(qs[0]["id"], bank.parse_file(self.dir / "prev" / "c.md", "previous")[0]["id"])
        self.assertNotEqual(qs[0]["id"], qs[1]["id"])
        self.assertEqual([q["answer"] for q in qs], [1, 2])
        self.assertFalse(any(q.get("conflict") for q in qs))

    def test_a_repeat_merges_its_exams_and_tags(self):
        q = "{}. **Same question?** *[{}]*\n   a) x\n   b) y\n\n   answer: a — x\n"
        qs = self.load({"a.md": q.format(1, "NPU PreliAna 368], [clouditorg") + "\n" + q.format(2, "Coaching Exam], [clouditorg")})
        self.assertEqual(len(qs), 1)
        self.assertEqual(qs[0]["tag"], "NPU PreliAna 368], [clouditorg], [Coaching Exam")


class Written(Files):
    def written(self, text, name="topic.md"):
        return bank.parse_written_file(self.write(name, text, "written"))

    def old_id(self, question, topic="topic"):
        return hashlib.sha1(("w|" + topic + "|" + bank.id_text(question)).encode("utf-8")).hexdigest()[:12]

    def test_tags_are_read_from_the_whole_heading(self):
        q, = self.written(md("""
            # Sub (1)

            ## 2. (a) Difference between X and Y
               (b) Sort these numbers. *[Exam One 15.07.2026 CMPCT 1464 (ET: N/A)]*

               Answer:

               the answer
            """))
        self.assertEqual(q["exams"], ["Exam One 15.07.2026"])
        self.assertEqual(q["q"], "(a) Difference between X and Y\n(b) Sort these numbers.")
        self.assertEqual(q["id"], self.old_id("(a) Difference between X and Y\n(b) Sort these numbers. "
                                              "*[Exam One 15.07.2026 CMPCT 1464 (ET: N/A)]*"))

    def test_two_tags_side_by_side_and_bold_notes(self):
        q, = self.written(md("""
            ## 28. Write insertion sort. *[Bank A Officer 2020 CMPCT 989 (ET: DU)]* *[Bank B Test 2020 (ET: N/A)]*

            Answer:

            code
            """))
        self.assertEqual(q["exams"], ["Bank A Officer 2020", "Bank B Test 2020"])
        q, = self.written(md("""
            ### 8. What is normalization? **[See WZPGCL, Exam: 27.05.2023]** *[Sonali Bank 23.02.2024 CMPCT 315 (ET: N/A)]*

            Answer:

            text
            """))
        self.assertEqual(q["exams"], ["Sonali Bank 23.02.2024"])
        self.assertEqual(q["id"], self.old_id("What is normalization? *"))

    def test_a_hint_list_stays_in_the_question(self):
        q, = self.written(md("""
            ## 1. Write an essay using the hints: *[Exam One 2024 (ET: N/A)]*
            *[Introduction- Benefits- Conclusion]*

            Answer:

            essay
            """))
        self.assertEqual(q["exams"], ["Exam One 2024"])
        self.assertIn("*[Introduction- Benefits- Conclusion]*", q["q"])

    def test_answer_the_following_is_part_of_the_question(self):
        q, = self.written(md("""
            ## 5. (a) Consider a system: *[Exam 2025]*
             * Page size: 4 KB
            **Answer the following:**
             * (i) How many pages?

               Answer: 2^20
            """))
        self.assertIn("(i) How many pages?", q["q"])
        self.assertEqual(q["answer"], "Answer: 2^20")
        self.assertEqual(q["id"], self.old_id("(a) Consider a system:\n* Page size: 4 KB"))

    def test_an_exam_in_plain_brackets_is_read(self):
        q, = self.written(md("""
            ### 1. Who is the architect of the National Martyrs' Memorial? [SO IT 25-07-2026]

            Answer:

            Syed Mainul Hossain
            """))
        self.assertEqual((q["q"], q["exams"], q["tag"], q["asked"]),
                         ("Who is the architect of the National Martyrs' Memorial?", ["SO IT 25-07-2026"], "SO IT 25-07-2026", 1))
        self.assertEqual(q["id"], self.old_id("Who is the architect of the National Martyrs' Memorial? [SO IT 25-07-2026]"))
        q, = self.written(md("""
            ## 19. Hashing vs Encryption. [SO IT 25-07-2026] *[DESCO Assistant Engineer 10.09.2022 CMPCT 701 (ET: BUET)]*

            Answer:

            text
            """))
        self.assertEqual((q["q"], q["exams"]), ("Hashing vs Encryption.", ["SO IT 25-07-2026", "DESCO Assistant Engineer 10.09.2022"]))
        q, = self.written(md("""
            ## 2. VM vs Container: [BSCCPL AME 21-08-2026 (BUET)] A cable station runs DNS.
            Which one and why? [BSCCPL AME 21-08-2026 (BUET)]

            Answer:

            text
            """))
        self.assertEqual((q["q"], q["exams"]), ("VM vs Container: [BSCCPL AME 21-08-2026 (BUET)] A cable station runs DNS.\n"
                                                 "Which one and why?", ["BSCCPL AME 21-08-2026 (BUET)"]))

    def test_links_and_book_references_in_brackets_are_not_exams(self):
        q, = self.written(md("""
            ## 3. [http://bscpl.bd.gov](http://bscpl.bd.gov) is down since 21-08-2026. Why? [BTBX 92] [Note 01.02.2020]*

            Answer:

            text
            """))
        self.assertEqual(q["exams"], [])
        self.assertIn("[BTBX 92]", q["q"])
        self.assertIn("[http://bscpl.bd.gov](http://bscpl.bd.gov)", q["q"])

    def test_practice_file_title_is_not_the_subtopic(self):
        q, = self.written(md("""
            # Topic (1)

            ## Current Affairs (1)

            ### 1. What happened? *[current affairs]*

            Answer:

            this
            """))
        self.assertEqual((q["sub"], q["theory"]), ("Current Affairs", ""))


if __name__ == "__main__":
    unittest.main()
