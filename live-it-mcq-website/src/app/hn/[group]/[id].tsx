import { useLocalSearchParams } from 'expo-router';
import { HandnoteScreen } from '@/features/content/screens';

export default function Handnote() {
  const { group, id } = useLocalSearchParams<{ group: string; id: string }>();
  return <HandnoteScreen group={group} id={id} />;
}
