import { useQuery } from '@tanstack/react-query';
import {
  loadAnswers, loadExams, loadExplanations, loadHandnote, loadIds, loadImageSizes, loadIndex, loadInfoPanel, loadJobs, loadPool,
  loadSearchIndex, loadSuggestion, loadTopicMcq, loadViva, loadWrittenTopic,
} from './loaders';

export { fetchAllMcq, fetchAllWritten, fetchTopics, fetchWrittenTopics, imageSize } from './loaders';

export const dataKeys = {
  index: ['data', 'index'] as const,
  ids: ['data', 'ids'] as const,
  mcq: (topic: string) => ['data', 'mcq', topic] as const,
  explanations: (topic: string) => ['data', 'explanations', topic] as const,
  search: ['data', 'search'] as const,
  written: (topic: string) => ['data', 'written', topic] as const,
  answers: (topic: string) => ['data', 'answers', topic] as const,
  handnote: (id: string) => ['data', 'handnote', id] as const,
  suggestion: (id: string) => ['data', 'suggestion', id] as const,
  viva: (id: string) => ['data', 'viva', id] as const,
  exams: ['data', 'exams'] as const,
  jobs: ['data', 'jobs'] as const,
  pool: ['data', 'pool'] as const,
  images: ['data', 'images'] as const,
  info: ['data', 'info'] as const,
};

const STATIC = { staleTime: Infinity, gcTime: Infinity } as const;

export const useIndex = () => useQuery({ queryKey: dataKeys.index, queryFn: loadIndex, ...STATIC });
export const useIds = () => useQuery({ queryKey: dataKeys.ids, queryFn: loadIds, ...STATIC });
export const useSearchIndex = () => useQuery({ queryKey: dataKeys.search, queryFn: loadSearchIndex, ...STATIC });
export const useExams = () => useQuery({ queryKey: dataKeys.exams, queryFn: loadExams, ...STATIC });
export const useJobs = () => useQuery({ queryKey: dataKeys.jobs, queryFn: loadJobs, ...STATIC });
export const usePool = () => useQuery({ queryKey: dataKeys.pool, queryFn: loadPool, ...STATIC });
export const useImageSizes = () => useQuery({ queryKey: dataKeys.images, queryFn: loadImageSizes, ...STATIC });
export const useInfoPanel = () => useQuery({ queryKey: dataKeys.info, queryFn: loadInfoPanel, ...STATIC });

/* The per-topic / per-document hooks wait (status 'pending', fetchStatus 'idle') while the key is undefined or ''. */
export const useTopicMcq = (topic: string | undefined) =>
  useQuery({ queryKey: dataKeys.mcq(topic ?? ''), queryFn: () => loadTopicMcq(topic!), enabled: !!topic, ...STATIC });
export const useExplanations = (topic: string | undefined) =>
  useQuery({ queryKey: dataKeys.explanations(topic ?? ''), queryFn: () => loadExplanations(topic!), enabled: !!topic, ...STATIC });
export const useWrittenTopic = (topic: string | undefined) =>
  useQuery({ queryKey: dataKeys.written(topic ?? ''), queryFn: () => loadWrittenTopic(topic!), enabled: !!topic, ...STATIC });
export const useAnswers = (topic: string | undefined) =>
  useQuery({ queryKey: dataKeys.answers(topic ?? ''), queryFn: () => loadAnswers(topic!), enabled: !!topic, ...STATIC });
export const useHandnote = (id: string | undefined) =>
  useQuery({ queryKey: dataKeys.handnote(id ?? ''), queryFn: () => loadHandnote(id!), enabled: !!id, ...STATIC });
export const useSuggestion = (id: string | undefined) =>
  useQuery({ queryKey: dataKeys.suggestion(id ?? ''), queryFn: () => loadSuggestion(id!), enabled: !!id, ...STATIC });
export const useViva = (id: string | undefined) =>
  useQuery({ queryKey: dataKeys.viva(id ?? ''), queryFn: () => loadViva(id!), enabled: !!id, ...STATIC });
