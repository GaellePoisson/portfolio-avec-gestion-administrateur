// src/app/api/education/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { store } from '@/lib/store';

export async function GET(_: NextRequest, { params }: { params: { id: string } }) {
  const edu = store.getEducationItem(Number(params.id));
  if (!edu) return NextResponse.json({ error: 'Non trouvé' }, { status: 404 });
  return NextResponse.json(edu);
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const data = await request.json();
    const updated = store.updateEducation(Number(params.id), {
      school: data.school,
      degree: data.degree,
      field: data.field,
      startDate: data.startDate,
      endDate: data.endDate,
    });
    if (!updated) return NextResponse.json({ error: 'Non trouvé' }, { status: 404 });
    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: 'Erreur mise à jour' }, { status: 500 });
  }
}

export async function DELETE(_: NextRequest, { params }: { params: { id: string } }) {
  store.deleteEducation(Number(params.id));
  return NextResponse.json({ success: true });
}
