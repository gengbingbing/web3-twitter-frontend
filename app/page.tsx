'use client';

import { StatsCard } from '@/components/StatsCard';
import { CategoryChart } from '@/components/CategoryChart';
import { TweetCard } from '@/components/TweetCard';
import { useStats } from '@/hooks/useStats';
import { useTweets } from '@/hooks/useTweets';
import { Activity, Clock, CheckCircle } from 'lucide-react';

export default function HomePage() {
  const { stats, isLoading: statsLoading } = useStats();
  const { tweets, isLoading: tweetsLoading } = useTweets({ limit: 10 });

  if (statsLoading || tweetsLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-2">Web3 Twitter 爬虫监控系统</p>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard
          title="今日爬取"
          value={stats?.today.crawled || 0}
          icon={Activity}
        />
        <StatsCard
          title="待处理"
          value={stats?.today.pending || 0}
          icon={Clock}
        />
        <StatsCard
          title="已推送"
          value={stats?.today.pushed || 0}
          icon={CheckCircle}
        />
      </div>

      {/* 分类分布图 */}
      {stats?.categoryDistribution && (
        <CategoryChart data={stats.categoryDistribution} />
      )}

      {/* 最近推文 */}
      <div>
        <h2 className="text-2xl font-bold mb-4">最近推文</h2>
        <div className="grid grid-cols-1 gap-4">
          {tweets.map((tweet) => (
            <TweetCard key={tweet.id} tweet={tweet} />
          ))}
        </div>
      </div>
    </div>
  );
}
