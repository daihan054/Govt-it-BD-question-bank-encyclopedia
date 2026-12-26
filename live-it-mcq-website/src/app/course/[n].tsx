import { useLocalSearchParams } from 'expo-router';
import { CourseScreen } from '@/features/course/CourseScreen';

export default function CourseClass() {
  const { n } = useLocalSearchParams<{ n: string }>();
  return <CourseScreen n={n} />;
}
