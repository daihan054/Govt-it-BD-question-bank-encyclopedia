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
        <H1>তথ্য প্যানেল</H1>
        <SkeletonText lines={5} className="mt-4" />
      </Page>
    );
  }
  return (
    <Page>
      <H1>
        তথ্য প্যানেল <Text className="text-[0.78rem] text-mut">(Dynamic Info)</Text>
      </H1>
      <P>
        LiveMCQ-র Dynamic Info Panel-এর মতো — কারেন্ট অ্যাফেয়ার্স ও দ্রুত বদলানো তথ্য এক জায়গায়। নিচের অংশ তুমি নিজে <Text className="font-mono text-[0.92em]">live-it-mcq-website/info-panel.md</Text> এডিট করে রাখবে (Rule 2 মেনে — নেট থেকে যাচাই করা তথ্য)।
      </P>
      <Details boxed defaultOpen summary={<Txt b className="py-1">🆕 সম্প্রতি bank-এ আসা পরীক্ষা</Txt>} testID="info-recent">
        <View className="ml-[18px]">
          {recent.length ? recent.map(([n, count]) => (
            <View key={n} className="relative">
              <Txt className="absolute -left-[14px] top-0">•</Txt>
              <Txt>
              <Link href={`/job/${encodeURIComponent(n)}` as Href} className="text-blue">{n}</Link>
              {' '}<Text className="text-[0.9rem] text-mut">{count} টি</Text>
              </Txt>
            </View>
          )) : <P>নেই</P>}
        </View>
      </Details>
      {sections.length ? sections.map((s, i) => <Section key={i} title={'title' in s ? s.title : undefined} body={s.body} />)
        : <Card><P>info-panel.md এখনো খালি। ওটা এডিট করে Bangladesh / International / সম্প্রতি পরিবর্তিত তথ্য যোগ করো — এখানে collapsible সেকশন হয়ে দেখাবে।</P></Card>}
    </Page>
  );
}
