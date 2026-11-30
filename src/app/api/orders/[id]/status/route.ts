import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyToken } from '@/lib/auth';

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const authHeader = req.headers.get('authorization');
  const user = authHeader ? verifyToken(authHeader.replace('Bearer ', '')) : null;
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { status, pratinjau, catatan } = await req.json();

  const updated = await prisma.$transaction(async (tx) => {
    await tx.progresPesanan.create({
      data: {
        id_pesanan: id,
        tahap: status,
        pratinjau: pratinjau || null,
        catatan: catatan || `Status diperbarui menjadi ${status.replace('_', ' ')}`,
      },
    });

    if (status === 'Selesai') {
      await tx.pembayaran.update({
        where: { id_pesanan: id },
        data: { status_escrow: 'Dicairkan' },
      });
    }

    return tx.pesanan.update({
      where: { id_pesanan: id },
      data: {
        status,
        no_antrean: status === 'Selesai' ? null : undefined,
      },
      include: { pembayaran: true, progres: { orderBy: { dibuat_pada: 'desc' } } },
    });
  });

  return NextResponse.json(updated);
}