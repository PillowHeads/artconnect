import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const order = await prisma.pesanan.findUnique({
    where: { id_pesanan: id },
    include: { paket: true },
  });
  if (!order) return NextResponse.json({ error: 'Pesanan tidak ditemukan' }, { status: 404 });

  // Hitung nomor antrean progresif berdasarkan pesanan aktif milik Artist
  const activeCount = await prisma.pesanan.count({
    where: {
      paket: { id_artist: order.paket.id_artist },
      status: { in: ['Dalam_Antrean', 'Sketsa', 'Pewarnaan', 'Finalisasi', 'Menunggu_Konfirmasi', 'Revisi'] },
    },
  });

  const updated = await prisma.$transaction(async (tx) => {
    await tx.pembayaran.update({
      where: { id_pesanan: id },
      data: { status_escrow: 'Ditahan' },
    });

    await tx.progresPesanan.create({
      data: {
        id_pesanan: id,
        tahap: 'Dalam_Antrean',
        catatan: 'Pembayaran escrow diterima. Pesanan masuk ke antrean seniman.',
      },
    });

    return tx.pesanan.update({
      where: { id_pesanan: id },
      data: {
        status: 'Dalam_Antrean',
        no_antrean: activeCount + 1,
      },
      include: { pembayaran: true, progres: true },
    });
  });

  return NextResponse.json(updated);
}