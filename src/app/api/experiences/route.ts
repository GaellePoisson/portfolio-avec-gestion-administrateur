// src/app/api/experiences/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { store } from '@/lib/store';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get('page') ?? '0');
  const pageSize = parseInt(searchParams.get('pageSize') ?? '10');

  const all = store.getExperiences();
  const start = page * pageSize;
  const items = all.slice(start, start + pageSize);

  return NextResponse.json({ items, itemCount: all.length });
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const exp = store.createExperience({
      company: data.company ?? '',
      role: data.role ?? '',
      description: data.description ?? '',
      startDate: data.startDate ?? '',
      endDate: data.endDate ?? '',
      current: Boolean(data.current),
    });
    return NextResponse.json(exp, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Erreur création' }, { status: 500 });
  }
}
