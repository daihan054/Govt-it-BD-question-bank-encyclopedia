import { useRef } from 'react';
import { Platform } from 'react-native';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Row } from '@/components/Row';
import { Heading, Muted } from '@/components/Txt';
import { cleanProgress, importDeletes, MAX_IMPORT_CHARS } from '@/state/clean';
import { ask, tell } from '@/state/dialog';
import { MSG } from '@/state/messages';
import { downloadProgress, progressStore, useProgress } from '@/state/store';

export async function importProgressFile(file: Blob): Promise<void> {
  /* a character takes at most 4 bytes in UTF-8: a bigger file cannot be under the import limit */
  if (file.size > MAX_IMPORT_CHARS * 4) {
    await tell({ title: 'Import failed', message: MSG.importBadFile });
    return;
  }
  const text = await file.text();
  let incoming = null;
  try {
    incoming = text.length > MAX_IMPORT_CHARS ? null : cleanProgress(JSON.parse(text));
  } catch (e) {
    incoming = null;
  }
  const n = importDeletes(progressStore.getState(), incoming);
  if (n && !(await ask({ title: 'Import this file?', message: MSG.importDeletes(n), ok: 'Import anyway', danger: true }))) return;
  const outcome = await progressStore.getState().importProgress(text);
  if (outcome === 'ok') await tell(MSG.importOk);
  else if (outcome === 'bad-file') await tell({ title: 'Import failed', message: MSG.importBadFile });
}

export function ProgressBackup() {
  const local = useProgress(s => s.mode) === 'local';
  const input = useRef<HTMLInputElement>(null);
  return (
    <Card testID="backup">
      <Heading level={2}>Progress backup</Heading>
      <Muted>
        Download your results, practice, written grades, favourites and settings as one file, or add a file from elsewhere (the local app / another browser).
        {local ? '' : ' When you sign in with Google, these are saved to your account automatically.'}
      </Muted>
      <Row gap="gap-x-1 gap-y-0">
        <Button onPress={downloadProgress} testID="exp">Progress export</Button>
        <Button onPress={() => input.current?.click()} testID="imp-btn">Progress import</Button>
        {Platform.OS === 'web' && (
          <input ref={input} type="file" accept="application/json" hidden data-testid="imp"
            onChange={e => {
              const file = e.target.files?.[0];
              e.target.value = '';
              if (file) importProgressFile(file);
            }} />
        )}
      </Row>
    </Card>
  );
}
