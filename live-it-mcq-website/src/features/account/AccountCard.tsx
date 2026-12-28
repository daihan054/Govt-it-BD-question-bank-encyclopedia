import { useEffect, useState } from 'react';
import { Image, View } from 'react-native';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Input } from '@/components/Input';
import { Row } from '@/components/Row';
import { Muted, Txt } from '@/components/Txt';
import { progressStore } from '@/state/store';
import type { Account } from '@/state/sync/types';
import { toggleSignIn } from '@/state/useSync';

export const displayName = (profileName: string | undefined, acc: Account, local: boolean): string =>
  profileName || acc.name || (local ? 'Local user' : 'Guest user');

export const accountStatus = (acc: Account): string =>
  (acc.email || '') + (acc.syncing ? ' · syncing to cloud…' : acc.ok === false ? ' · ⚠️ cloud sync failed' : ' · progress is saved to the cloud');

export function Avatar({ acc, name }: { acc: Account; name: string }) {
  if (acc.signedIn && acc.photo) {
    return <Image source={{ uri: acc.photo }} accessibilityLabel="" testID="avatar" style={{ width: 64, height: 64, borderRadius: 32 }} />;
  }
  return (
    <View testID="avatar" className="h-16 w-16 shrink-0 items-center justify-center rounded-full bg-blue">
      <Txt b size="text-[1.6rem]" tone="text-white">{(name || '?').trim().charAt(0).toUpperCase() || '?'}</Txt>
    </View>
  );
}

function NameField({ name }: { name: string }) {
  const [value, setValue] = useState(name);
  useEffect(() => setValue(name), [name]);
  const save = () => progressStore.getState().saveSettings({ profileName: value.trim() });
  return (
    <Row gap="gap-1">
      <Row gap="gap-1.5" className="max-w-full">
        <Txt>Name</Txt>
        <Input value={value} onChangeText={setValue} testID="pname" className="max-w-[260px]" />
      </Row>
      <Button onPress={save} testID="psave">Save</Button>
    </Row>
  );
}

export function AccountCard({ acc, name }: { acc: Account; name: string }) {
  return (
    <Card className="flex-row flex-wrap items-start gap-4" testID="account-card">
      <Avatar acc={acc} name={name} />
      <View className="min-w-[200px] flex-1">
        <NameField name={name} />
        {acc.signedIn ? (
          <>
            <Muted testID="account-status">{accountStatus(acc)}</Muted>
            <View><Button onPress={toggleSignIn} testID="ptoggle">Sign out</Button></View>
          </>
        ) : (
          <>
            <Muted>Sign in with Google to save your progress to your account in the cloud and see it on other devices.</Muted>
            <View><Button variant="primary" onPress={toggleSignIn} testID="ptoggle">Sign in with Google</Button></View>
          </>
        )}
      </View>
    </Card>
  );
}

export function LocalNameCard({ name }: { name: string }) {
  return (
    <Card testID="local-name">
      <NameField name={name} />
      <Muted>This is saved on this computer only.</Muted>
    </Card>
  );
}
