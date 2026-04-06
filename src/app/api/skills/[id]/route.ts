// src/app/api/skills/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { store } from '@/lib/store';

export async function GET(_: NextRequest, { params }: { params: { id: string } }) {
  const skill = store.getSkill(Number(params.id));
  if (!skill) return NextResponse.json({ error: 'Non trouvé' }, { status: 404 });
  return NextResponse.json(skill);
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const data = await request.json();
    const updated = store.updateSkill(Number(params.id), {
      name: data.name,
      category: data.category,
      level: data.level,
    });
    if (!updated) return NextResponse.json({ error: 'Non trouvé' }, { status: 404 });
    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: 'Erreur mise à jour' }, { status: 500 });
  }
}

export async function DELETE(_: NextRequest, { params }: { params: { id: string } }) {
  store.deleteSkill(Number(params.id));
  return NextResponse.json({ success: true });
}
