import useSWR from 'swr';
import type { TrendData } from '@/types';

export function useAnalytics(days: number = 7) {
  const { data, error, isLoading } = useSWR<TrendData>(
    `/api/analytics/trend?days=${days}`
  );

  return {
    trendData: data,
    isLoading,
    isError: error,
  };
}
