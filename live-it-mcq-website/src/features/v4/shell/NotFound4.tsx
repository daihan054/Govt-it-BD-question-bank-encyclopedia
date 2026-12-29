import { View } from 'react-native';
import { Btn } from '../kit/Btn';
import { COPY } from '../kit/copy';
import { Title } from '../kit/T';
import { V4_HOME } from '@/lib/v4paths';

/* an unknown /v4 path */
export function NotFound4() {
  return (
    <View className="gap-3 rounded-xl border border-line bg-card p-5" testID="v4-notfound">
      <Title level={1}>{COPY.notFound}</Title>
      <Btn href={V4_HOME} variant="primary" icon="home">{COPY.backHome}</Btn>
    </View>
  );
}
