import { useMemo, useState } from 'react';
import { ListPage } from '@/components/ListPage';
import { Pill } from '@/components/Pill';
import { AnswerBlock, LETTERS, QuestionCard } from '@/components/QuestionCard';
import { Row } from '@/components/Row';
import { Heading, Muted } from '@/components/Txt';

type Item = { id: string; q: string; options: string[]; answer: number };

const DATA: Item[] = Array.from({ length: 600 }, (_, i) => ({
  id: `q${i}`,
  q: i % 7 === 0 ? `$2^{${i % 12}}$ এর মান কত? (প্রশ্ন ${i + 1})` : `নিচের কোনটি একটি **non-linear** data structure? (প্রশ্ন ${i + 1})`,
  options: ['Array', 'Linked List', 'Tree', 'Stack'],
  answer: 2,
}));

export default function ListDemo() {
  const [picked, setPicked] = useState<Record<string, number>>({});
  const extra = useMemo(() => picked, [picked]);
  return (
    <ListPage
      data={DATA}
      extraData={extra}
      keyExtractor={it => it.id}
      header={<><Heading>Data Structure: all questions</Heading><Muted>{DATA.length} questions · click an option to see the answer</Muted><Row className="my-2.5"><Pill>FlashList demo</Pill></Row></>}
      footer={<Muted>End</Muted>}
      renderItem={({ item, index }) => {
        const chosen = picked[item.id];
        const done = chosen !== undefined;
        return (
          <QuestionCard testID={`lq${index}`} n={index + 1} question={item.q} options={item.options} topicLabel="Data Structure"
            reveal={done} answer={item.answer} chosen={chosen} locked={done}
            onSelect={i => setPicked(p => ({ ...p, [item.id]: i }))}
            after={done ? <AnswerBlock letter={LETTERS[item.answer]} text={item.options[item.answer]} /> : undefined} />
        );
      }}
    />
  );
}
