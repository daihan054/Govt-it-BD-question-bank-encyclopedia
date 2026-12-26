import { Link } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

const LINKS: [string, string][] = [
  ['/', 'হোম'],
  ['/subjects', 'MCQ'],
  ['/written', 'Written'],
  ['/routine', 'রুটিন'],
  ['/course', 'কোর্স'],
  ['/search', 'সার্চ'],
  ['/results', 'Exam History'],
  ['/profile', 'প্রোফাইল'],
];

export function TopBar({ onToggleTheme }: { onToggleTheme: () => void }) {
  return (
    <View className="sticky top-0 z-10 flex-row flex-wrap items-center justify-between gap-2 border-b border-line bg-card px-5 py-2.5">
      <Link href="/" className="font-bn text-lg font-bold text-ink">
        <Text className="rounded-md bg-blue px-1.5 text-white">IT</Text> Live Written &amp; MCQ Test
      </Link>
      <View className="flex-row flex-wrap items-center gap-4">
        {LINKS.map(([href, label]) => (
          <Link key={href} href={href as never} className="font-bn text-blue">{label}</Link>
        ))}
        <Pressable onPress={onToggleTheme} accessibilityLabel="Dark mode"
          className="rounded-lg border border-line bg-card px-3.5 py-1.5 active:opacity-70">
          <Text className="text-ink">◐</Text>
        </Pressable>
      </View>
    </View>
  );
}
