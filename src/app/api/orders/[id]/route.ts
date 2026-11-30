import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const order = await prisma.pesanan.findUnique({
    where: { id_pesanan: id },
    include: {
      client: { select: { nama: true, email: true } },
      paket: { include: { artist: { select: { nama: true } } } },
      pembayaran: true,
      progres: { orderBy: { dibuat_pada: 'desc' } },
    },
  });
  if (!order) return NextResponse.json({ error: 'Pesanan tidak ditemukan' }, { status: 404 });
  return NextResponse.json(order);
}