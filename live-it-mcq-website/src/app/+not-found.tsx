import { Link } from 'expo-router';
import { Text, View } from 'react-native';
import { Page } from '@/components/Page';

export default function NotFound() {
  return (
    <Page>
    <View className="rounded-xl border border-line bg-card p-4">
      <Text className="font-bn text-lg font-bold text-ink">এই পাতাটা এখনো নতুন সংস্করণে আসেনি</Text>
      <Link href="/" className="mt-2 font-bn text-blue">হোমে ফিরে যান</Link>
    </View>
    </Page>
  );
}
