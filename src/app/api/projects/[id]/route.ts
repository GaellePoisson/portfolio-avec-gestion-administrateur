// src/app/api/projects/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { store } from '@/lib/store';

export async function GET(_: NextRequest, { params }: { params: { id: string } }) {
  const project = store.getProject(Number(params.id));
  if (!project) return NextResponse.json({ error: 'Non trouvé' }, { status: 404 });
  return NextResponse.json(project);
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const data = await request.json();
    const updated = store.updateProject(Number(params.id), {
      title: data.title,
      description: data.description,
      technologies: data.technologies,
      link: data.link,
      year: data.year !== undefined ? Number(data.year) : undefined,
      featured: data.featured !== undefined ? Boolean(data.featured) : undefined,
    });
    if (!updated) return NextResponse.json({ error: 'Non trouvé' }, { status: 404 });
    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: 'Erreur mise à jour' }, { status: 500 });
  }
}

export async function DELETE(_: NextRequest, { params }: { params: { id: string } }) {
  store.deleteProject(Number(params.id));
  return NextResponse.json({ success: true });
}
