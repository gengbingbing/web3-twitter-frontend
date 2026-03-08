import { NextResponse } from 'next/server';
import { queryStats } from '@/lib/db';

export async function GET() {
  try {
    const stats = await queryStats();
    return NextResponse.json(stats);
  } catch (error) {
    console.error('Failed to fetch stats:', error);
    return NextResponse.json(
      { error: 'Failed to fetch stats' },
      { status: 500 }
    );
  }
}
