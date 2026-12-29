import { useLocalSearchParams } from 'expo-router';
import { HandnoteRoute } from '@/features/content/routes';

export default function Handnote() {
  const { group, id } = useLocalSearchParams<{ group: string; id: string }>();
  return <HandnoteRoute group={group} id={id} />;
}
