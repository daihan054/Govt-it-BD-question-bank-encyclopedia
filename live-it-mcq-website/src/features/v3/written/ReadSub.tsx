import type { Href } from 'expo-router';
import { Button } from '@/components/Button';
import { Row } from '@/components/Row';
import { useAnswers } from '@/data/queries';
import { tn } from '@/lib/bn';
import { v3WCare } from '@/lib/v3paths';
import { wSubName } from '@/lib/wcover';
import { useWrittenSub } from './data';
import { ReadList } from './ReadList';

/* /v3/written/read/<topic>/<sub>: a subtopic in reading mode */
export function V3WReadSub({ topic, sub }: { topic: string; sub: string }) {
  const list = useWrittenSub(topic, sub);
  const answers = useAnswers(list && list.length ? topic : undefined);
  const ready = !!list && (!list.length || answers.isSuccess || answers.isError);
  return (
    <ReadList key={topic + '\u0000' + sub} title={`${tn(topic)} — ${wSubName(sub)}`} list={list} answers={ready ? answers.data ?? {} : undefined}
      top={list && list.length ? (
        <Row className="my-2.5"><Button href={v3WCare(topic, sub) as Href} testID="v3w-care">Subject Care: take an exam on these</Button></Row>
      ) : undefined} />
  );
}
