import { Link, type Href } from 'expo-router';
import { useMemo } from 'react';
import { Text, View } from 'react-native';
import { Card } from '@/components/Card';
import { Details } from '@/components/Details';
import { Markdown } from '@/components/Markdown';
import { Page } from '@/components/Page';
import { SkeletonText } from '@/components/Skeleton';
import { Txt } from '@/components/Txt';
import { useIds, useInfoPanel, useJobs } from '@/data/queries';
import { useSettings } from '@/state/store';
import { H1, P } from './text';
import { parseInfo, recentExams } from './info';
import { useTextSizes } from './LongMarkdown';

function Section({ title, body }: { title?: string; body: string }) {
  const sizes = useTextSizes(body);
  if (title === undefined) return <Markdown text={body} imageSizes={sizes} />;
  return (
    <Details boxed summary={<Txt b className="py-1">{title}</Txt>} testID="info-section">
      <Markdown text={body} imageSizes={sizes} />
    </Details>
  );
}

export function InfoScreen() {
  const info = useInfoPanel();
  const jobs = useJobs().data, ids = useIds().data;
  const { questionSource } = useSettings();
  const recent = useMemo(() => (jobs && ids ? recentExams(jobs, ids, questionSource) : null), [jobs, ids, questionSource]);
  const sections = useMemo(() => parseInfo(info.data ?? ''), [info.data]);

  if (info.isPending || !recent) {
    return (
      <Page>
        <H1>Info panel</H1>
        <SkeletonText lines={5} className="mt-4" />
      </Page>
    );
  }
  return (
    <Page>
      <H1>
        Info panel <Text className="text-[0.78rem] text-mut">(Dynamic Info)</Text>
      </H1>
      <P>
        Like LiveMCQ's Dynamic Info Panel — current affairs and fast-changing facts in one place. You keep the part below up to date by editing <Text className="font-mono text-[0.92em]">live-it-mcq-website/info-panel.md</Text> yourself (following Rule 2 — facts checked online).
      </P>
      <Details boxed defaultOpen summary={<Txt b className="py-1">🆕 Exams recently added to the bank</Txt>} testID="info-recent">
        <View className="ml-[18px]">
          {recent.length ? recent.map(([n, count]) => (
            <View key={n} className="relative">
              <Txt className="absolute -left-[14px] top-0">•</Txt>
              <Txt>
              <Link href={`/job/${encodeURIComponent(n)}` as Href} className="text-blue">{n}</Link>
              {' '}<Text className="text-[0.9rem] text-mut">{count}</Text>
              </Txt>
            </View>
          )) : <P>None</P>}
        </View>
      </Details>
      {sections.length ? sections.map((s, i) => <Section key={i} title={'title' in s ? s.title : undefined} body={s.body} />)
        : <Card><P>info-panel.md is still empty. Edit it to add Bangladesh / International / recently changed facts — they will show here as collapsible sections.</P></Card>}
    </Page>
  );
}
