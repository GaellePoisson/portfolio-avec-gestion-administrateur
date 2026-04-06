// src/app/api/experiences/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { store } from '@/lib/store';

export async function GET(_: NextRequest, { params }: { params: { id: string } }) {
  const exp = store.getExperience(Number(params.id));
  if (!exp) return NextResponse.json({ error: 'Non trouvé' }, { status: 404 });
  return NextResponse.json(exp);
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const data = await request.json();
    const updated = store.updateExperience(Number(params.id), {
      company: data.company,
      role: data.role,
      description: data.description,
      startDate: data.startDate,
      endDate: data.endDate,
      current: data.current !== undefined ? Boolean(data.current) : undefined,
    });
    if (!updated) return NextResponse.json({ error: 'Non trouvé' }, { status: 404 });
    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: 'Erreur mise à jour' }, { status: 500 });
  }
}

export async function DELETE(_: NextRequest, { params }: { params: { id: string } }) {
  store.deleteExperience(Number(params.id));
  return NextResponse.json({ success: true });
}
