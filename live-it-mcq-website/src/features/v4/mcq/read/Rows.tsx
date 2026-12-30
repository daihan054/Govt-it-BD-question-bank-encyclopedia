import type { ReactElement } from 'react';
import { Grid } from '@/components/Grid';
import { ListGroup, useDesktop } from '../../kit';

/* one list on a phone; on desktop each row is its own card, in two columns when there is room (as Written Reading mode).
   first: a row kept full width above the columns ("All questions") */
export function Rows({ first, children }: { first?: ReactElement; children: ReactElement[] }) {
  const desk = useDesktop();
  if (!desk) return <ListGroup>{first}{children}</ListGroup>;
  return (
    <>
      {first ? <ListGroup className="mb-3">{first}</ListGroup> : null}
      <Grid min={400}>{children.map(c => <ListGroup key={c.key}>{c}</ListGroup>)}</Grid>
    </>
  );
}
