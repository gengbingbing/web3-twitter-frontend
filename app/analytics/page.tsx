'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAnalytics } from '@/hooks/useAnalytics';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function AnalyticsPage() {
  const { trendData, isLoading } = useAnalytics(7);

  if (isLoading) {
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
        <h1 className="text-3xl font-bold text-gray-900">数据分析</h1>
        <p className="text-gray-500 mt-2">查看爬虫系统的数据趋势</p>
      </div>

      {/* 爬取趋势 */}
      <Card>
        <CardHeader>
          <CardTitle>爬取趋势 (最近 7 天)</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trendData?.crawlTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="count" stroke="#3B82F6" strokeWidth={2} name="爬取数量" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* 分类趋势 */}
      <Card>
        <CardHeader>
          <CardTitle>分类趋势 (最近 7 天)</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={trendData?.categoryTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="airdrop" fill="#10B981" name="Airdrop" />
              <Bar dataKey="launch" fill="#F59E0B" name="Launch" />
              <Bar dataKey="security" fill="#EF4444" name="Security" />
              <Bar dataKey="other" fill="#6B7280" name="Other" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
