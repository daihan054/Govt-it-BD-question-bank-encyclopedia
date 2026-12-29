import { v3WJob } from '@/lib/v3paths';
import { JobsList } from '@/features/v3/JobsList';

export default function Screen() {
  return <JobsList kind="written" hrefOf={v3WJob} />;
}
