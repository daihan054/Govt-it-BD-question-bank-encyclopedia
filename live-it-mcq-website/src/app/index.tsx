import { Text, View } from 'react-native';
import { Page } from '@/components/Page';

export default function Home() {
  return (
    <Page>
    <View className="rounded-xl border border-line bg-card p-4">
      <Text className="font-bn text-xl font-bold text-ink">নতুন সংস্করণ তৈরি হচ্ছে</Text>
      <Text className="mt-1.5 font-bn text-sm text-mut">
        এটা সাইটের নতুন সংস্করণের প্রথম ধাপ। পুরনো সাইট আগের ঠিকানাতেই চালু আছে।
      </Text>
    </View>
    </Page>
  );
}
