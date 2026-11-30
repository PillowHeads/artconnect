import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const artist = await prisma.pengguna.findUnique({
    where: { id_pengguna: id },
    select: {
      id_pengguna: true,
      nama: true,
      bio: true,
      max_slot: true,
      portofolio: true,
      paket: true,
    },
  });

  if (!artist) return NextResponse.json({ error: 'Artist tidak ditemukan' }, { status: 404 });

  const activeQueue = await prisma.pesanan.count({
    where: {
      paket: { id_artist: id },
      status: { in: ['Dalam_Antrean', 'Sketsa', 'Pewarnaan', 'Finalisasi', 'Menunggu_Konfirmasi', 'Revisi'] },
    },
  });

  return NextResponse.json({ ...artist, activeQueue });
}