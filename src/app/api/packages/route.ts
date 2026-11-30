import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyToken } from '@/lib/auth';

export async function POST(req: Request) {
  const authHeader = req.headers.get('authorization');
  const user = authHeader ? verifyToken(authHeader.replace('Bearer ', '')) : null;
  if (!user || user.peran !== 'Artist') {
    return NextResponse.json({ error: 'Hanya Artist yang dapat menambah paket' }, { status: 403 });
  }

  const { nama_paket, harga, estimasi_hari, maks_revisi, aturan_komisi } = await req.json();
  const paket = await prisma.paketKomisi.create({
    data: {
      id_artist: user.id_pengguna,
      nama_paket,
      harga: Number(harga),
      estimasi_hari: Number(estimasi_hari),
      maks_revisi: Number(maks_revisi),
      aturan_komisi,
    },
  });

  return NextResponse.json(paket, { status: 201 });
}