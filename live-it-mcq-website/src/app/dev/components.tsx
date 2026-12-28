import { useState } from 'react';
import { View } from 'react-native';
import { Band } from '@/components/Band';
import { BottomBar, Timer } from '@/components/BottomBar';
import { Button, TextLink } from '@/components/Button';
import { Card, ScopeHistory } from '@/components/Card';
import { CourseItem } from '@/components/CourseItem';
import { Details } from '@/components/Details';
import { Grid } from '@/components/Grid';
import { Image } from '@/components/Image';
import { Check, Input, TextArea } from '@/components/Input';
import { Markdown } from '@/components/Markdown';
import { Modal } from '@/components/Modal';
import { Page } from '@/components/Page';
import { Chip, Pill } from '@/components/Pill';
import { ProgressBar } from '@/components/ProgressBar';
import { AnswerBlock, LETTERS, QuestionCard } from '@/components/QuestionCard';
import { ExamBar, QuestionNav } from '@/components/QuestionNav';
import { Row } from '@/components/Row';
import { SettingsDrawer } from '@/components/SettingsDrawer';
import { Skeleton, SkeletonCard, SkeletonText, SkeletonTiles } from '@/components/Skeleton';
import { Star } from '@/components/Star';
import { StatTiles } from '@/components/StatTiles';
import { Table, Td, Tr } from '@/components/Table';
import { Tile } from '@/components/Tile';
import { B, Heading, Muted, Txt } from '@/components/Txt';

const IMG = 'repo/hand-note/images/modulation-am.png';
const SIZES: Record<string, [number, number]> = { [IMG]: [1007, 558] };

const MD_SAMPLE = `**Amplitude Modulation (AM)**-এ carrier-এর amplitude পরিবর্তিত হয়। সূত্র: $s(t) = A_c[1 + \\mu \\cos(\\omega_m t)]\\cos(\\omega_c t)$

$$P_t = P_c\\left(1 + \\frac{\\mu^2}{2}\\right)$$

| Modulation | কী বদলায় | উদাহরণ |
|---|---|---|
| AM | Amplitude | MW রেডিও |
| FM | Frequency | FM রেডিও |

\`\`\`c
int main() {
    printf("%d", 5 / 2);
    return 0;
}
\`\`\`

- inline \`code\` এবং [উইকিপিডিয়া](https://en.wikipedia.org/wiki/Amplitude_modulation)
- \`<b>\` ট্যাগ লেখা থাকলে দেখাবে: <b>bold</b>

![AM waveform](${IMG})`;

const Q = {
  q: 'নিচের কোনটি একটি **non-linear** data structure?',
  options: ['Array', 'Linked List', 'Tree', 'Stack'],
  answer: 2,
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View className="mb-6">
      <Heading level={2} className="mb-2">{title}</Heading>
      {children}
    </View>
  );
}

