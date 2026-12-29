/* Library strings (English, the v3 words) */
export const COPY = {
  study: { title: 'Study material', note: 'Hand notes, exam suggestions and viva write-ups, for reading. Nothing here is graded.' },
  hn: {
    title: 'Hand Notes', note: 'Detailed notes by topic, for reading. Nothing here is graded.', intro: 'About this set', doc: 'Hand note',
    about: 'About this note',
    parts: (n: number) => `${n} subtopic${n === 1 ? '' : 's'}. Open one to read it.`,
    asked: 'Topics with previous year questions',
    future: 'Topics that may come in future exams',
    subtopics: 'Subtopics',
    counts: (mcq: number, written: number) => `Asked: ${mcq} MCQ · ${written} written`,
    allParts: 'All subtopics',
  },
  sg: { title: 'Suggestions', note: 'MCQ and written suggestions for each job exam, for reading. Nothing here is graded.', doc: 'Suggestion pack' },
  vv: {
    title: 'Viva experience', note: 'Write-ups of past job interviews (vivas): what was asked and how it went.',
    intro: 'All write-ups with post, organisation and date', doc: 'Viva write-up',
  },
  images: 'Images',
  openImage: 'Open image',
  notFound: 'This page was not found.',
};
