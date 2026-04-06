// src/app/api/profile/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { store } from '@/lib/store';

export async function GET() {
  return NextResponse.json(store.getPersonalInfo());
}

export async function PUT(request: NextRequest) {
  try {
    const data = await request.json();
    const updated = store.updatePersonalInfo(data);
    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: 'Erreur mise à jour' }, { status: 500 });
  }
}
