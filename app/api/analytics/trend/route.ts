import { NextRequest, NextResponse } from 'next/server';
import { queryTrend } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const days = searchParams.get('days') ? Number(searchParams.get('days')) : 7;
    
    const trendData = await queryTrend(days);
    return NextResponse.json(trendData);
  } catch (error) {
    console.error('Failed to fetch trend data:', error);
    return NextResponse.json(
      { error: 'Failed to fetch trend data' },
      { status: 500 }
    );
  }
}
