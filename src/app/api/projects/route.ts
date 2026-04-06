// src/app/api/projects/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { store } from '@/lib/store';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get('page') ?? '0');
  const pageSize = parseInt(searchParams.get('pageSize') ?? '10');

  const all = store.getProjects();
  const start = page * pageSize;
  const items = all.slice(start, start + pageSize);

  return NextResponse.json({ items, itemCount: all.length });
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const project = store.createProject({
      title: data.title ?? '',
      description: data.description ?? '',
      technologies: data.technologies ?? '',
      link: data.link ?? '',
      year: Number(data.year) || new Date().getFullYear(),
      featured: Boolean(data.featured),
    });
    return NextResponse.json(project, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Erreur création' }, { status: 500 });
  }
}
