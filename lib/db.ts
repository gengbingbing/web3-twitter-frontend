import type { Tweet, Stats, TrendData, TweetQueryParams } from '@/types';

// 模拟数据 - 实际项目中应该连接 PostgreSQL
const mockTweets: Tweet[] = [
  {
    id: 1,
    tweet_id: '1234567890',
    author: 'VitalikButerin',
    content: 'Excited to announce the new Ethereum upgrade! #ETH #Blockchain',
    url: 'https://twitter.com/VitalikButerin/status/1234567890',
    created_at: new Date().toISOString(),
    status: 'pushed',
    summary: {
      summary: 'Vitalik 宣布以太坊新升级',
      category: 'launch',
      importance: 'high',
    },
  },
  {
    id: 2,
    tweet_id: '1234567891',
    author: 'arbitrum',
    content: 'Airdrop alert! Claim your ARB tokens now. #Airdrop #Arbitrum',
    url: 'https://twitter.com/arbitrum/status/1234567891',
    created_at: new Date(Date.now() - 3600000).toISOString(),
    status: 'pushed',
    summary: {
      summary: 'Arbitrum 空投开始',
      category: 'airdrop',
      importance: 'high',
    },
  },
  {
    id: 3,
    tweet_id: '1234567892',
    author: 'Uniswap',
    content: 'Security audit completed by CertiK. All systems secure. #Security',
    url: 'https://twitter.com/Uniswap/status/1234567892',
    created_at: new Date(Date.now() - 7200000).toISOString(),
    status: 'pushed',
    summary: {
      summary: 'Uniswap 完成安全审计',
      category: 'security',
      importance: 'medium',
    },
  },
];

export async function queryTweets(params: TweetQueryParams): Promise<{
  data: Tweet[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}> {
  const page = params.page || 1;
  const limit = params.limit || 20;
  
  // 模拟筛选
  let filtered = [...mockTweets];
  
  if (params.status) {
    filtered = filtered.filter((t) => t.status === params.status);
  }
  
  if (params.category) {
    filtered = filtered.filter((t) => t.summary?.category === params.category);
  }
  
  if (params.search) {
    const search = params.search.toLowerCase();
    filtered = filtered.filter(
      (t) =>
        t.content.toLowerCase().includes(search) ||
        t.author.toLowerCase().includes(search)
    );
  }
  
  const total = filtered.length;
  const start = (page - 1) * limit;
  const end = start + limit;
  const data = filtered.slice(start, end);
  
  return {
    data,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
}

export async function queryStats(): Promise<Stats> {
  return {
    today: {
      crawled: 156,
      pending: 23,
      pushed: 133,
    },
    categoryDistribution: [
      { category: 'airdrop', count: 45 },
      { category: 'launch', count: 38 },
      { category: 'security', count: 28 },
      { category: 'partnership', count: 22 },
      { category: 'other', count: 23 },
    ],
    pushSuccessRate: 95.5,
  };
}

export async function queryTrend(days: number = 7): Promise<TrendData> {
  const dates = Array.from({ length: days }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (days - 1 - i));
    return date.toISOString().split('T')[0];
  });
  
  return {
    crawlTrend: dates.map((date, i) => ({
      date,
      count: Math.floor(Math.random() * 50) + 100,
    })),
    categoryTrend: dates.map((date) => ({
      date,
      airdrop: Math.floor(Math.random() * 20) + 30,
      launch: Math.floor(Math.random() * 20) + 25,
      security: Math.floor(Math.random() * 15) + 20,
      other: Math.floor(Math.random() * 15) + 15,
    })),
  };
}
