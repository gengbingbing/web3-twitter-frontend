import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}

export function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    airdrop: 'bg-green-500',
    launch: 'bg-orange-500',
    security: 'bg-red-500',
    partnership: 'bg-purple-500',
    other: 'bg-gray-500',
  };
  return colors[category] || colors.other;
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    pending: 'bg-yellow-500',
    filtered: 'bg-blue-500',
    summarized: 'bg-indigo-500',
    pushed: 'bg-green-500',
    ignored: 'bg-gray-500',
  };
  return colors[status] || colors.pending;
}
