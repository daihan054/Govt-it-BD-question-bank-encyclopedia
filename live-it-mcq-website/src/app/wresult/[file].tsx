import { useLocalSearchParams } from 'expo-router';
import { WrittenResult } from '@/features/written/ExamScreens';

export default function Screen() {
  const { file } = useLocalSearchParams<{ file: string }>();
  return <WrittenResult file={file} />;
}
