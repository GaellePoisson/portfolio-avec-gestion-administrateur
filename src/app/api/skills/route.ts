// src/app/api/skills/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { store } from '@/lib/store';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get('page') ?? '0');
  const pageSize = parseInt(searchParams.get('pageSize') ?? '10');

  const all = store.getSkills();
  const start = page * pageSize;
  const items = all.slice(start, start + pageSize);

  return NextResponse.json({ items, itemCount: all.length });
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const skill = store.createSkill({
      name: data.name ?? '',
      category: data.category ?? 'Autre',
      level: data.level ?? 'Intermédiaire',
    });
    return NextResponse.json(skill, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Erreur création' }, { status: 500 });
  }
}
