import useSWR from 'swr';
import type { Stats } from '@/types';

export function useStats() {
  const { data, error, isLoading } = useSWR<Stats>('/api/stats');

  return {
    stats: data,
    isLoading,
    isError: error,
  };
}
