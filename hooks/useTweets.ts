import useSWR from 'swr';
import type { TweetQueryParams, TweetsResponse } from '@/types';

export function useTweets(params: TweetQueryParams = {}) {
  const queryString = new URLSearchParams(
    Object.entries(params).reduce((acc, [key, value]) => {
      if (value !== undefined && value !== null) {
        acc[key] = String(value);
      }
      return acc;
    }, {} as Record<string, string>)
  ).toString();

  const { data, error, isLoading, mutate } = useSWR<TweetsResponse>(
    `/api/tweets${queryString ? `?${queryString}` : ''}`
  );

  return {
    tweets: data?.data || [],
    pagination: data?.pagination,
    isLoading,
    isError: error,
    mutate,
  };
}