export default function ComponentGallery() {
  const [drawer, setDrawer] = useState(false);
  const [modal, setModal] = useState(false);
  const [sheetImg, setSheetImg] = useState(false);
  const [sel, setSel] = useState<number | null>(1);
  const [practice, setPractice] = useState<number | null>(null);
  const [star, setStar] = useState(true);
  const [bar, setBar] = useState(false);
  const [answered, setAnswered] = useState<Set<number>>(new Set([0, 2, 5, 7]));
  const [check, setCheck] = useState(true);
  const [radio, setRadio] = useState('both');
  const [meter, setMeter] = useState(0.62);

  return (
    <Page>
      <Section title="Heading, Muted">
        <Heading testID="cmp-h1">Today's tasks</Heading>
        <Muted testID="cmp-mut">Exams taken 2 · Practised 15 · MCQ revision 4 · Written revision 1 · <B>30</B> days to the exam</Muted>
        <Heading level={2} testID="cmp-h2">By topic (weakest first)</Heading>
        <TextLink href="/">Back to home</TextLink>
      </Section>

      <Band>Exam Section</Band>
      <Grid testID="cmp-grid">
        <Tile testID="cmp-tile" title="Today's IT Model Test" note="50 questions · 40 min" onPress={() => {}} />
        <Tile testID="cmp-tile-done" title="Data Structure" note="312 questions" done onPress={() => {}} />
        <Tile title="Full Model Test (BB AD)" note="100 questions · 100 min" href="/" />
        <Tile title="Exam History (results and progress)" note="12 exams" onPress={() => {}} />
      </Grid>

      <View className="h-6" />
      <Card testID="cmp-card">
        <Row between>
          <View>
            <Heading>Today's tasks</Heading>
            <Muted>Exams taken 0 · Practised 0</Muted>
          </View>
          <Button variant="primary" href="/" testID="cmp-btn-primary">Today (day 3): Class 4 · Database</Button>
        </Row>
      </Card>
      <ScopeHistory count={3} cover={{ total: 93, done: 47, left: 46, wrong: 6 }} onLeft={() => {}} onDelete={() => {}} />
      <ScopeHistory count={2} cover={{ total: 93, done: 93, left: 0 }} onDelete={() => {}} />

      <Section title="Button">
        <Row>
          <Button testID="cmp-btn" onPress={() => {}}>← Previous</Button>
          <Button variant="primary" onPress={() => {}}>Submit</Button>
          <Button variant="danger" testID="cmp-btn-danger" onPress={() => {}}>Delete</Button>
          <Button variant="expl" testID="cmp-btn-expl" onPress={() => {}}>📖 Show explanation</Button>
          <Button variant="ok" onPress={() => {}}>✓ Seen</Button>
          <Button size="sm" onPress={() => {}}>Delete</Button>
          <Button size="xs" onPress={() => {}}>Select all</Button>
          <Button disabled>Next →</Button>
        </Row>
      </Section>

      <Section title="Pill, Chip, Star">
        <Row>
          <Pill testID="cmp-pill">Data Structure</Pill>
          <Pill tone="warn" testID="cmp-pill-warn">⚠ Two sources give different answers, please check</Pill>
          <Pill tone="ok" testID="cmp-pill-ok">You: seen 3× · correct 2× · last: ✓</Pill>
          <Star on={star} onPress={() => setStar(!star)} />
          <Star />
        </Row>
        <View className="mt-2 flex-row flex-wrap">
          <Chip count={12} testID="cmp-chip">Normalization</Chip>
          <Chip count={4} written>Written subtopic</Chip>
        </View>
      </Section>

      <Section title="Table, ProgressBar">
        <Card>
          <Table testID="cmp-table">
            <Tr><Td head>Topic</Td><Td head>Correct</Td><Td head>Progress</Td><Td head del>{' '}</Td></Tr>
            <Tr><Td testID="cmp-td">Database</Td><Td>6/8</Td><Td><ProgressBar value={0.75} testID="cmp-meter" /></Td><Td del><Button size="sm" variant="danger" testID="cmp-btn-del">Delete</Button></Td></Tr>
            <Tr today><Td>Operating System</Td><Td>2/6</Td><Td><ProgressBar value={0.33} /></Td><Td del muted>Today</Td></Tr>
            <Tr><Td>Computer Networks</Td><Td>7/7</Td><Td><ProgressBar value={1} /></Td><Td del>{' '}</Td></Tr>
          </Table>
          <View className="mt-3"><ProgressBar value={meter} /></View>
          <Row className="mt-2"><Button size="sm" onPress={() => setMeter(Math.random())}>Animate</Button></Row>
        </Card>
        <StatTiles items={[
          { value: '42/50', label: 'Score' }, { value: 44, label: 'Correct' }, { value: 2, label: 'Wrong' },
          { value: 4, label: 'Skipped' }, { value: '31:20', label: 'Time' },
        ]} />
      </Section>

      <Section title="QuestionCard">
        <QuestionCard testID="cmp-q" n={1} question={Q.q} options={Q.options} topicLabel="Data Structure"
          starred={star} onToggleStar={() => setStar(!star)}
          selected={sel} onSelect={i => setSel(sel === i ? null : i)} />
        <QuestionCard n={2} question={Q.q} options={Q.options} topicLabel="Data Structure" conflict
          reveal={practice !== null} answer={Q.answer} chosen={practice} locked={practice !== null}
          onSelect={i => setPractice(i)} onToggleStar={() => {}}
          after={practice !== null ? (
            <AnswerBlock letter={LETTERS[Q.answer]} text={Q.options[Q.answer]} onExplain={() => setModal(true)}>
              <Pill tone="ok">You: seen 1× · correct 1× · last: ✓</Pill>
              <Pill>BB AD 2023</Pill>
            </AnswerBlock>
          ) : undefined}>
          {practice !== null && <Row className="mt-2"><Button size="sm" onPress={() => setPractice(null)}>Again</Button></Row>}
        </QuestionCard>
        <QuestionCard testID="cmp-qv" n={3} question="$\\log_2 1024$ এর মান কত?" options={['8', '10', '12', '$2^{10}$']} topicLabel="গণিত ও IQ"
          reveal answer={1} chosen={0}
          after={<AnswerBlock letter={LETTERS[1]} text="10" onExplain={() => setModal(true)}><Pill>BPSC 2022</Pill></AnswerBlock>} />
      </Section>

      <Section title="ExamBar, QuestionNav, BottomBar">
        <ExamBar>
          <Row>
            <Button variant="primary">All</Button><Button>Answered</Button><Button>Unanswered</Button>
          </Row>
          <QuestionNav count={60} done={i => answered.has(i)}
            onJump={i => setAnswered(s => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n; })} />
        </ExamBar>
        <Row className="mt-2"><Button onPress={() => setBar(!bar)} testID="toggle-bar">{bar ? 'Hide bar' : 'Show bar'}</Button></Row>
      </Section>

      <Section title="Markdown">
        <Card testID="cmp-md-card"><Markdown text={MD_SAMPLE} imageSizes={SIZES} /></Card>
        <Image src={IMG} size={[1007, 558]} alt="AM" onPress={() => setSheetImg(true)} />
      </Section>

      <Section title="Details, Input, Check, CourseItem">
        <Details boxed summary={<><Txt b>Database</Txt><Muted>120</Muted><Button size="xs" className="ml-auto">Select all</Button></>}>
          <Muted>Normalization · SQL · Transaction</Muted>
        </Details>
        <Details summary="Model answer" defaultOpen>
          <View className="mt-2.5 rounded-r-lg border-l-[3px] border-blue bg-soft px-3 py-2.5">
            <Markdown variant="expl" text={'**Deadlock**-এর চারটি শর্ত: mutual exclusion, hold and wait, no preemption, circular wait.\n\n```\nwait(S); signal(S);\n```'} />
          </View>
        </Details>
        <Row className="mt-3">
          <Txt>Questions</Txt><Input number defaultValue="25" testID="cmp-input" />
          <Input placeholder="e.g. Bangladesh Bank, BPSC, 2025" className="flex-1" />
        </Row>
        <View className="mt-2"><TextArea placeholder="Your answer or key points (optional)" /></View>
        <View className="mt-2 gap-1">
          <Check checked={check} onChange={setCheck} label="Database (120)" />
          <Check type="radio" checked={radio === 'previous'} onChange={() => setRadio('previous')} label="Previous-year questions only" />
          <Check type="radio" checked={radio === 'both'} onChange={() => setRadio('both')} label="Previous-year + practice" />
        </View>
        <View className="mt-3 overflow-hidden rounded-xl border border-line bg-card">
          <CourseItem title="Class 1 · Computer Fundamentals" note="42:10" done />
          <CourseItem title="Class 2 · Number System" note="38:05" on testID="cmp-citem-on" />
          <CourseItem title="Class 3 · Logic Gate" note="51:00" />
        </View>
      </Section>

      <Section title="Skeleton">
        <SkeletonText lines={2} />
        <View className="h-3" />
        <SkeletonTiles count={3} />
        <View className="h-3" />
        <SkeletonCard />
        <Skeleton width={120} height={20} />
      </Section>

      <Section title="Modal, SettingsDrawer">
        <Row>
          <Button testID="open-modal" onPress={() => setModal(true)}>Explanation modal</Button>
          <Button testID="open-image" onPress={() => setSheetImg(true)}>Image lightbox</Button>
          <Button testID="open-drawer" onPress={() => setDrawer(true)}>Settings drawer</Button>
        </Row>
      </Section>

      <Modal visible={modal} onClose={() => setModal(false)} title="Explanation">
        <Markdown text={MD_SAMPLE} imageSizes={SIZES} />
      </Modal>
      <Modal visible={sheetImg} variant="image" onClose={() => setSheetImg(false)}>
        <Image src={IMG} size={[1007, 558]} maxWidth="94%" />
      </Modal>
      <SettingsDrawer visible={drawer} onClose={() => setDrawer(false)}>
        <Card>
          <Row className="mb-2"><Txt>Per correct answer</Txt><Input number defaultValue="1" /></Row>
          <Row className="mb-2"><Txt>Cut per wrong answer</Txt><Input number defaultValue="0.25" /></Row>
          <Row className="mb-2"><Txt>Target (%)</Txt><Input number defaultValue="50" /></Row>
          <Row><Txt>Time per question (seconds)</Txt><Input number defaultValue="36" /></Row>
          <Muted className="mb-2">Across the site, time = number of questions × these seconds. For example 100 questions × 36s = 60 min. Saving reloads the page so it applies everywhere.</Muted>
          <Txt><B>Question source</B> <Muted>(what the whole site shows and builds exams from)</Muted></Txt>
          <View className="my-2 gap-1">
            <Check type="radio" checked={radio === 'previous'} onChange={() => setRadio('previous')} label="Previous-year questions only" />
            <Check type="radio" checked={radio === 'practice'} onChange={() => setRadio('practice')} label="Practice questions only" />
            <Check type="radio" checked={radio === 'both'} onChange={() => setRadio('both')} label="Previous-year + practice" />
          </View>
          <Button variant="primary" className="mt-2.5">Save</Button>
        </Card>
        <Card>
          <Heading level={2}>Progress backup</Heading>
          <Muted className="mb-2">Download your results, practice, written grades, favourites and settings as one file, or add a file from somewhere else (the local app or another browser).</Muted>
          <Row><Button>Progress export</Button><Button>Progress import</Button></Row>
        </Card>
      </SettingsDrawer>
      {bar && (
        <BottomBar>
          <Timer low>01:42</Timer><Txt>12 / 50</Txt>
          <Button variant="primary">Submit</Button><Button onPress={() => setBar(false)}>Cancel</Button>
        </BottomBar>
      )}
    </Page>
  );
}
