import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyToken } from '@/lib/auth';

export async function GET(req: Request) {
  const authHeader = req.headers.get('authorization');
  const user = authHeader ? verifyToken(authHeader.replace('Bearer ', '')) : null;
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const where =
    user.peran === 'Client'
      ? { id_client: user.id_pengguna }
      : user.peran === 'Artist'
      ? { paket: { id_artist: user.id_pengguna } }
      : {};

  const orders = await prisma.pesanan.findMany({
    where,
    include: {
      client: { select: { nama: true, email: true } },
      paket: { include: { artist: { select: { nama: true } } } },
      pembayaran: true,
      progres: { orderBy: { dibuat_pada: 'desc' } },
    },
    orderBy: [{ no_antrean: 'asc' }, { tgl_pesan: 'desc' }],
  });

  return NextResponse.json(orders);
}

export async function POST(req: Request) {
  const authHeader = req.headers.get('authorization');
  const user = authHeader ? verifyToken(authHeader.replace('Bearer ', '')) : null;
  if (!user || user.peran !== 'Client') {
    return NextResponse.json({ error: 'Hanya Client yang dapat memesan' }, { status: 403 });
  }

  const { id_paket, deskripsi, referensi, catatan } = await req.json();
  if (!id_paket || !deskripsi) {
    return NextResponse.json({ error: 'Deskripsi konsep wajib diisi' }, { status: 400 });
  }

  const paket = await prisma.paketKomisi.findUnique({ where: { id_paket } });
  if (!paket) return NextResponse.json({ error: 'Paket tidak ditemukan' }, { status: 404 });

  const count = await prisma.pesanan.count();
  const id_pesanan = `ART-2026-${String(count + 1).padStart(5, '0')}`;

  const order = await prisma.pesanan.create({
    data: {
      id_pesanan,
      id_client: user.id_pengguna,
      id_paket,
      brief: { deskripsi, referensi: referensi || '-', catatan: catatan || '-' },
      pembayaran: {
        create: {
          ref_gateway: `INV-${Date.now()}`,
          jumlah: paket.harga,
          status_escrow: 'Menunggu',
        },
      },
    },
    include: { pembayaran: true, paket: true },
  });

  return NextResponse.json(order, { status: 201 });
}