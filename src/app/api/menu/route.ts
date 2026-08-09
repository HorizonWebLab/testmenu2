import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import { Category } from '@/models/Menu';

export const revalidate = 3600; // Revalidate at most every hour

export async function GET() {
  try {
    await dbConnect();
    const categories = await Category.find({}).lean();
    
    return NextResponse.json(
      { categories }, 
      { 
        status: 200,
        headers: {
          'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
        }
      }
    );
  } catch (error) {
    console.error('Error fetching menu:', error);
    return NextResponse.json({ error: 'Failed to fetch menu' }, { status: 500 });
  }
}
