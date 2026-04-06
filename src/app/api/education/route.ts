// src/app/api/education/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { store } from '@/lib/store';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get('page') ?? '0');
  const pageSize = parseInt(searchParams.get('pageSize') ?? '10');

  const all = store.getEducation();
  const start = page * pageSize;
  const items = all.slice(start, start + pageSize);

  return NextResponse.json({ items, itemCount: all.length });
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const edu = store.createEducation({
      school: data.school ?? '',
      degree: data.degree ?? '',
      field: data.field ?? '',
      startDate: data.startDate ?? '',
      endDate: data.endDate ?? '',
    });
    return NextResponse.json(edu, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Erreur création' }, { status: 500 });
  }
}
