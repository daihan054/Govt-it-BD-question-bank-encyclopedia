import { v3McqJob } from '@/lib/v3paths';
import { JobsList } from '@/features/v3/JobsList';

export default function McqJobs() {
  return <JobsList kind="mcq" hrefOf={v3McqJob} />;
}
