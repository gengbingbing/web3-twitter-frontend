// 推文数据类型
export interface Tweet {
  id: number;
  tweet_id: string;
  author: string;
  content: string;
  url: string;
  created_at: string;
  status: 'pending' | 'filtered' | 'summarized' | 'pushed' | 'ignored';
  summary?: Summary;
}

// AI 摘要类型
export interface Summary {
  summary: string;
  category: 'airdrop' | 'launch' | 'security' | 'partnership' | 'other';
  importance: 'high' | 'medium' | 'low';
}

// 推文查询参数
export interface TweetQueryParams {
  page?: number;
  limit?: number;
  status?: string;
  category?: string;
  search?: string;
  startDate?: string;
  endDate?: string;
}

// 推文列表响应
export interface TweetsResponse {
  data: Tweet[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

// 统计数据类型
export interface Stats {
  today: {
    crawled: number;
    pending: number;
    pushed: number;
  };
  categoryDistribution: Array<{
    category: string;
    count: number;
  }>;
  pushSuccessRate: number;
}

// 趋势数据类型
export interface TrendData {
  crawlTrend: Array<{
    date: string;
    count: number;
  }>;
  categoryTrend: Array<{
    date: string;
    airdrop: number;
    launch: number;
    security: number;
    other: number;
  }>;
}
