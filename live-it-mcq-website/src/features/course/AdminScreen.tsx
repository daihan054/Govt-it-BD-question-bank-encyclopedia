import { useCallback, useEffect, useState } from 'react';
import { View } from 'react-native';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { TextArea } from '@/components/Input';
import { Page } from '@/components/Page';
import { Row } from '@/components/Row';
import { Heading, Muted, Txt } from '@/components/Txt';
import { ADMIN_UID } from '@/state/sync/firebaseConfig';
import {
  grantCourse,
  listCourseRequests,
  parseCourseVideos,
  rejectCourseRequest,
  revokeCourse,
  saveCourseVideos,
  useCourseAccess,
  type CourseRequest,
} from './access';

const errText = (e: unknown) => String((e as Error)?.message || e).slice(0, 200);

const when = (at: number) => (at ? new Date(at).toLocaleString() : '');

function NotFound({ uid }: { uid?: string }) {
  return (
    <Page>
      <Card testID="admin-none">
        <Txt b size="text-lg">This page doesn't exist</Txt>
        {!ADMIN_UID && uid ? (
          <Muted testID="admin-own-uid" selectable>Your uid: {uid}</Muted>
        ) : null}
      </Card>
    </Page>
  );
}

function Requests() {
  const [rows, setRows] = useState<CourseRequest[] | null>(null);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState('');

  const load = useCallback(() => {
    setMsg('');
    listCourseRequests().then(setRows, e => {
      setRows([]);
      setMsg('Could not load: ' + errText(e));
    });
  }, []);

  useEffect(load, [load]);

  const run = (uid: string, job: (uid: string) => Promise<void>) => {
    setBusy(uid);
    job(uid).then(
      () => {
        setBusy('');
        load();
      },
      e => {
        setBusy('');
        setMsg('Failed: ' + errText(e));
      },
    );
  };

  return (
    <Card testID="admin-requests">
      <Row between>
        <Heading level={2}>Course requests</Heading>
        <Button className="min-h-[44px] justify-center" size="sm" onPress={load} testID="admin-reload">Reload</Button>
      </Row>
      <Muted>The email is the requester's verified Google email (the Firestore rules check it); the name is not checked.</Muted>
      {msg ? <Txt tone="text-no">{msg}</Txt> : null}
      {rows === null ? <Muted>Loading...</Muted> : null}
      {rows && !rows.length ? <Muted>No requests</Muted> : null}
      {rows?.map(r => (
        <View key={r.uid} className="mt-2 gap-1 border-t border-line pt-2" testID="admin-request">
          <Row between>
            <Txt b selectable testID="admin-request-email">{r.email || '(no email)'}</Txt>
            <Txt size="text-[0.85rem]" tone={r.granted ? 'text-ok' : 'text-mut'} testID="admin-request-badge">
              {r.granted ? 'Approved' : 'Pending'}
            </Txt>
          </Row>
          {r.name ? <Muted selectable testID="admin-request-name">{'Name (as typed): ' + r.name}</Muted> : null}
          <Muted selectable>{when(r.at)}{when(r.at) ? ' · ' : ''}{r.uid}</Muted>
          <Row>
            {r.granted ? (
              <Button className="min-h-[44px] justify-center" size="sm" variant="danger" disabled={busy === r.uid} onPress={() => run(r.uid, revokeCourse)} testID="admin-revoke">
                Revoke
              </Button>
            ) : (
              <Button className="min-h-[44px] justify-center" size="sm" variant="ok" disabled={busy === r.uid} onPress={() => run(r.uid, grantCourse)} testID="admin-approve">
                Approve
              </Button>
            )}
            <Button className="min-h-[44px] justify-center" size="sm" disabled={busy === r.uid} onPress={() => run(r.uid, rejectCourseRequest)} testID="admin-reject">
              Delete
            </Button>
          </Row>
        </View>
      ))}
    </Card>
  );
}

function VideoList({ initial }: { initial: string }) {
  const [text, setText] = useState(initial);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const save = () => {
    const p = parseCourseVideos(text);
    if (!p.ok) return setMsg({ ok: false, text: 'Error: ' + p.error });
    setBusy(true);
    saveCourseVideos(p.videos).then(
      () => {
        setBusy(false);
        setMsg({ ok: true, text: `Saved: ${p.count} video id${p.count === 1 ? '' : 's'}` });
      },
      e => {
        setBusy(false);
        setMsg({ ok: false, text: 'Could not save: ' + errText(e) });
      },
    );
  };

  return (
    <Card testID="admin-videos">
      <Heading level={2}>Video list</Heading>
      <Muted>{'JSON: DRIVE (class number → Google Drive file id), optional VIDEO_BASE (text); an old YT_IDS entry is ignored'}</Muted>
      <TextArea rows={10} value={text} onChangeText={setText} autoCapitalize="none" autoCorrect={false} spellCheck={false}
        className="mt-2 font-mono text-[0.85rem]" accessibilityLabel="Video list (JSON)" testID="admin-videos-input" />
      <Row className="mt-2">
        <Button className="min-h-[44px] justify-center" variant="primary" disabled={busy} onPress={save} testID="admin-videos-save">Save</Button>
      </Row>
      {msg ? <Txt tone={msg.ok ? 'text-ok' : 'text-no'} testID="admin-videos-msg">{msg.text}</Txt> : null}
    </Card>
  );
}

/** /admin: the owner approves course requests and saves the video list; anyone else sees "not found" */
export function AdminScreen() {
  const acc = useCourseAccess();
  if (acc.status === 'loading') return <Page><Muted>Loading...</Muted></Page>;
  if (!acc.isAdmin) return <NotFound uid={acc.uid} />;
  return (
    <Page>
      <View testID="admin">
        <Heading>Admin</Heading>
        <Requests />
        <VideoList initial={acc.videos ? JSON.stringify(acc.videos, null, 1) : ''} />
      </View>
    </Page>
  );
}
