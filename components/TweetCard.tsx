import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Tweet } from '@/types';
import { formatDate, truncateText, getCategoryColor, getStatusColor } from '@/lib/utils';
import { ExternalLink } from 'lucide-react';

interface TweetCardProps {
  tweet: Tweet;
}

export function TweetCard({ tweet }: TweetCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg font-bold">@{tweet.author}</CardTitle>
            <p className="text-sm text-gray-500 mt-1">{formatDate(tweet.created_at)}</p>
          </div>
          <div className="flex gap-2">
            <Badge variant="default" className={getStatusColor(tweet.status)}>
              {tweet.status}
            </Badge>
            {tweet.summary && (
              <Badge variant="default" className={getCategoryColor(tweet.summary.category)}>
                {tweet.summary.category}
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-gray-700 mb-4">{truncateText(tweet.content, 200)}</p>
        
        {tweet.summary && (
          <div className="bg-blue-50 rounded-lg p-3 mb-4">
            <p className="text-sm font-semibold text-blue-900 mb-1">AI 摘要</p>
            <p className="text-sm text-blue-800">{tweet.summary.summary}</p>
            <Badge variant="default" className="mt-2 bg-blue-200 text-blue-900">
              重要性: {tweet.summary.importance}
            </Badge>
          </div>
        )}
        
        <a
          href={tweet.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center text-sm text-blue-600 hover:text-blue-800"
        >
          查看原推文 <ExternalLink className="ml-1 h-4 w-4" />
        </a>
      </CardContent>
    </Card>
  );
}
